"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/8bit/button";
import { formatDistance } from "@/lib/geo";
import { captureWaifu, isCaptured } from "@/lib/store";
import { useCompassAR } from "@/lib/useCompassAR";
import styles from "./page.module.css";

interface Spawn {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radius: number;
  img: string;
  rarity: string;
  emoji: string;
}

export default function HuntPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [spawn, setSpawn] = useState<Spawn | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [permissionRequested, setPermissionRequested] = useState(false);

  const ar = useCompassAR(spawn, 65); // 65° FOV
  const canSee = ar.visible && ar.inRadius;

  // Fetch nearest uncaptured spawn
  useEffect(() => {
    async function fetchSpawns() {
      try {
        const res = await fetch('/api/spawns');
        const spawns: Spawn[] = await res.json();
        // Get first uncaptured spawn
        const uncaptured = spawns.find(s => !isCaptured(s.id));
        setSpawn(uncaptured || spawns[0]);
      } catch (err) {
        console.error('Failed to fetch spawns:', err);
      }
    }
    fetchSpawns();
  }, []);

  // Start camera
  useEffect(() => {
    async function startCamera() {
      try {
        // Try rear camera first (mobile)
        let stream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: 'environment' },
              width: { ideal: 1920 },
              height: { ideal: 1080 }
            }
          });
        } catch (e) {
          // Fallback to any camera (desktop/laptop)
          console.log('Rear camera not available, using default camera');
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              width: { ideal: 1920 },
              height: { ideal: 1080 }
            }
          });
        }

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play().then(() => {
              setCameraReady(true);
              console.log('Camera started successfully');
            });
          };
        }
      } catch (err) {
        console.error('Camera error:', err);
        alert('Camera permission denied. Please allow camera access.');
      }
    }

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  async function handleEnableAR() {
    const granted = await ar.requestOrientationPermission();
    setPermissionRequested(granted);
  }

  function handleCapture() {
    if (!spawn || !canSee) return;

    setCapturing(true);

    setTimeout(() => {
      captureWaifu(spawn.id, spawn.name, spawn.emoji);

      setTimeout(() => {
        router.push('/game/charm/collection');
      }, 1000);
    }, 500);
  }

  if (!spawn) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <div className={styles.container} onClick={!permissionRequested ? handleEnableAR : undefined}>
      {/* Camera feed */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={styles.video}
      />

      {/* Overlay */}
      <div className={styles.overlay}>
        {/* Header */}
        <div className={styles.header}>
          <Button
            onClick={() => router.push('/game/charm/map')}
            variant="ghost"
            size="sm"
          >
            Back
          </Button>
        </div>

        {/* Distance chip */}
        <div className={styles.distanceChip}>
          {Number.isFinite(ar.distance) ? formatDistance(ar.distance) : '…'}
        </div>

        {/* Sprite container */}
        <div className={styles.arSpace}>
          {/* iOS permission prompt */}
          {!permissionRequested && (
            <div className={styles.permissionPrompt}>
              <p className={styles.promptText}>Tap to enable AR mode</p>
              <p className={styles.promptHint}>Compass needed for iOS</p>
            </div>
          )}

          {/* Direction hint when sprite is off-screen */}
          {permissionRequested && !ar.visible && ar.relAngle !== null && (
            <div className={styles.directionHint}>
              <p className={styles.arrowHint}>
                {/* Show vertical arrow if far off vertically, otherwise show horizontal */}
                {ar.screen.y !== null && ar.screen.y < window.innerHeight * 0.2 ? '↑' :
                 ar.screen.y !== null && ar.screen.y > window.innerHeight * 0.8 ? '↓' :
                 ar.relAngle > 0 ? '→' : '←'}
              </p>
              <p className={styles.hintSubtext}>
                {ar.screen.y !== null && ar.screen.y < window.innerHeight * 0.2 ? 'Look Up' :
                 ar.screen.y !== null && ar.screen.y > window.innerHeight * 0.8 ? 'Look Down' :
                 ar.relAngle > 0 ? 'Turn Right' : 'Turn Left'}
              </p>
            </div>
          )}
          {permissionRequested && !ar.visible && ar.relAngle === null && (
            <div className={styles.directionHint}>
              <p className={styles.arrowHint}>↻</p>
              <p className={styles.hintSubtext}>Looking for compass...</p>
            </div>
          )}

          {/* Sprite (only visible when in FOV AND within 20m distance) */}
          {permissionRequested && ar.visible && ar.distance <= 20 && (
            <img
              src={spawn.img}
              alt={spawn.name}
              className={styles.sprite}
              style={{
                left: ar.screen.x !== null ? `${ar.screen.x}px` : '50%',
                top: ar.screen.y !== null ? `${ar.screen.y}px` : '50%',
                transform: `translate(-50%, -100%) scale(${ar.screen.scale})`,
              }}
            />
          )}

          {capturing && <div className={styles.captureFlash} />}
        </div>

        {/* Bottom info */}
        <div className={styles.info}>
          <h2 className={styles.spawnName}>{spawn.name}</h2>
          {ar.inRadius ? (
            <p className={styles.inRangeBadge}>In Range!</p>
          ) : (
            <p className={styles.tooFarText}>Get closer ({formatDistance(ar.distance - spawn.radius)} away)</p>
          )}
        </div>

        {/* Capture button */}
        {permissionRequested && (
          <div className={styles.captureButton}>
            <Button
              onClick={handleCapture}
              size="lg"
              disabled={!canSee || capturing}
            >
              {capturing ? '✨ Capturing...' : canSee ? '🎯 Capture' : ar.inRadius ? 'Point at it' : 'Get closer'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/8bit/button";
import { haversineDistance, formatDistance } from "@/lib/geo";
import { getCaptured } from "@/lib/store";
import styles from "./page.module.css";

// Dynamic import to avoid SSR issues with Leaflet
const PixelMap = dynamic(() => import("@/components/PixelMap"), {
  ssr: false,
  loading: () => <div className={styles.mapLoading}>Loading Map...</div>,
});

interface Spawn {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radius: number;
  img: string;
  capturedImg: string;
  rarity: string;
  emoji: string;
}

export default function MapPage() {
  const router = useRouter();
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [heading, setHeading] = useState<number>(0); // Device compass heading
  const [spawns, setSpawns] = useState<Spawn[]>([]);
  const [nearestSpawn, setNearestSpawn] = useState<{spawn: Spawn, distance: number} | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [showWaifuList, setShowWaifuList] = useState(false);
  const [capturedIds, setCapturedIds] = useState<Set<string>>(new Set());

  // Fetch spawns
  useEffect(() => {
    fetch('/api/spawns')
      .then(res => res.json())
      .then(data => setSpawns(data))
      .catch(err => console.error('Failed to fetch spawns:', err));
  }, []);

  // Load captures from database and sync with localStorage
  useEffect(() => {
    async function loadCaptures() {
      try {
        const token = localStorage.getItem('fc_auth_token');
        if (token) {
          const res = await fetch('/api/capture', {
            headers: { 'Authorization': `Bearer ${token}` }
          });

          if (res.ok) {
            const data = await res.json() as {
              captures: Array<{ waifuId: string; capturedAt: string }>
            };
            // Store captured IDs in state
            setCapturedIds(new Set(data.captures.map(c => c.waifuId)));
          } else {
            // Fallback to localStorage if not authenticated
            setCapturedIds(new Set(getCaptured().map(c => c.id)));
          }
        } else {
          // No token - use localStorage
          setCapturedIds(new Set(getCaptured().map(c => c.id)));
        }
      } catch (err) {
        console.error('Failed to load captures:', err);
        // Fallback to localStorage on error
        setCapturedIds(new Set(getCaptured().map(c => c.id)));
      }
    }

    loadCaptures();
  }, []);

  // Get user location
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation not supported');
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLocationError(null);
      },
      (error) => {
        setLocationError(error.message);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 5000
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // Get device orientation (compass)
  useEffect(() => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null) {
        // alpha is the compass heading (0-360 degrees)
        // We need to invert it because CSS rotate goes clockwise, but compass goes counter-clockwise
        // Also, 0 degrees should point North (up)
        const compassHeading = 360 - event.alpha;
        setHeading(compassHeading);
      }
    };

    // Request permission for iOS 13+
    const DeviceOrientationEventTyped = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };

    if (typeof DeviceOrientationEventTyped.requestPermission === 'function') {
      DeviceOrientationEventTyped.requestPermission()
        .then((permissionState) => {
          if (permissionState === 'granted') {
            window.addEventListener('deviceorientation', handleOrientation);
          }
        })
        .catch(console.error);
    } else {
      // Non-iOS or older devices
      window.addEventListener('deviceorientation', handleOrientation);
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  // Calculate nearest spawn
  useEffect(() => {
    if (!userLocation || spawns.length === 0) return;

    const distances = spawns
      .filter(spawn => !capturedIds.has(spawn.id))
      .map(spawn => ({
        spawn,
        distance: haversineDistance(
          userLocation.lat,
          userLocation.lng,
          spawn.lat,
          spawn.lng
        )
      }))
      .sort((a, b) => a.distance - b.distance);

    if (distances.length > 0) {
      setNearestSpawn(distances[0]);
    }
  }, [userLocation, spawns, capturedIds]);

  return (
    <div className={styles.fullscreenContainer}>
      {/* Back button at top */}
      <div className={styles.topBar}>
        <Button
          onClick={() => router.push('/game')}
          variant="ghost"
          size="sm"
          className={styles.backButton}
        >
          ← BACK
        </Button>
      </div>

      {/* Fullscreen Map */}
      {locationError && (
        <div className={styles.error}>
          <p>📍 Location Error</p>
          <p className={styles.errorText}>{locationError}</p>
          <p className={styles.hint}>Please enable location permissions</p>
        </div>
      )}

      {!userLocation && !locationError && (
        <div className={styles.loading}>
          <p>📍 Getting your location...</p>
        </div>
      )}

      {userLocation && (
        <>
          <div className={styles.fullscreenMapContainer}>
            <PixelMap
              center={[userLocation.lat, userLocation.lng]}
              zoom={14}
              heading={heading}
              markers={spawns.map(spawn => {
                const distance = haversineDistance(
                  userLocation.lat,
                  userLocation.lng,
                  spawn.lat,
                  spawn.lng
                );
                const captured = capturedIds.has(spawn.id);
                return {
                  id: spawn.id,
                  position: [spawn.lat, spawn.lng] as [number, number],
                  spriteUrl: captured ? spawn.capturedImg : spawn.img,
                  inRange: distance <= spawn.radius,
                  captured,
                };
              })}
              className={styles.pixelMap}
            />
          </div>

          {/* Bottom Controls */}
          <div className={styles.bottomControls}>
            <Button
              onClick={() => setShowWaifuList(!showWaifuList)}
              variant="secondary"
              size="lg"
              className={styles.controlButton}
            >
              📋 WAIFUS ({spawns.length})
            </Button>

            {nearestSpawn && nearestSpawn.distance <= nearestSpawn.spawn.radius && (
              <Button
                onClick={() => router.push('/game/charm/hunt')}
                size="lg"
                className={styles.controlButton}
              >
                💖 START CHARMING
              </Button>
            )}
          </div>

          {/* Sliding Waifu List */}
          {showWaifuList && (
            <div className={styles.waifuListOverlay}>
              <div className={styles.waifuListPanel}>
                <div className={styles.listHeader}>
                  <h2 className={styles.listTitle}>✧ NEARBY WAIFUS ✧</h2>
                  <button
                    className={styles.closeButton}
                    onClick={() => setShowWaifuList(false)}
                  >
                    ✕
                  </button>
                </div>
                <div className={styles.waifuListContent}>
                  {spawns.map(spawn => {
                    const distance = haversineDistance(
                      userLocation.lat,
                      userLocation.lng,
                      spawn.lat,
                      spawn.lng
                    );
                    const captured = capturedIds.has(spawn.id);
                    const inRange = distance <= spawn.radius;

                    return (
                      <div
                        key={spawn.id}
                        className={`${styles.waifuListItem} ${captured ? styles.itemCaptured : ''} ${inRange ? styles.itemInRange : ''}`}
                      >
                        <div className={styles.itemEmoji}>{spawn.emoji}</div>
                        <div className={styles.itemInfo}>
                          <div className={styles.itemName}>{spawn.name}</div>
                          <div className={styles.itemRarity}>{spawn.rarity}</div>
                        </div>
                        <div className={styles.itemDistance}>
                          {formatDistance(distance)}
                        </div>
                        {captured && <div className={styles.itemBadge}>CAPTURED</div>}
                        {inRange && !captured && <div className={styles.itemBadgeGreen}>IN RANGE</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

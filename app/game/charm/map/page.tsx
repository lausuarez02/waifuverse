"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/8bit/button";
import { haversineDistance, formatDistance } from "@/lib/geo";
import { isCaptured } from "@/lib/store";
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

export default function MapPage() {
  const router = useRouter();
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [spawns, setSpawns] = useState<Spawn[]>([]);
  const [nearestSpawn, setNearestSpawn] = useState<{spawn: Spawn, distance: number} | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Fetch spawns
  useEffect(() => {
    fetch('/api/spawns')
      .then(res => res.json())
      .then(data => setSpawns(data))
      .catch(err => console.error('Failed to fetch spawns:', err));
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

  // Calculate nearest spawn
  useEffect(() => {
    if (!userLocation || spawns.length === 0) return;

    const distances = spawns
      .filter(spawn => !isCaptured(spawn.id))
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
  }, [userLocation, spawns]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Map</h1>
        <Button
          onClick={() => router.push('/game')}
          variant="ghost"
          size="sm"
        >
          Back
        </Button>
      </div>

      <div className={styles.mapContainer}>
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
          <div className={styles.mapView}>
            <div className={styles.locationInfo}>
              <p className={styles.coords}>
                📍 You: {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
              </p>
            </div>

            <div className={styles.spawnList}>
              <h2 className={styles.spawnTitle}>Nearby Waifus</h2>
              {spawns.map(spawn => {
                const distance = haversineDistance(
                  userLocation.lat,
                  userLocation.lng,
                  spawn.lat,
                  spawn.lng
                );
                const captured = isCaptured(spawn.id);
                const inRange = distance <= spawn.radius;

                return (
                  <div
                    key={spawn.id}
                    className={`${styles.spawnCard} ${captured ? styles.captured : ''} ${inRange ? styles.inRange : ''}`}
                  >
                    <div className={styles.spawnEmoji}>{spawn.emoji}</div>
                    <div className={styles.spawnInfo}>
                      <h3 className={styles.spawnName}>{spawn.name}</h3>
                      <p className={styles.spawnDistance}>
                        {formatDistance(distance)} away
                      </p>
                      {captured && <span className={styles.capturedBadge}>Captured!</span>}
                      {inRange && !captured && <span className={styles.rangeBadge}>In Range!</span>}
                    </div>
                  </div>
                );
              })}
            </div>

            {nearestSpawn && nearestSpawn.distance <= nearestSpawn.spawn.radius && (
              <div className={styles.huntButton}>
                <Button
                  onClick={() => router.push('/game/charm/hunt')}
                  size="lg"
                >
                  🎯 Start Hunting
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

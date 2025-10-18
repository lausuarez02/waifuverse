"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/8bit/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/8bit/card";
import { getCaptured, type CapturedWaifu } from "@/lib/store";
import AnimatedSprite from "@/components/AnimatedSprite";
import styles from "./page.module.css";

export default function CollectionPage() {
  const router = useRouter();
  const [captured, setCaptured] = useState<CapturedWaifu[]>([]);

  useEffect(() => {
    setCaptured(getCaptured());
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Collection</h1>
        <Button
          onClick={() => router.push('/game')}
          variant="ghost"
          size="sm"
        >
          Back
        </Button>
      </div>

      <div className={styles.content}>
        <div className={styles.stats}>
          <p className={styles.count}>
            {captured.length} Waifu{captured.length !== 1 ? 's' : ''} Captured
          </p>
        </div>

        {captured.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyEmoji}>💔</p>
            <p className={styles.emptyText}>No waifus captured yet!</p>
            <p className={styles.hint}>Go hunt some waifus on the map</p>
            <div className={styles.emptyButton}>
              <Button onClick={() => router.push('/game/charm/map')}>
                🗺️ Open Map
              </Button>
            </div>
          </div>
        ) : (
          <div className={styles.grid}>
            {captured.map((waifu) => (
              <Card key={waifu.id} className={styles.card}>
                <CardHeader>
                  <CardTitle>{waifu.name}</CardTitle>
                  <CardDescription>{waifu.emoji} Captured Waifu</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className={styles.cardSprite}>
                    <AnimatedSprite
                      src={waifu.capturedImg}
                      frameWidth={240}
                      frameHeight={240}
                      totalFrames={5}
                      framesPerRow={5}
                      fps={8}
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <p className={styles.cardDate}>
                    {new Date(waifu.capturedAt).toLocaleDateString()}
                  </p>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <Button
          onClick={() => router.push('/game/charm/map')}
          size="lg"
        >
          🗺️ Back to Map
        </Button>
      </div>
    </div>
  );
}

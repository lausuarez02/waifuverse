"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/8bit/button";
import { WaifuCard } from "@/components/WaifuCard";
import { getCaptured, type CapturedWaifu } from "@/lib/store";
import styles from "./page.module.css";

// Waifu data with stats and lore
const waifuData: Record<string, {
  element: string;
  lore: string;
  stats: { power: number; charm: number; speed: number };
}> = {
  w1: {
    element: "fire",
    lore: "A fierce warrior from the Land of Cherry Blossoms. Her determination is unmatched.",
    stats: { power: 75, charm: 85, speed: 70 }
  },
  w2: {
    element: "dark",
    lore: "A mysterious guardian of the night. She moves silently under the moon's glow.",
    stats: { power: 82, charm: 90, speed: 88 }
  },
  w3: {
    element: "ice",
    lore: "Born in the frozen peaks, she commands the power of eternal winter.",
    stats: { power: 88, charm: 78, speed: 65 }
  },
  w4: {
    element: "earth",
    lore: "A gentle soul with deep connection to nature and all living things.",
    stats: { power: 70, charm: 92, speed: 60 }
  }
};

export default function CollectionPage() {
  const router = useRouter();
  const [captured, setCaptured] = useState<CapturedWaifu[]>([]);
  const [minted, setMinted] = useState<Set<string>>(new Set());
  const [minting, setMinting] = useState<string | null>(null);

  useEffect(() => {
    setCaptured(getCaptured());

    // Load minted status from backend
    async function loadMints() {
      try {
        const token = localStorage.getItem('fc_auth_token');
        if (token) {
          const res = await fetch('/api/mints', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            setMinted(new Set(data.mints.map((m: {waifuId: string}) => m.waifuId)));
          }
        }
      } catch (err) {
        console.error('Failed to load mints:', err);
      }
    }
    loadMints();
  }, []);

  async function handleMint(waifuId: string, walletAddress: string) {
    setMinting(waifuId);

    try {
      const token = localStorage.getItem('fc_auth_token');
      if (!token) {
        alert('Please sign in to mint NFTs');
        return;
      }

      // Get mint signature from backend
      const res = await fetch('/api/mint-signature', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ playerAddress: walletAddress, waifuId })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(`Mint failed: ${data.error}`);
        return;
      }

      console.log('Mint signature received:', data);
      alert(`Mint signature ready! Supply: ${data.supply.remaining}/${data.supply.max} remaining\n\nSignature: ${data.signature.substring(0, 20)}...\n\nNow you would call the blockchain contract with this signature.`);

      // TODO: Call blockchain contract here with the signature
      // For now we'll just mark it as minted in UI
      setMinted(prev => new Set([...prev, waifuId]));

    } catch (err) {
      console.error('Mint error:', err);
      alert('Failed to mint NFT');
    } finally {
      setMinting(null);
    }
  }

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
            {captured.map((waifu) => {
              const data = waifuData[waifu.id] || {
                element: "light",
                lore: "A mysterious waifu with unknown origins.",
                stats: { power: 50, charm: 50, speed: 50 }
              };

              // Determine rarity from waifu ID or default to common
              const rarityMap: Record<string, 'common' | 'rare' | 'epic' | 'legendary'> = {
                w1: 'common',
                w2: 'rare',
                w3: 'epic',
                w4: 'common'
              };
              const rarity = rarityMap[waifu.id] || 'common';

              const isMinted = minted.has(waifu.id);
              const isMinting = minting === waifu.id;

              return (
                <WaifuCard
                  key={waifu.id}
                  id={waifu.id}
                  name={waifu.name}
                  image={waifu.capturedImg}
                  rarity={rarity}
                  element={data.element}
                  lore={data.lore}
                  stats={data.stats}
                  captured={true}
                  mintable={true}
                  minted={isMinted}
                  onMint={() => {
                    // For now, use a placeholder wallet address
                    // In production, this would come from wallet connection
                    const testWallet = '0x52eF0e850337ecEC348C41919862dBAac42F620B';
                    handleMint(waifu.id, testWallet);
                  }}
                />
              );
            })}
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

"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import { toast } from "sonner";
import { Button } from "@/components/ui/8bit/button";
import { WaifuCard } from "@/components/WaifuCard";
import { getCaptured, type CapturedWaifu } from "@/lib/store";
import { WAIFU_CONTRACT_ADDRESS, WAIFU_CONTRACT_ABI } from "@/lib/contract-abi";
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
  const { address, isConnected } = useAccount();
  const { writeContract, data: hash, isPending, error: writeError } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const [captured, setCaptured] = useState<CapturedWaifu[]>([]);
  const [minted, setMinted] = useState<Set<string>>(new Set());
  const [mintingWaifuId, setMintingWaifuId] = useState<string | null>(null);
  const [spawnsData, setSpawnsData] = useState<Map<string, {
    rarity: string;
    maxSupply: number;
    currentSupply: number;
  }>>(new Map());

  useEffect(() => {
    // Load captures from backend first, fallback to localStorage
    async function loadData() {
      try {
        const token = localStorage.getItem('fc_auth_token');
        if (token) {
          // Load captures from database
          const capturesRes = await fetch('/api/capture', {
            headers: { 'Authorization': `Bearer ${token}` }
          });

          // Check if token expired
          if (capturesRes.status === 401) {
            console.log('Token expired, clearing and using localStorage');
            localStorage.removeItem('fc_auth_token');
            setCaptured(getCaptured());
            return;
          }

          if (capturesRes.ok) {
            const capturesData = await capturesRes.json() as {
              captures: Array<{ waifuId: string; capturedAt: string }>
            };
            console.log('Loaded captures from DB:', capturesData);

            // Transform DB captures to CapturedWaifu format
            // We need to get the spawn data to fill in name, emoji, capturedImg, rarity, etc
            // IMPORTANT: Include inactive spawns so captured waifus always display
            const spawnsRes = await fetch('/api/spawns?includeInactive=true');
            if (spawnsRes.ok) {
              const spawnsArray = await spawnsRes.json() as Array<{
                id: string;
                name: string;
                emoji: string;
                img: string;
                capturedImg: string;
                rarity: string;
                maxSupply: number;
                currentSupply: number;
              }>;
              const spawnsMap = new Map(
                spawnsArray.map(s => [s.id, s])
              );

              // Store spawns data for later use in rendering
              setSpawnsData(spawnsMap);

              const dbCaptures: CapturedWaifu[] = capturesData.captures.map(c => {
                const spawn = spawnsMap.get(c.waifuId);
                return {
                  id: c.waifuId,
                  name: spawn?.name || 'Unknown',
                  emoji: spawn?.emoji || '❓',
                  capturedImg: spawn?.capturedImg || spawn?.img || '',
                  capturedAt: new Date(c.capturedAt).getTime()
                };
              });

              setCaptured(dbCaptures);
            }
          } else {
            // Fallback to localStorage if not authenticated
            setCaptured(getCaptured());
          }

          // Load minted status
          const mintsRes = await fetch('/api/mints', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (mintsRes.ok) {
            const mintsData = await mintsRes.json() as {
              mints: Array<{ waifuId: string }>
            };
            setMinted(new Set(mintsData.mints.map(m => m.waifuId)));
          }
        } else {
          // No token - use localStorage
          setCaptured(getCaptured());
        }
      } catch (err) {
        console.error('Failed to load data:', err);
        // Fallback to localStorage on error
        setCaptured(getCaptured());
      }
    }

    loadData();
  }, []);

  async function handleMint(waifuId: string) {
    try {
      // Check wallet connection
      if (!isConnected || !address) {
        alert('Please connect your wallet first to mint NFTs');
        return;
      }

      const token = localStorage.getItem('fc_auth_token');
      console.log('Token found:', token ? 'Yes' : 'No');
      console.log('Wallet address:', address);

      if (!token) {
        alert('Please sign in to mint NFTs');
        return;
      }

      setMintingWaifuId(waifuId);

      // First, save the wallet address to backend if not already saved
      try {
        const walletRes = await fetch('/api/wallet', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ walletAddress: address })
        });

        // Check if token expired
        if (walletRes.status === 401) {
          localStorage.removeItem('fc_auth_token');
          alert('Your session has expired. Please refresh the page and sign in again.');
          setMintingWaifuId(null);
          return;
        }

        console.log('Wallet saved/verified');
      } catch (err) {
        console.error('Failed to save wallet:', err);
      }

      console.log('Requesting mint signature for:', { waifuId, playerAddress: address });

      // Get mint signature from backend
      const res = await fetch('/api/mint-signature', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ playerAddress: address, waifuId })
      });

      const data = await res.json();
      console.log('Mint signature response:', { status: res.status, data });

      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('fc_auth_token');
          alert('Session expired. Please refresh the page and sign in again.');
        } else if (res.status === 403) {
          alert('Wallet verification failed. Please try reconnecting your wallet.');
        } else {
          alert(`Mint failed: ${data.error}`);
        }
        setMintingWaifuId(null);
        return;
      }

      console.log('Mint signature received:', data);

      // Call blockchain contract to mint!
      const priceInEth = data.price || '0.001'; // Default to 0.001 ETH if not specified

      console.log('Calling contract mint...', {
        contract: WAIFU_CONTRACT_ADDRESS,
        waifuId: data.contractTokenId,
        signature: data.signature,
        value: priceInEth
      });

      writeContract({
        address: WAIFU_CONTRACT_ADDRESS,
        abi: WAIFU_CONTRACT_ABI,
        functionName: 'mint',
        args: [BigInt(data.contractTokenId), data.signature as `0x${string}`],
        value: parseEther(priceInEth)
      });

    } catch (err) {
      console.error('Mint error:', err);
      alert('Failed to mint NFT: ' + (err as Error).message);
      setMintingWaifuId(null);
    }
  }

  // Handle transaction success
  useEffect(() => {
    if (isSuccess && mintingWaifuId && hash) {
      console.log('✅ Mint successful! TX Hash:', hash);

      const waifuName = captured.find(w => w.id === mintingWaifuId)?.name || 'Waifu';

      // Show success toast
      toast.success(`${waifuName} Minted! 🎉`, {
        description: 'Now you can chat with your waifu!',
        duration: 5000,
        action: {
          label: 'View on BaseScan',
          onClick: () => window.open(`https://basescan.org/tx/${hash}`, '_blank')
        }
      });

      // Save mint to database
      const token = localStorage.getItem('fc_auth_token');
      if (token) {
        fetch('/api/save-mint', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            waifuId: mintingWaifuId,
            txHash: hash,
            tokenId: null // We don't have tokenId yet, could parse from event logs
          })
        }).then(res => {
          if (res.ok) {
            console.log('Mint saved to database');
            setMinted(prev => new Set([...prev, mintingWaifuId]));
          }
        }).catch(err => {
          console.error('Failed to save mint to DB:', err);
          // Still mark as minted in UI
          setMinted(prev => new Set([...prev, mintingWaifuId]));
        });
      } else {
        // No auth token, just mark as minted in UI
        setMinted(prev => new Set([...prev, mintingWaifuId]));
      }

      setMintingWaifuId(null);
    }
  }, [isSuccess, hash, mintingWaifuId, captured]);

  // Handle transaction error
  useEffect(() => {
    if (writeError) {
      console.error('Contract write error:', writeError);
      toast.error('Mint Failed', {
        description: writeError.message,
        duration: 5000
      });
      setMintingWaifuId(null);
    }
  }, [writeError]);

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

              // Get rarity and supply from database
              const spawnData = spawnsData.get(waifu.id);
              const rarity = (spawnData?.rarity || 'common') as 'common' | 'rare' | 'epic' | 'legendary';
              const maxSupply = spawnData?.maxSupply || 100;
              const currentSupply = spawnData?.currentSupply || 0;

              const isMinted = minted.has(waifu.id);
              const isMinting = mintingWaifuId === waifu.id && (isPending || isConfirming);

              // Update lore to include supply info
              const loreWithSupply = `${data.lore}\n\nSupply: ${currentSupply}/${maxSupply} minted`;

              return (
                <WaifuCard
                  key={waifu.id}
                  id={waifu.id}
                  name={waifu.name}
                  image={waifu.capturedImg}
                  rarity={rarity}
                  element={data.element}
                  lore={loreWithSupply}
                  stats={data.stats}
                  captured={true}
                  mintable={!isMinting && !isMinted}
                  minted={isMinted}
                  onMint={() => handleMint(waifu.id)}
                  onChat={() => {
                    router.push(`/game/charm/chat?waifuId=${waifu.id}`);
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

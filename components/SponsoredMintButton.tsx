"use client";
import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Abi } from 'viem';
import { useSponsoredTransactions } from '@/lib/useSponsoredTransactions';
import { Button } from '@/components/ui/8bit/button';

interface SponsoredMintButtonProps {
  contractAddress: `0x${string}`;
  contractAbi: Abi;
  onSuccess?: (txHash: string) => void;
  onError?: (error: Error) => void;
}

export function SponsoredMintButton({
  contractAddress,
  contractAbi,
  onSuccess,
  onError,
}: SponsoredMintButtonProps) {
  const { address } = useAccount();
  const { writeContracts, capabilities, hasPaymasterSupport } = useSponsoredTransactions();
  const [isPending, setIsPending] = useState(false);

  const handleMint = async () => {
    if (!address) return;

    setIsPending(true);
    try {
      const result = await writeContracts({
        contracts: [
          {
            address: contractAddress,
            abi: contractAbi,
            functionName: 'mint',
            args: [address],
          },
        ],
        capabilities,
      });

      if (onSuccess && result) {
        onSuccess(result as string);
      }
    } catch (error) {
      console.error('Mint failed:', error);
      if (onError && error instanceof Error) {
        onError(error);
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Button
      onClick={handleMint}
      disabled={isPending || !address}
      size="lg"
    >
      {isPending ? (
        'MINTING...'
      ) : hasPaymasterSupport ? (
        '💎 MINT (GAS FREE)'
      ) : (
        'MINT NFT'
      )}
    </Button>
  );
}

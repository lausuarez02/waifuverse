import { useState, useEffect } from 'react';
import { usePublicClient, useAccount } from 'wagmi';

interface BaseAccountCapabilities {
  atomicBatch: boolean;
  paymasterService: boolean;
  auxiliaryFunds: boolean;
  isLoading: boolean;
}

export function useBaseAccountCapabilities(): BaseAccountCapabilities {
  const { address, chainId } = useAccount();
  const publicClient = usePublicClient();
  const [capabilities, setCapabilities] = useState<BaseAccountCapabilities>({
    atomicBatch: false,
    paymasterService: false,
    auxiliaryFunds: false,
    isLoading: true,
  });

  useEffect(() => {
    async function detectCapabilities() {
      if (!address || !publicClient) {
        setCapabilities({
          atomicBatch: false,
          paymasterService: false,
          auxiliaryFunds: false,
          isLoading: false,
        });
        return;
      }

      try {
        // Use type assertion to handle non-standard RPC method
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const caps = await (publicClient.request as any)({
          method: 'wallet_getCapabilities',
          params: [address],
        });

        // Base chain ID is 8453 (0x2105 in hex)
        const baseChainCaps = caps['0x2105'] || caps[chainId?.toString() || ''];

        setCapabilities({
          atomicBatch: baseChainCaps?.atomicBatch?.supported || false,
          paymasterService: baseChainCaps?.paymasterService?.supported || false,
          auxiliaryFunds: baseChainCaps?.auxiliaryFunds?.supported || false,
          isLoading: false,
        });
      } catch (error) {
        console.error('Failed to detect Base Account capabilities:', error);
        setCapabilities({
          atomicBatch: false,
          paymasterService: false,
          auxiliaryFunds: false,
          isLoading: false,
        });
      }
    }

    detectCapabilities();
  }, [address, publicClient, chainId]);

  return capabilities;
}

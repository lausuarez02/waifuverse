import { useMemo } from 'react';
import { useAccount, useCapabilities } from 'wagmi';
import { useWriteContracts } from 'wagmi/experimental';

export function useSponsoredTransactions() {
  const account = useAccount();
  const { writeContracts } = useWriteContracts();
  const { data: availableCapabilities } = useCapabilities({
    account: account.address,
  });

  // Coinbase Developer Platform Paymaster URL
  // TODO: Replace with your own paymaster service URL
  const paymasterUrl = process.env.NEXT_PUBLIC_PAYMASTER_URL ||
    'https://api.developer.coinbase.com/rpc/v1/base/v7HqDLjJY4e28qgIDAAN4JNYXnz88mJZ';

  const capabilities = useMemo(() => {
    if (!availableCapabilities || !account.chainId) return {};

    const capabilitiesForChain = availableCapabilities[account.chainId];

    if (
      capabilitiesForChain?.['paymasterService'] &&
      capabilitiesForChain['paymasterService'].supported
    ) {
      return {
        paymasterService: {
          url: paymasterUrl,
        },
      };
    }

    return {};
  }, [availableCapabilities, account.chainId, paymasterUrl]);

  const hasPaymasterSupport = useMemo(() => {
    return Object.keys(capabilities).length > 0;
  }, [capabilities]);

  return {
    writeContracts,
    capabilities,
    hasPaymasterSupport,
  };
}

"use client";
import { useAccount } from 'wagmi';
import { useBaseAccountCapabilities } from '@/lib/useBaseAccountCapabilities';
import styles from './WalletStatus.module.css';

export function WalletStatus() {
  const { address, isConnected } = useAccount();
  const capabilities = useBaseAccountCapabilities();

  if (!isConnected || !address) {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.address}>
        <span className={styles.label}>WALLET:</span>
        <span className={styles.value}>
          {address.slice(0, 6)}...{address.slice(-4)}
        </span>
      </div>

      {!capabilities.isLoading && (
        <div className={styles.capabilities}>
          {capabilities.atomicBatch && (
            <span className={styles.badge} title="Can batch multiple transactions">
              ⚡ BATCH
            </span>
          )}
          {capabilities.paymasterService && (
            <span className={styles.badge} title="Gas-free transactions available">
              💎 SPONSORED
            </span>
          )}
          {capabilities.auxiliaryFunds && (
            <span className={styles.badge} title="Auxiliary funds available">
              💰 FUNDS
            </span>
          )}
          {!capabilities.atomicBatch && !capabilities.paymasterService && (
            <span className={styles.badgeNormal}>STANDARD WALLET</span>
          )}
        </div>
      )}
    </div>
  );
}

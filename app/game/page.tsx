"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/8bit/button";
import styles from "./page.module.css";

export default function GameDashboard() {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Game Dashboard</h1>

        <div className={styles.buttonGrid}>
          <Button
            onClick={() => router.push('/game/charm')}
            size="lg"
            className={styles.dashboardButton}
          >
            CHARM
          </Button>

          <Button
            onClick={() => router.push('/game/waifus')}
            size="lg"
            variant="outline"
            className={styles.dashboardButton}
          >
            WAIFUS
          </Button>
        </div>

        <Button
          onClick={() => router.push('/')}
          variant="ghost"
          className="mt-8"
        >
          Back to Menu
        </Button>
      </div>
    </div>
  );
}

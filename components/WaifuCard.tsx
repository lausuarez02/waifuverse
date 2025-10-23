"use client";
import AnimatedSprite from './AnimatedSprite';
import styles from './WaifuCard.module.css';

interface WaifuCardProps {
  id: string;
  name: string;
  image: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  element?: string;
  lore?: string;
  stats?: {
    power: number;
    charm: number;
    speed: number;
  };
  captured?: boolean;
  onClick?: () => void;
  onMint?: () => void;
  onChat?: () => void;
  minted?: boolean;
  mintable?: boolean; // Can this waifu be minted?
}

const rarityColors = {
  common: '#aaa',
  rare: '#4a9eff',
  epic: '#a335ee',
  legendary: '#ff8000',
};

export function WaifuCard({
  id,
  name,
  image,
  rarity,
  element,
  lore,
  stats,
  captured = false,
  onClick,
  onMint,
  onChat,
  minted = false,
  mintable = false,
}: WaifuCardProps) {
  return (
    <div
      className={`${styles.card} ${captured ? styles.captured : ''}`}
      onClick={onClick}
      style={{ borderColor: rarityColors[rarity] }}
    >
      {/* Rarity Badge */}
      <div
        className={styles.rarityBadge}
        style={{ background: rarityColors[rarity] }}
      >
        {rarity.toUpperCase()}
      </div>

      {/* Waifu Image - Using AnimatedSprite */}
      <div className={styles.imageContainer}>
        <AnimatedSprite
          src={image}
          frameWidth={240}
          frameHeight={240}
          totalFrames={5}
          framesPerRow={5}
          row={0}
          fps={8}
          className={styles.image}
        />
        {captured && !minted && (
          <div className={styles.capturedOverlay}>
            <span className={styles.capturedText}>CAPTURED ✓</span>
          </div>
        )}
      </div>

      {/* Waifu Info */}
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>

        {element && (
          <div className={styles.element}>
            <span className={styles.elementIcon}>{getElementIcon(element)}</span>
            <span className={styles.elementText}>{element}</span>
          </div>
        )}

        {lore && (
          <p className={styles.lore}>{lore}</p>
        )}

        {stats && (
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>PWR</span>
              <div className={styles.statBar}>
                <div
                  className={styles.statFill}
                  style={{ width: `${stats.power}%` }}
                />
              </div>
              <span className={styles.statValue}>{stats.power}</span>
            </div>

            <div className={styles.stat}>
              <span className={styles.statLabel}>CHM</span>
              <div className={styles.statBar}>
                <div
                  className={styles.statFill}
                  style={{ width: `${stats.charm}%` }}
                />
              </div>
              <span className={styles.statValue}>{stats.charm}</span>
            </div>

            <div className={styles.stat}>
              <span className={styles.statLabel}>SPD</span>
              <div className={styles.statBar}>
                <div
                  className={styles.statFill}
                  style={{ width: `${stats.speed}%` }}
                />
              </div>
              <span className={styles.statValue}>{stats.speed}</span>
            </div>
          </div>
        )}

        {/* Mint Button */}
        {captured && mintable && !minted && onMint && (
          <button
            className={styles.mintButton}
            onClick={(e) => {
              e.stopPropagation();
              onMint();
            }}
          >
            ⚡ MINT NFT
          </button>
        )}

        {/* Chat Button for Minted Waifus */}
        {minted && onChat && (
          <button
            className={styles.chatButton}
            onClick={(e) => {
              e.stopPropagation();
              onChat();
            }}
          >
            💬 CHAT
          </button>
        )}

        {minted && !onChat && (
          <div className={styles.mintedBadge}>
            ✓ MINTED
          </div>
        )}
      </div>

      {/* ID Badge */}
      <div className={styles.idBadge}>#{id}</div>
    </div>
  );
}

function getElementIcon(element: string): string {
  const icons: Record<string, string> = {
    fire: '🔥',
    water: '💧',
    earth: '🌿',
    air: '💨',
    electric: '⚡',
    ice: '❄️',
    light: '✨',
    dark: '🌙',
  };
  return icons[element.toLowerCase()] || '✨';
}

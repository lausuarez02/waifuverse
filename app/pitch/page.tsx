"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/8bit/button";
import styles from "./page.module.css";

export default function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 11;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className={styles.pitchContainer}>
      {/* Slide 0: Hook */}
      <div
        className={`${styles.slide} ${styles.hookSlide} ${currentSlide === 0 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h1 className={styles.hookTitle}>When Tinder for otakus meets Pokémon Go</h1>
          <p className={styles.hookTagline}>
            Find her, charm her, make her real.
          </p>
        </div>
      </div>

      {/* Slide 1: Intro Image */}
      <div
        className={`${styles.slide} ${styles.introSlide} ${currentSlide === 1 ? styles.active : ""}`}
      >
        <div className={styles.introContent}>
          <div className={`${styles.introTextContainer} ${currentSlide === 1 ? styles.animate : ""}`}>
            <p className={`${styles.introLine} ${styles.line1}`}>You found her.</p>
            <p className={`${styles.introLine} ${styles.line2}`}>You charmed her.</p>
            <p className={`${styles.introLine} ${styles.line3}`}>She&apos;s with you now.</p>
            <p className={`${styles.introLine} ${styles.introHighlight} ${styles.line4}`}>Make her real.</p>
          </div>
        </div>
      </div>

      {/* Slide 2: Why Waifuverse */}
      <div
        className={`${styles.slide} ${styles.whySlide} ${currentSlide === 2 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Why Waifuverse?</h2>

          <div className={styles.whyGrid}>
            <div className={styles.whyCard}>
              <svg viewBox="0 0 100 90" className={styles.whyIconSvg}>
                {/* Pixel heart */}
                <rect x="20" y="5" width="20" height="10" fill="#f15bb5" />
                <rect x="60" y="5" width="20" height="10" fill="#f15bb5" />
                <rect x="10" y="15" width="10" height="10" fill="#f15bb5" />
                <rect x="20" y="15" width="20" height="10" fill="#fee2f8" />
                <rect x="40" y="15" width="20" height="10" fill="#f15bb5" />
                <rect x="60" y="15" width="20" height="10" fill="#fee2f8" />
                <rect x="80" y="15" width="10" height="10" fill="#f15bb5" />
                <rect x="10" y="25" width="10" height="10" fill="#f15bb5" />
                <rect x="20" y="25" width="60" height="10" fill="#fee2f8" />
                <rect x="80" y="25" width="10" height="10" fill="#f15bb5" />
                <rect x="10" y="35" width="10" height="10" fill="#f15bb5" />
                <rect x="20" y="35" width="60" height="10" fill="#fee2f8" />
                <rect x="80" y="35" width="10" height="10" fill="#f15bb5" />
                <rect x="10" y="45" width="10" height="10" fill="#f15bb5" />
                <rect x="20" y="45" width="60" height="10" fill="#fee2f8" />
                <rect x="80" y="45" width="10" height="10" fill="#f15bb5" />
                <rect x="20" y="55" width="60" height="10" fill="#f15bb5" />
                <rect x="30" y="65" width="40" height="10" fill="#f15bb5" />
                <rect x="40" y="75" width="20" height="10" fill="#f15bb5" />
              </svg>
              <p className={styles.whyText}>
                Many players don&apos;t chase raw power—they seek bond and dream of making her real.
              </p>
            </div>

            <div className={styles.whyCard}>
              <svg viewBox="0 0 100 105" className={styles.whyIconSvg}>
                {/* Pixel heart with map */}
                {/* Outer pink heart */}
                <rect x="25" y="5" width="10" height="10" fill="#000" />
                <rect x="65" y="5" width="10" height="10" fill="#000" />
                <rect x="15" y="15" width="10" height="10" fill="#000" />
                <rect x="25" y="15" width="40" height="10" fill="#f15bb5" />
                <rect x="75" y="15" width="10" height="10" fill="#000" />
                <rect x="10" y="25" width="5" height="10" fill="#000" />
                <rect x="15" y="25" width="70" height="10" fill="#f15bb5" />
                <rect x="85" y="25" width="5" height="10" fill="#000" />
                <rect x="5" y="35" width="5" height="10" fill="#000" />
                <rect x="10" y="35" width="10" height="10" fill="#f15bb5" />
                <rect x="20" y="35" width="60" height="10" fill="#fee2f8" />
                <rect x="80" y="35" width="10" height="10" fill="#f15bb5" />
                <rect x="90" y="35" width="5" height="10" fill="#000" />
                <rect x="5" y="45" width="5" height="10" fill="#000" />
                <rect x="10" y="45" width="10" height="10" fill="#f15bb5" />
                <rect x="20" y="45" width="60" height="10" fill="#fee2f8" />
                <rect x="80" y="45" width="10" height="10" fill="#f15bb5" />
                <rect x="90" y="45" width="5" height="10" fill="#000" />
                <rect x="10" y="55" width="5" height="10" fill="#000" />
                <rect x="15" y="55" width="70" height="10" fill="#f15bb5" />
                <rect x="85" y="55" width="5" height="10" fill="#000" />
                <rect x="15" y="65" width="5" height="10" fill="#000" />
                <rect x="20" y="65" width="60" height="10" fill="#f15bb5" />
                <rect x="80" y="65" width="5" height="10" fill="#000" />
                <rect x="25" y="75" width="5" height="5" fill="#000" />
                <rect x="30" y="75" width="40" height="10" fill="#f15bb5" />
                <rect x="70" y="75" width="5" height="5" fill="#000" />
                <rect x="35" y="85" width="5" height="5" fill="#000" />
                <rect x="40" y="85" width="20" height="10" fill="#f15bb5" />
                <rect x="60" y="85" width="5" height="5" fill="#000" />
                <rect x="45" y="95" width="10" height="5" fill="#000" />

                {/* Map/location icon in center */}
                <rect x="40" y="38" width="5" height="5" fill="#FDD835" />
                <rect x="45" y="38" width="10" height="5" fill="#FFB300" />
                <rect x="55" y="38" width="5" height="5" fill="#FDD835" />
                <rect x="45" y="43" width="10" height="10" fill="#FDD835" />
              </svg>
              <p className={styles.whyText}>
                The IRL map creates regional scarcity and opens the door to our virtual→real narrative.
              </p>
            </div>

            <div className={styles.whyCard}>
              <svg viewBox="0 0 100 80" className={styles.whyIconSvg}>
                {/* Pixel star */}
                <rect x="45" y="0" width="10" height="8" fill="#000" />
                <rect x="35" y="8" width="10" height="8" fill="#000" />
                <rect x="45" y="8" width="10" height="8" fill="#FDD835" />
                <rect x="55" y="8" width="10" height="8" fill="#000" />
                <rect x="25" y="16" width="10" height="8" fill="#000" />
                <rect x="35" y="16" width="10" height="8" fill="#FFF9C4" />
                <rect x="45" y="16" width="10" height="8" fill="#FDD835" />
                <rect x="55" y="16" width="10" height="8" fill="#FFF9C4" />
                <rect x="65" y="16" width="10" height="8" fill="#000" />
                <rect x="0" y="24" width="10" height="8" fill="#000" />
                <rect x="10" y="24" width="15" height="8" fill="#FFF9C4" />
                <rect x="25" y="24" width="10" height="8" fill="#FDD835" />
                <rect x="35" y="24" width="30" height="8" fill="#FFF9C4" />
                <rect x="65" y="24" width="10" height="8" fill="#FDD835" />
                <rect x="75" y="24" width="15" height="8" fill="#FFF9C4" />
                <rect x="90" y="24" width="10" height="8" fill="#000" />
                <rect x="10" y="32" width="10" height="8" fill="#000" />
                <rect x="20" y="32" width="60" height="8" fill="#FDD835" />
                <rect x="80" y="32" width="10" height="8" fill="#000" />
                <rect x="25" y="40" width="10" height="8" fill="#000" />
                <rect x="35" y="40" width="30" height="8" fill="#FDD835" />
                <rect x="65" y="40" width="10" height="8" fill="#000" />
                <rect x="35" y="48" width="10" height="8" fill="#000" />
                <rect x="45" y="48" width="10" height="8" fill="#FDD835" />
                <rect x="55" y="48" width="10" height="8" fill="#000" />
                <rect x="45" y="56" width="10" height="8" fill="#000" />
              </svg>
              <p className={styles.whyText}>
                The visual evolution (pixel → illustration → photo) isn&apos;t just a mechanic; it&apos;s an emotional progression.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 3: Gameplay */}
      <div
        className={`${styles.slide} ${styles.gameplaySlide} ${currentSlide === 3 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Gameplay</h2>
        </div>
      </div>

      {/* Slide 4: Find her, charm her */}
      <div
        className={`${styles.slide} ${styles.defaultBgSlide} ${currentSlide === 4 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <div className={styles.splitLayout}>
            <div className={styles.videoPlaceholder}>
              <div className={styles.phoneMockup}>
                <span className={styles.mockupLabel}>Video/Image</span>
              </div>
            </div>

            <div className={styles.contentSection}>
              <h2 className={styles.slideTitle}>Find her, charm her</h2>

              <div className={styles.stepsList}>
                <div className={styles.stepItem}>
                  <div className={styles.stepBullet}>•</div>
                  <p className={styles.stepText}>
                    Discover waifus on your local map as you explore.
                  </p>
                </div>

                <div className={styles.stepItem}>
                  <div className={styles.stepBullet}>•</div>
                  <p className={styles.stepText}>
                    Use charms to capture & enchant the ones you encounter.
                  </p>
                </div>

                <div className={styles.stepItem}>
                  <div className={styles.stepBullet}>•</div>
                  <p className={styles.stepText}>
                    Build affinity through short, daily interactions and care.
                  </p>
                </div>

                <div className={styles.stepItem}>
                  <div className={styles.stepBullet}>•</div>
                  <p className={styles.stepText}>
                    Before 7 days make a bond with your waifu creating she as a NFT or she will leave.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 5: Make her real */}
      <div
        className={`${styles.slide} ${styles.defaultBgSlide} ${currentSlide === 5 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <div className={styles.splitLayout}>
            <div className={styles.videoPlaceholder}>
              <div className={styles.phoneMockup}>
                <span className={styles.mockupLabel}>Video/Image</span>
              </div>
            </div>

            <div className={styles.contentSection}>
              <h2 className={styles.slideTitle}>Make her real</h2>

              <div className={styles.evolutionList}>
                <div className={styles.evolutionItem}>
                  <h3 className={styles.evolutionStageTitle}>Pixel</h3>
                  <p className={styles.evolutionDescription}>
                    Core identity, basic features.
                  </p>
                </div>

                <div className={styles.evolutionItem}>
                  <h3 className={styles.evolutionStageTitle}>Illustration</h3>
                  <p className={styles.evolutionDescription}>
                    Richer expressions, advanced interactions.
                  </p>
                </div>

                <div className={styles.evolutionItem}>
                  <h3 className={styles.evolutionStageTitle}>Photoreal</h3>
                  <p className={styles.evolutionDescription}>
                    Ultimate presence + AI chat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 6: Business Model & Economy */}
      <div
        className={`${styles.slide} ${styles.businessSlide} ${currentSlide === 6 ? styles.active : ""}`}
      >
        <div className={styles.businessContent}>
          <h2 className={styles.businessTitle}>Business Model & Economy</h2>

          <div className={styles.businessCardsContainer}>
            <div className={styles.economyCard}>
              <h3>Revenue Streams</h3>
              <ul>
                <li>NFT Minting (after 7 days)</li>
                <li>Evolution Payments</li>
                <li>Charm Purchases</li>
                <li>Secondary Market Royalties (5% fee)</li>
              </ul>
            </div>

            <div className={styles.economyCard}>
              <h3>Scarcity Model</h3>
              <ul>
                <li>Region-specific waifus</li>
                <li>Limited supply per location</li>
                <li>Time-based spawns</li>
                <li>Rarity tiers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 7: Market Opportunity */}
      <div
        className={`${styles.slide} ${styles.defaultBgSlide} ${currentSlide === 7 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Market Opportunity</h2>

          <p className={styles.marketIntro}>Waifuverse sits at the intersection of 3 massive markets</p>

          <div className={styles.marketCardsGrid}>
            <div className={styles.marketCard}>
              <div className={styles.marketAmount}>$20B</div>
              <h3 className={styles.marketCardTitle}>Gacha Gaming</h3>
              <p className={styles.marketCardDetail}>$12B Waifu/Anime focused (60%)</p>
            </div>

            <div className={styles.marketCard}>
              <div className={styles.marketAmount}>$1.3B</div>
              <h3 className={styles.marketCardTitle}>Pokémon GO-like</h3>
              <p className={styles.marketCardDetail}>Location-based AR gaming</p>
            </div>

            <div className={styles.marketCard}>
              <div className={styles.marketAmount}>$5B</div>
              <h3 className={styles.marketCardTitle}>AI Companions</h3>
              <p className={styles.marketCardDetail}>AI-powered relationships</p>
            </div>
          </div>

          <div className={styles.targetAudience}>
            <h3>Target Audience</h3>
            <div className={styles.audienceTags}>
              <span className={styles.tag}>Degen Crypto Users</span>
              <span className={styles.tag}>Anime Fanbase</span>
              <span className={styles.tag}>Asian Market Focus</span>
              <span className={styles.tag}>Mobile Gamers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 8: Market Opportunity 2 - Visual */}
      <div
        className={`${styles.slide} ${styles.defaultBgSlide} ${currentSlide === 8 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Total Addressable Market</h2>

          <div className={styles.unifiedChart}>
            <svg viewBox="0 0 700 450" className={styles.unifiedSvg}>
              {/* Main TAM box */}
              <rect x="40" y="40" width="620" height="320" fill="none" stroke="#f15bb5" strokeWidth="5" />

              {/* Gacha section - 66% */}
              <rect x="40" y="40" width="409" height="320" fill="#f15bb5" opacity="0.3" />
              <text x="245" y="175" textAnchor="middle" fill="#fff" fontSize="48" fontWeight="bold" className={styles.chartText}>$12B</text>
              <text x="245" y="210" textAnchor="middle" fill="#fff" fontSize="18" className={styles.chartText}>Waifu/Anime</text>
              <text x="245" y="235" textAnchor="middle" fill="#fff" fontSize="18" className={styles.chartText}>Gacha</text>

              {/* AI section - 27% */}
              <rect x="449" y="40" width="211" height="160" fill="#9d4edd" opacity="0.4" />
              <text x="555" y="105" textAnchor="middle" fill="#fff" fontSize="36" fontWeight="bold" className={styles.chartText}>$5B</text>
              <text x="555" y="135" textAnchor="middle" fill="#fff" fontSize="16" className={styles.chartText}>AI Companions</text>

              {/* AR section - 7% */}
              <rect x="449" y="200" width="211" height="160" fill="#fee2f8" opacity="0.5" />
              <text x="555" y="265" textAnchor="middle" fill="#333" fontSize="30" fontWeight="bold" className={styles.chartText}>$1.3B</text>
              <text x="555" y="295" textAnchor="middle" fill="#333" fontSize="14" className={styles.chartText}>Pokémon GO-like</text>

              {/* Total label */}
              <text x="350" y="400" textAnchor="middle" fill="#f15bb5" fontSize="36" fontWeight="bold" className={styles.chartText}>TAM: $18.3B</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Slide 9: Team */}
      <div
        className={`${styles.slide} ${styles.teamSlide} ${currentSlide === 9 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Team</h2>

          <div className={styles.teamGrid}>
            <div className={styles.teamMember}>
              <div className={styles.pixelAvatar}>
                <Image src="/lordfilipo.jpg" alt="lordfilipo" className={styles.avatarImage} width={100} height={100} />
              </div>
              <h3 className={styles.memberName}>lordfilipo</h3>
              <p className={styles.memberRole}>Co-Founder</p>
            </div>

            <div className={styles.teamMember}>
              <div className={styles.pixelAvatar}>
                <Image src="/lautaro.png" alt="lautaro" className={styles.avatarImage} width={100} height={100} />
              </div>
              <h3 className={styles.memberName}>lautaro</h3>
              <p className={styles.memberRole}>Co-Founder</p>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 10: Roadmap */}
      <div
        className={`${styles.slide} ${styles.roadmapSlide} ${currentSlide === 10 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Roadmap</h2>

          <div className={styles.roadmapTimeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3 className={styles.timelineTitle}>v0 Demo</h3>
                <div className={styles.timelineFeatures}>
                  <div className={styles.featureItem}>
                    <span className={styles.checkmark}>✓</span>
                    <span>Geolocalized capture system</span>
                  </div>
                  <div className={styles.featureItem}>
                    <span className={styles.checkmark}>✓</span>
                    <span>Minimal interaction mechanics</span>
                  </div>
                  <div className={styles.featureItem}>
                    <span className={styles.checkmark}>✓</span>
                    <span>Custodial NFT minting</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} style={{ opacity: 0.5 }}></div>
              <div className={styles.timelineContent} style={{ opacity: 0.7 }}>
                <h3 className={styles.timelineTitle}>Future Iterations</h3>
                <p className={styles.timelineDescription}>
                  Additional features and improvements coming soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className={styles.navigation}>
        <Button
          onClick={prevSlide}
          size="icon"
          variant="outline"
          className={styles.navButton}
        >
          <ChevronLeft size={24} />
        </Button>

        <div className={styles.dots}>
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${currentSlide === index ? styles.activeDot : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <Button
          onClick={nextSlide}
          size="icon"
          variant="outline"
          className={styles.navButton}
        >
          <ChevronRight size={24} />
        </Button>
      </div>
    </div>
  );
}

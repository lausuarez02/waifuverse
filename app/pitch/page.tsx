"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/8bit/button";
import styles from "./page.module.css";

export default function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 6;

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
      {/* Slide 1: Hero/Hook */}
      <div
        className={`${styles.slide} ${currentSlide === 0 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h1 className={styles.mainTitle}>WAIFUVERSE</h1>
          <p className={styles.tagline}>Charm. Bond. Evolve.</p>

          <div className={styles.heroDescription}>
            <p className={styles.description}>
              A Pokémon-Go-like experience where you discover, capture, and evolve geolocalized waifus
            </p>
          </div>

          <div className={styles.evolutionMockup}>
            <div className={styles.evolutionStage}>
              <div className={styles.mockupBox}>
                <div className={styles.pixelSprite}></div>
              </div>
              <span className={styles.stageLabel}>Pixel</span>
            </div>
            <div className={styles.arrow}>→</div>
            <div className={styles.evolutionStage}>
              <div className={styles.mockupBox}>
                <div className={styles.illustrationSprite}></div>
              </div>
              <span className={styles.stageLabel}>Illustration</span>
            </div>
            <div className={styles.arrow}>→</div>
            <div className={styles.evolutionStage}>
              <div className={styles.mockupBox}>
                <div className={styles.photoSprite}></div>
              </div>
              <span className={styles.stageLabel}>Photo Real</span>
            </div>
          </div>

          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📱</span>
              <span>Mobile Android/iOS Miniapp</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🗺️</span>
              <span>GPS-Based Gameplay</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✨</span>
              <span>Capture with Charms</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🎫</span>
              <span>Optional NFT Ownership</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 2: Gameplay Loop */}
      <div
        className={`${styles.slide} ${currentSlide === 1 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>How to Play</h2>
          <p className={styles.subtitle}>Game Loop in 4 Steps</p>

          <div className={styles.gameplayLoop}>
            <div className={styles.loopStep}>
              <div className={styles.stepNumber}>1</div>
              <h3 className={styles.stepTitle}>Explore</h3>
              <p className={styles.stepDescription}>
                Discover waifus on your local map as you explore your surroundings
              </p>
            </div>

            <div className={styles.loopArrow}>→</div>

            <div className={styles.loopStep}>
              <div className={styles.stepNumber}>2</div>
              <h3 className={styles.stepTitle}>Charm</h3>
              <p className={styles.stepDescription}>
                Use charms to capture and enchant waifus you encounter
              </p>
            </div>

            <div className={styles.loopArrow}>→</div>

            <div className={styles.loopStep}>
              <div className={styles.stepNumber}>3</div>
              <h3 className={styles.stepTitle}>Bond</h3>
              <p className={styles.stepDescription}>
                Build affinity through 7 days of light care and interaction
              </p>
            </div>

            <div className={styles.loopArrow}>→</div>

            <div className={styles.loopStep}>
              <div className={styles.stepNumber}>4</div>
              <h3 className={styles.stepTitle}>Evolve</h3>
              <p className={styles.stepDescription}>
                Progress your waifu from pixel to photo-realistic form
              </p>
            </div>
          </div>

          <div className={styles.note}>
            <p>v0: Capture and collection playable. Evolution shown as mock-up.</p>
          </div>
        </div>
      </div>

      {/* Slide 3: Evolution & Economy */}
      <div
        className={`${styles.slide} ${currentSlide === 2 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Evolution & Economy</h2>

          <div className={styles.evolutionShowcase}>
            <div className={styles.showcaseStage}>
              <div className={styles.showcaseBox}>
                <div className={styles.pixelShowcase}></div>
              </div>
              <div className={styles.showcaseInfo}>
                <h3>Pixel Form</h3>
                <p>Initial capture state</p>
                <span className={styles.progressLabel}>Affinity: 0%</span>
              </div>
            </div>

            <div className={styles.showcaseStage}>
              <div className={styles.showcaseBox}>
                <div className={styles.illustrationShowcase}></div>
              </div>
              <div className={styles.showcaseInfo}>
                <h3>Illustration</h3>
                <p>Mid-tier evolution</p>
                <span className={styles.progressLabel}>Affinity: 50%</span>
              </div>
            </div>

            <div className={styles.showcaseStage}>
              <div className={styles.showcaseBox}>
                <div className={styles.photoShowcase}></div>
              </div>
              <div className={styles.showcaseInfo}>
                <h3>Photo Real</h3>
                <p>Maximum bond achieved</p>
                <span className={styles.progressLabel}>Affinity: 100%</span>
              </div>
            </div>
          </div>

          <div className={styles.economyGrid}>
            <div className={styles.economyCard}>
              <h3>Revenue Streams</h3>
              <ul>
                <li>NFT Minting (after 7 days)</li>
                <li>Evolution Payments</li>
                <li>Charm Purchases</li>
                <li>Secondary Market Royalties</li>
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

      {/* Slide 4: Market Opportunity */}
      <div
        className={`${styles.slide} ${currentSlide === 3 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Market Opportunity</h2>

          <div className={styles.marketGrid}>
            <div className={styles.chartContainer}>
              <h3 className={styles.chartTitle}>Gacha Gaming Market</h3>
              <div className={styles.donutChart}>
                <svg viewBox="0 0 200 200" className={styles.chartSvg}>
                  {/* Background circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r="70"
                    fill="none"
                    stroke="#fee2f8"
                    strokeWidth="40"
                  />
                  {/* Waifu/Anime segment (60% of circle) */}
                  <circle
                    cx="100"
                    cy="100"
                    r="70"
                    fill="none"
                    stroke="#f15bb5"
                    strokeWidth="40"
                    strokeDasharray="263 440"
                    strokeDashoffset="0"
                    transform="rotate(-90 100 100)"
                  />
                  {/* Center text */}
                  <text
                    x="100"
                    y="95"
                    textAnchor="middle"
                    className={styles.chartCenterText}
                    fontSize="24"
                    fontWeight="bold"
                    fill="#f15bb5"
                  >
                    $20B
                  </text>
                  <text
                    x="100"
                    y="110"
                    textAnchor="middle"
                    className={styles.chartCenterSubtext}
                    fontSize="10"
                    fill="#666"
                  >
                    Annual
                  </text>
                </svg>
                <div className={styles.chartLegend}>
                  <div className={styles.legendItem}>
                    <div className={styles.legendColor} style={{ background: '#f15bb5' }}></div>
                    <span>Waifu/Anime: $12B (60%)</span>
                  </div>
                  <div className={styles.legendItem}>
                    <div className={styles.legendColor} style={{ background: '#fee2f8' }}></div>
                    <span>Other Gacha: $8B (40%)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.chartContainer}>
              <h3 className={styles.chartTitle}>AI Companions & Dating</h3>
              <div className={styles.barChart}>
                <div className={styles.barWrapper}>
                  <div className={styles.bar} style={{ height: '80%' }}>
                    <span className={styles.barLabel}>$5B</span>
                  </div>
                  <span className={styles.barXLabel}>Annual Revenue</span>
                </div>
              </div>
              <p className={styles.chartNote}>
                Growing market for AI-powered relationship experiences
              </p>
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

      {/* Slide 5: Team */}
      <div
        className={`${styles.slide} ${currentSlide === 4 ? styles.active : ""}`}
      >
        <div className={styles.slideContent}>
          <h2 className={styles.slideTitle}>Team</h2>

          <div className={styles.teamGrid}>
            <div className={styles.teamMember}>
              <div className={styles.pixelAvatar}>
                <div className={styles.avatarPlaceholder}>LF</div>
              </div>
              <h3 className={styles.memberName}>lordfilipo</h3>
              <p className={styles.memberRole}>Co-Founder</p>
            </div>

            <div className={styles.teamMember}>
              <div className={styles.pixelAvatar}>
                <div className={styles.avatarPlaceholder}>LA</div>
              </div>
              <h3 className={styles.memberName}>lautaro</h3>
              <p className={styles.memberRole}>Co-Founder</p>
            </div>
          </div>

          <div className={styles.teamNote}>
            <p>Building the future of location-based waifu experiences</p>
          </div>
        </div>
      </div>

      {/* Slide 6: Roadmap */}
      <div
        className={`${styles.slide} ${currentSlide === 5 ? styles.active : ""}`}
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

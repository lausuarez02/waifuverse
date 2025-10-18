const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

/**
 * MiniApp configuration object. Must follow the Farcaster MiniApp specification.
 *
 * @see {@link https://miniapps.farcaster.xyz/docs/guides/publishing}
 */
export const minikitConfig = {
  accountAssociation: {
    header: "",
    payload: "",
    signature: ""
  },
  miniapp: {
    version: "1",
    name: "WaifuVerse",
    subtitle: "Your Waifu Adventure Game",
    description: "Explore the WaifuVerse and collect unique characters",
    screenshotUrls: [`${ROOT_URL}/screenshot-portrait.png`],
    iconUrl: `${ROOT_URL}/blue-icon.png`,
    splashImageUrl: `${ROOT_URL}/blue-hero.png`,
    splashBackgroundColor: "#000000",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "social",
    tags: ["gaming", "nft", "collectibles", "web3"],
    heroImageUrl: `${ROOT_URL}/blue-hero.png`,
    tagline: "Collect and explore your waifus",
    ogTitle: "WaifuVerse - Your Waifu Adventure",
    ogDescription: "Explore the WaifuVerse and collect unique characters",
    ogImageUrl: `${ROOT_URL}/blue-hero.png`,
  },
} as const;


const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

/**
 * MiniApp configuration object. Must follow the Farcaster MiniApp specification.
 *
 * @see {@link https://miniapps.farcaster.xyz/docs/guides/publishing}
 */
export const minikitConfig = {
  
    "accountAssociation": {
      "header": "eyJmaWQiOjgzMjc4MCwidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweEUwYzIyMDRkOGFFNzZCNzc1YjE0QzVkNEMwNzNkMTZDNWI5QTAyOGUifQ",
      "payload": "eyJkb21haW4iOiJkNGIzYmQ5NDMzZjYubmdyb2suYXBwIn0",
      "signature": "MHg1ZTY4ZDBiYTQ4NGQ4ZTE0NjI2NWU1YWJhZTE4Y2I0MDU4MGEwZTBlNjY4NTU3MzVkYTdiOTNjMGEyNTkyMDE5MWIwZWRlYmM2MmYxMDUwOWFhZGE4ZGMxMGZiOTU3MWQwZDc0ZmI3OTczNzYzNjg2YTlkMmY5MDZlZTFlZGYzZDFj"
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
  }

} as const;


![WaifuVerse](./public/blue-icon.jpeg)

# WaifuVerse
A Pokemon GO-style NFT collection game built as a Farcaster Mini App. Capture waifus in the real world, mint them as NFTs on Base blockchain, and chat with your collection using AI.

## Features


- 🗺️ **Real-world Map** - Hunt waifus using your GPS location
- 💖 **NFT Minting** - Mint captured waifus as ERC-721 NFTs on Base
- 💬 **AI Chat** - Talk to your minted waifus powered by Grok AI
- 🎮 **8-bit Retro UI** - Pixel-perfect retro gaming aesthetic
- 🔐 **Signature-based Minting** - Only game-captured waifus can be minted
- 🌐 **Farcaster Integration** - Built as a Farcaster Mini App

## Tech Stack


- **Frontend:** Next.js 15, React, TypeScript
- **Styling:** CSS Modules, 8-bit UI components
- **Blockchain:** Base (L2), ethers.js, wagmi, OnchainKit
- **Auth:** Farcaster Quick Auth (JWT)
- **Database:** Supabase (PostgreSQL)
- **AI:** Grok-2 API
- **Maps:** Leaflet with custom pixel styling
- **Smart Contract:** ERC-721 with signature-based minting

## Prerequisites

Before getting started, make sure you have:

* [Farcaster](https://farcaster.xyz/) account
* [Vercel](https://vercel.com/) account for hosting
* [Coinbase Developer Platform](https://portal.cdp.coinbase.com/) API Key
* [Supabase](https://supabase.com/) project
* [Grok API](https://console.x.ai/) key (for AI chat)
* Base wallet with ETH for contract deployment

## Getting Started

### 1. Clone this repository 

```bash
git clone https://github.com/base/demos.git
```

### 2. Install dependencies:

```bash
cd demos/minikit/waitlist-mini-app-qs
npm install
```

### 3. Configure environment variables

Create a `.env.local` file and add your environment variables:

```bash
# App Configuration
NEXT_PUBLIC_PROJECT_NAME="WaifuVerse"
NEXT_PUBLIC_URL=http://localhost:3000

# Coinbase Developer Platform
NEXT_PUBLIC_ONCHAINKIT_API_KEY=<YOUR-CDP-API-KEY>

# Supabase
NEXT_PUBLIC_SUPABASE_URL=<YOUR-SUPABASE-URL>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<YOUR-SUPABASE-ANON-KEY>

# Smart Contract
NEXT_PUBLIC_CONTRACT_ADDRESS=0xEE5F14f1b6D72AC63a01a4C0C84a0041D2273D68
GAME_SIGNER_PRIVATE_KEY=<YOUR-GAME-SIGNER-PRIVATE-KEY>
OWNER_PRIVATE_KEY=<YOUR-OWNER-PRIVATE-KEY>

# AI Chat (Grok)
XAI_API_KEY=<YOUR-GROK-API-KEY>

# Farcaster Auth
FARCASTER_DOMAIN=localhost:3000
```

**Important:** Never commit `.env.local` to git! The `.gitignore` file should already exclude it.

### 4. Run locally:

```bash
npm run dev
```

## Customization

### Update Manifest Configuration

The `minikit.config.ts` file configures your manifest located at `app/.well-known/farcaster.json`.

**Skip the `accountAssociation` object for now.**

To personalize your app, change the `name`, `subtitle`, and `description` fields and add images to your `/public` folder. Then update their URLs in the file.

## Deployment

### 1. Deploy to Vercel

```bash
vercel --prod
```

You should have a URL deployed to a domain similar to: `https://your-vercel-project-name.vercel.app/`

### 2. Update environment variables

Add your production URL to your local `.env` file:

```bash
NEXT_PUBLIC_PROJECT_NAME="Your App Name"
NEXT_PUBLIC_ONCHAINKIT_API_KEY=<Replace-WITH-YOUR-CDP-API-KEY>
NEXT_PUBLIC_URL=https://your-vercel-project-name.vercel.app/
```

### 3. Upload environment variables to Vercel

Add environment variables to your production environment:

```bash
vercel env add NEXT_PUBLIC_PROJECT_NAME production
vercel env add NEXT_PUBLIC_ONCHAINKIT_API_KEY production
vercel env add NEXT_PUBLIC_URL production
```

## Smart Contract

### Contract Information

**Contract Address:** `0xEE5F14f1b6D72AC63a01a4C0C84a0041D2273D68`
**Network:** Base Mainnet (Chain ID: 8453)
**Standard:** ERC-721 (WaifuVerse)

**Links:**
- [View on BaseScan](https://basescan.org/address/0xEE5F14f1b6D72AC63a01a4C0C84a0041D2273D68)
- [OpenSea Collection](https://opensea.io/collection/waifuverse-6)

### How It Works

The contract uses **signature-based minting** to prevent unauthorized NFT creation:

1. Player captures waifu in-game (verified by backend)
2. Backend generates cryptographic signature for that specific player + waifu
3. Player submits signature to smart contract with ETH payment
4. Contract verifies signature came from game backend
5. NFT is minted to player's wallet

**Key Security Features:**
- Only backend with private key can authorize mints
- Each signature is one-time use (prevents replay attacks)
- Signature includes player address (can't be transferred)
- Chain-specific signatures (prevents cross-chain abuse)

### Minting Flow

```typescript
// Backend generates signature
const signature = generateMintSignature(playerAddress, waifuId);

// Frontend calls contract
await contract.mint(waifuId, signature, { value: price });
```

### Contract Functions

**For Players:**
- `mint(waifuId, signature)` - Mint a waifu NFT with backend-provided signature

**For Admin:**
- `addWaifu()` - Add new waifu type to collection
- `toggleWaifu()` - Enable/disable minting for a waifu
- `updateWaifuPrice()` - Update mint price
- `withdraw()` - Withdraw collected ETH

### On-Chain Metadata

Metadata is stored **directly on-chain** (no IPFS needed):

```json
{
  "name": "Eve #2",
  "description": "A captured waifu from WaifuVerse game.",
  "image": "https://supabase.co/.../waifu_01.jpeg",
  "attributes": [
    { "trait_type": "Waifu", "value": "Eve" },
    { "trait_type": "Serial Number", "value": 2 },
    { "trait_type": "Mint Value", "value": "0.000001 ETH" }
  ]
}
```

For detailed contract documentation, see the `/contract` folder.

## Account Association

### 1. Sign Your Manifest

1. Navigate to [Farcaster Manifest tool](https://farcaster.xyz/~/developers/mini-apps/manifest)
2. Paste your domain in the form field (ex: your-vercel-project-name.vercel.app)
3. Click the `Generate account association` button and follow the on-screen instructions for signing with your Farcaster wallet
4. Copy the `accountAssociation` object

### 2. Update Configuration

Update your `minikit.config.ts` file to include the `accountAssociation` object:

```ts
export const minikitConfig = {
    accountAssociation: {
        "header": "your-header-here",
        "payload": "your-payload-here",
        "signature": "your-signature-here"
    },
    frame: {
        // ... rest of your frame configuration
    },
}
```

### 3. Deploy Updates

```bash
vercel --prod
```

## Testing and Publishing

### 1. Preview Your App

Go to [base.dev/preview](https://base.dev/preview) to validate your app:

1. Add your app URL to view the embeds and click the launch button to verify the app launches as expected
2. Use the "Account association" tab to verify the association credentials were created correctly
3. Use the "Metadata" tab to see the metadata added from the manifest and identify any missing fields

### 2. Publish to Base App

To publish your app, create a post in the Base app with your app's URL.

## Game Features

### Map View
- Real-time GPS tracking with custom pixel-styled map
- Heart markers show waifu locations
- Distance and direction indicators
- Capture range detection (50m radius)

### NFT System
- Signature-based minting (prevents bot abuse)
- On-chain metadata (no IPFS needed)
- Rarity tiers: Common, Rare, Epic, Legendary
- Supply caps per waifu
- Automatic OpenSea integration

### AI Chat
- Talk to minted waifus using Grok-2 AI
- Unique personality per waifu
- Streaming responses for real-time chat
- 8-bit styled chat interface

## Project Structure

```
waifuverse/
├── app/
│   ├── api/              # Backend API routes
│   │   ├── auth/         # Farcaster authentication
│   │   ├── chat/         # AI chat endpoint
│   │   ├── capture/      # Waifu capture logic
│   │   ├── mint-signature/ # Signature generation
│   │   └── spawns/       # Waifu spawn management
│   ├── game/             # Game pages
│   │   └── charm/
│   │       ├── map/      # Map view
│   │       ├── hunt/     # Hunt mode
│   │       ├── collection/ # NFT collection
│   │       └── chat/     # AI chat
│   └── page.tsx          # Landing page
├── components/
│   ├── ui/8bit/          # 8-bit UI components
│   ├── PixelMap.tsx      # Custom Leaflet map
│   └── WaifuCard.tsx     # NFT card component
├── contract/             # Smart contract (Hardhat)
├── lib/
│   ├── contract-abi.ts   # Contract ABI & address
│   ├── store.ts          # Local storage utils
│   └── geo.ts            # GPS utilities
└── public/
    ├── waifus/           # Waifu sprite images
    └── videos/           # Intro video

```

## Learn More

- [Smart Contract Documentation](./contract/README.md) - Detailed contract guide
- [Base Mini Apps Tutorial](https://docs.base.org/docs/mini-apps/quickstart/create-new-miniapp/)
- [Farcaster SDK Docs](https://docs.farcaster.xyz/)
- [OnchainKit Docs](https://onchainkit.xyz/)

## License

MIT

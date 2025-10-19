import { NextResponse } from 'next/server';

// TEST MODE: All spawns at same location for easy testing
// Set this to your current location with a huge radius to test captures easily
const spawns = [
  {
    id: "w1",
    name: "Sakura",
    lat: -34.6037,
    lng: -58.3816,
    radius: 50000, // 50km radius for testing
    img: "/waifus/waifu00/waifus_00.png",
    capturedImg: "/waifus/waifu00/waifus_00_captured.png",
    rarity: "common",
    emoji: "🌸"
  },
  {
    id: "w2",
    name: "Luna",
    lat: -40.158595,
    lng: -71.352592,
    radius: 50000, // 50km radius for testing
    img: "/waifus/waifu00/waifus_00.png",
    capturedImg: "/waifus/waifu00/waifus_00_captured.png",
    rarity: "rare",
    emoji: "🌙"
  },
  {
    id: "w3",
    name: "Yuki",
    lat: -34.6037,
    lng: -58.3816,
    radius: 50000, // 50km radius for testing
    img: "/waifus/waifu00/waifus_00.png",
    capturedImg: "/waifus/waifu00/waifus_00_captured.png",
    rarity: "epic",
    emoji: "❄️"
  },
  {
    id: "w4",
    name: "Hana",
    lat: -34.842535,
    lng: -58.282251,
    radius: 50000, // 50km radius for testing
    img: "/waifus/waifu00/waifus_00.png",
    capturedImg: "/waifus/waifu00/waifus_00_captured.png",
    rarity: "common",
    emoji: "🌺"
  }
];

export async function GET() {
  return NextResponse.json(spawns);
}

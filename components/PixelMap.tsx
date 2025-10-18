"use client";
import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

interface PixelMapProps {
  center: [number, number];
  zoom?: number;
  markers?: Array<{
    id: string;
    position: [number, number];
    spriteUrl: string; // The sprite image path
    inRange?: boolean;
    captured?: boolean;
  }>;
  className?: string;
}

// Random decorative objects that appear on the map (8-bit style)
const DECORATIVE_OBJECTS = [
  { symbol: "▲", color: "#2d5016", type: "tree" },
  { symbol: "♠", color: "#228b22", type: "tree" },
  { symbol: "♣", color: "#006400", type: "tree" },
  { symbol: "■", color: "#8b4513", type: "building" },
  { symbol: "▪", color: "#a0522d", type: "building" },
  { symbol: "◆", color: "#696969", type: "rock" },
  { symbol: "●", color: "#778899", type: "rock" },
  { symbol: "★", color: "#ffd700", type: "sparkle" },
  { symbol: "✦", color: "#ffff00", type: "sparkle" },
  { symbol: "❀", color: "#ff1493", type: "flower" },
  { symbol: "✿", color: "#ff69b4", type: "flower" },
  { symbol: "❁", color: "#ff6347", type: "flower" },
  { symbol: "◕", color: "#8b0000", type: "item" },
];

// Generate random decorative objects around the center
function generateDecorativeObjects(center: [number, number], count: number = 30) {
  const objects = [];
  for (let i = 0; i < count; i++) {
    // Random offset within ~500m radius
    const latOffset = (Math.random() - 0.5) * 0.008;
    const lngOffset = (Math.random() - 0.5) * 0.008;

    const obj = DECORATIVE_OBJECTS[Math.floor(Math.random() * DECORATIVE_OBJECTS.length)];

    objects.push({
      id: `deco-${i}`,
      position: [center[0] + latOffset, center[1] + lngOffset] as [number, number],
      symbol: obj.symbol,
      color: obj.color,
      type: obj.type,
    });
  }
  return objects;
}

// Custom waifu sprite icon creator (uses actual 8-bit sprites)
function createWaifuSpriteIcon(spriteUrl: string, inRange?: boolean, captured?: boolean) {
  const floatAnimation = `
    @keyframes floatWaifu {
      0%, 100% { transform: translateY(0) translateX(-50%); }
      50% { transform: translateY(-8px) translateX(-50%); }
    }
  `;

  return L.divIcon({
    html: `
      <style>${floatAnimation}</style>
      <div style="
        position: relative;
        width: 60px;
        height: 60px;
        image-rendering: pixelated;
        image-rendering: -moz-crisp-edges;
        image-rendering: crisp-edges;
        animation: floatWaifu 3s ease-in-out infinite;
        pointer-events: none;
      ">
        <img
          src="${spriteUrl}"
          style="
            width: 60px;
            height: 60px;
            image-rendering: pixelated;
            object-fit: cover;
            object-position: 0 0;
            filter: ${captured ? 'grayscale(1) opacity(0.5)' : inRange ? 'drop-shadow(0 0 15px rgba(0, 255, 0, 1))' : 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8))'};
          "
        />
      </div>
    `,
    className: '',
    iconSize: [60, 60],
    iconAnchor: [30, 30],
  });
}

// Player icon
function createPlayerIcon() {
  return L.divIcon({
    html: `
      <style>
        @keyframes playerPulseAnim {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 20px rgba(241, 91, 181, 0.8), 0 0 40px rgba(241, 91, 181, 0.5);
          }
          50% {
            transform: scale(1.2);
            box-shadow: 0 0 30px rgba(241, 91, 181, 1), 0 0 60px rgba(241, 91, 181, 0.7);
          }
        }
      </style>
      <div style="
        width: 24px;
        height: 24px;
        background: #f15bb5;
        border: 3px solid #fff;
        border-radius: 50%;
        animation: playerPulseAnim 1.5s ease-in-out infinite;
        pointer-events: none;
      "></div>
    `,
    className: '',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

// Decorative object icon (8-bit style symbols)
function createDecoIcon(symbol: string, color: string) {
  return L.divIcon({
    html: `
      <div style="
        font-size: 1.8rem;
        font-family: 'Courier New', monospace;
        font-weight: bold;
        color: ${color};
        opacity: 0.7;
        text-shadow:
          -1px -1px 0 #000,
          1px -1px 0 #000,
          -1px 1px 0 #000,
          1px 1px 0 #000;
        pointer-events: none;
        image-rendering: pixelated;
        -webkit-font-smoothing: none;
      ">
        ${symbol}
      </div>
    `,
    className: '',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

// Component to re-center map when center prop changes
function RecenterMap({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  return null;
}

export default function PixelMap({
  center,
  zoom = 15,
  markers = [],
  className = "",
}: PixelMapProps) {
  // Generate decorative objects (only once per center)
  const decorativeObjects = generateDecorativeObjects(center, 40);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      {/* Custom CSS for retro pink 8-bit map styling */}
      <style>{`
        /* Retro game map - enhance colors, make water BLUE and add pink tint to roads */
        .retro-game-tiles {
          filter:
            saturate(3)
            contrast(1.3)
            brightness(1.05);
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        /* Add pink overlay to the entire map container */
        .leaflet-tile-pane::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            to bottom,
            rgba(255, 0, 200, 0.15),
            rgba(200, 0, 255, 0.1)
          );
          mix-blend-mode: overlay;
          pointer-events: none;
        }

        /* 8-bit pixelated font for all map labels and text */
        .leaflet-container {
          font-family: var(--font-press-start), 'Courier New', monospace !important;
          font-size: 9px !important;
          image-rendering: pixelated;
          -webkit-font-smoothing: none;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Make all text labels visible with retro 8-bit styling */
        .leaflet-container text,
        .leaflet-container span:not(.leaflet-control-zoom-in):not(.leaflet-control-zoom-out),
        .leaflet-container div {
          font-family: var(--font-press-start), 'Courier New', monospace !important;
          font-weight: 400 !important;
          letter-spacing: 0.5px !important;
          text-shadow:
            -2px -2px 0 #000,
            2px -2px 0 #000,
            -2px 2px 0 #000,
            2px 2px 0 #000,
            0 0 5px rgba(241, 91, 181, 1),
            0 0 10px rgba(241, 91, 181, 0.6) !important;
          image-rendering: pixelated;
          -webkit-font-smoothing: none;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Specifically target map tile text labels (street names, etc) */
        .leaflet-tile-pane text,
        .leaflet-overlay-pane text,
        .leaflet-marker-pane text {
          font-family: var(--font-press-start), 'Courier New', monospace !important;
          font-size: 10px !important;
          fill: #f15bb5 !important;
          stroke: #000 !important;
          stroke-width: 3px !important;
          paint-order: stroke fill !important;
        }

        /* Style map attribution text */
        .leaflet-control-attribution {
          font-size: 7px !important;
          background: rgba(241, 91, 181, 0.85) !important;
          color: #fff !important;
          border: 2px solid #000 !important;
          padding: 4px 6px !important;
          font-family: var(--font-press-start), monospace !important;
        }

        .leaflet-control-attribution a {
          color: #fff !important;
          text-decoration: underline !important;
        }

        /* Zoom controls with retro styling */
        .leaflet-control-zoom a {
          background: #f15bb5 !important;
          color: white !important;
          border: 3px solid #000 !important;
          font-family: var(--font-press-start), monospace !important;
          width: 32px !important;
          height: 32px !important;
          line-height: 26px !important;
          box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.3) !important;
        }

        .leaflet-control-zoom a:hover {
          background: #ff006e !important;
          box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.5) !important;
        }
      `}</style>

      {/* SVG filter for pixelation/mosaic effect */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <filter id="pixelate">
            {/* Pixelate by reducing color depth - more levels for vibrant colors */}
            <feComponentTransfer>
              <feFuncR type="discrete" tableValues="0 0.14 0.28 0.42 0.57 0.71 0.85 1" />
              <feFuncG type="discrete" tableValues="0 0.14 0.28 0.42 0.57 0.71 0.85 1" />
              <feFuncB type="discrete" tableValues="0 0.14 0.28 0.42 0.57 0.71 0.85 1" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className={className}
        style={{ width: "100%", height: "100%", minHeight: "600px" }}
        zoomControl={true}
      >
        <RecenterMap center={center} />

        {/* Single layer approach - OSM with custom CSS filter */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={20}
          className="retro-game-tiles"
        />

        {/* Decorative objects scattered around - 8-bit style */}
        {decorativeObjects.map((obj) => (
          <Marker
            key={obj.id}
            position={obj.position}
            icon={createDecoIcon(obj.symbol, obj.color)}
          />
        ))}

        {/* Player marker */}
        <Marker position={center} icon={createPlayerIcon()} />

        {/* Waifu markers - using actual 8-bit sprites */}
        {markers.map((marker) => (
          <div key={marker.id}>
            <Marker
              position={marker.position}
              icon={createWaifuSpriteIcon(
                marker.spriteUrl, // Use the actual sprite path
                marker.inRange,
                marker.captured
              )}
            />
            {marker.inRange && !marker.captured && (
              <Circle
                center={marker.position}
                radius={50}
                pathOptions={{
                  color: "#00ff00",
                  fillColor: "#00ff00",
                  fillOpacity: 0.2,
                  weight: 3,
                }}
              />
            )}
          </div>
        ))}
      </MapContainer>
    </div>
  );
}

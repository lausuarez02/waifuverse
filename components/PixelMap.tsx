"use client";
import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import * as React from "react";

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

// Simplified waifu sprite icon - no animations for performance
function createWaifuSpriteIcon(spriteUrl: string, inRange?: boolean, captured?: boolean) {
  const glowColor = captured ? 'transparent' : inRange ? '#00ff00' : '#f15bb5';
  const opacity = captured ? '0.5' : '1';

  return L.divIcon({
    html: `
      <div style="
        width: 40px;
        height: 40px;
        overflow: hidden;
        image-rendering: pixelated;
        pointer-events: none;
      ">
        <img
          src="${spriteUrl}"
          style="
            width: 160px;
            height: auto;
            image-rendering: pixelated;
            object-fit: none;
            opacity: ${opacity};
            ${captured ? 'filter: grayscale(1);' : `box-shadow: 0 0 10px ${glowColor};`}
          "
        />
      </div>
    `,
    className: '',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
}

// Simplified player icon - no animation
function createPlayerIcon() {
  return L.divIcon({
    html: `
      <div style="
        width: 20px;
        height: 20px;
        background: #f15bb5;
        border: 3px solid #fff;
        border-radius: 50%;
        box-shadow: 0 0 15px rgba(241, 91, 181, 0.8);
        pointer-events: none;
      "></div>
    `,
    className: '',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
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
  const [isLoading, setIsLoading] = React.useState(true);

  // Removed decorative objects to improve performance
  // const decorativeObjects = generateDecorativeObjects(center, 40);

  React.useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      {/* Custom CSS for retro pink 8-bit map styling */}
      <style>{`
        /* Simplified retro game map - reduced filters for performance */
        .retro-game-tiles {
          filter: saturate(2) contrast(1.15);
          image-rendering: pixelated;
        }

        /* Simplified pink overlay */
        .leaflet-tile-pane::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255, 0, 200, 0.12);
          mix-blend-mode: overlay;
          pointer-events: none;
        }

        /* Simplified font styling - removed heavy text-shadows */
        .leaflet-container {
          font-family: var(--font-press-start), monospace !important;
          font-size: 9px !important;
        }

        /* Simplified controls */
        .leaflet-control-attribution {
          font-size: 6px !important;
          background: rgba(0, 0, 0, 0.7) !important;
          color: #fff !important;
        }

        .leaflet-control-zoom a {
          background: #f15bb5 !important;
          color: white !important;
        }
      `}</style>

      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className={className}
        style={{ width: "100%", height: "100%", minHeight: "600px" }}
        zoomControl={true}
        preferCanvas={true}
        updateWhenIdle={true}
        updateWhenZooming={false}
        keepBuffer={2}
      >
        <RecenterMap center={center} />

        {/* Single layer approach - OSM with custom CSS filter */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={18}
          minZoom={12}
          tileSize={256}
          updateWhenZooming={false}
          updateWhenIdle={true}
          keepBuffer={2}
          className="retro-game-tiles"
        />

        {/* Removed decorative objects for better performance */}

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

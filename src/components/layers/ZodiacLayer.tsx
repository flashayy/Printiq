"use client";

import type { ZodiacLayer } from "@/types/layers";
import { ZODIAC_SIGNS, CONSTELLATION_DATA } from "@/lib/constants";

interface Props {
  layer: ZodiacLayer;
  size: number;
}

export default function ZodiacLayerRenderer({ layer, size }: Props) {
  const sign = ZODIAC_SIGNS[layer.sign];
  const constellation = CONSTELLATION_DATA[layer.sign];
  const padding = size * 0.1;
  const innerSize = size - padding * 2;

  // Draw constellation stars and lines
  const stars = constellation.stars.map(([nx, ny]) => ({
    x: padding + nx * innerSize,
    y: padding + ny * innerSize,
  }));

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Outer decorative circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 4}
        fill="none"
        stroke={layer.color}
        strokeWidth={layer.strokeWidth}
        strokeDasharray="4 6"
        opacity={0.5}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 12}
        fill="none"
        stroke={layer.color}
        strokeWidth={layer.strokeWidth * 0.5}
        opacity={0.3}
      />

      {/* Constellation lines */}
      {constellation.lines.map(([from, to], idx) => (
        <line
          key={idx}
          x1={stars[from].x}
          y1={stars[from].y}
          x2={stars[to].x}
          y2={stars[to].y}
          stroke={layer.color}
          strokeWidth={layer.strokeWidth * 0.6}
          opacity={0.5}
          strokeLinecap="round"
        />
      ))}

      {/* Constellation stars */}
      {stars.map((star, idx) => (
        <g key={idx}>
          <circle
            cx={star.x}
            cy={star.y}
            r={idx === 0 ? 5 : 3}
            fill={layer.color}
            opacity={0.9}
          />
          {/* Glow effect */}
          <circle
            cx={star.x}
            cy={star.y}
            r={idx === 0 ? 9 : 5}
            fill={layer.color}
            opacity={0.2}
          />
        </g>
      ))}

      {/* Zodiac symbol in center */}
      <text
        x={size / 2}
        y={size / 2 + (layer.showLabel ? -8 : 14)}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={size * 0.22}
        fill={layer.color}
        fontFamily="serif"
      >
        {sign.symbol}
      </text>

      {/* Sign label */}
      {layer.showLabel && (
        <>
          <text
            x={size / 2}
            y={size / 2 + size * 0.15}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={size * 0.1}
            fill={layer.color}
            fontFamily="serif"
            letterSpacing={2}
          >
            {sign.label.toUpperCase()}
          </text>
          <text
            x={size / 2}
            y={size / 2 + size * 0.25}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={size * 0.065}
            fill={layer.color}
            fontFamily="serif"
            opacity={0.7}
          >
            {sign.dates}
          </text>
        </>
      )}

      {/* Element indicator dots */}
      {[0, 90, 180, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const r = size / 2 - 8;
        return (
          <circle
            key={deg}
            cx={size / 2 + r * Math.sin(rad)}
            cy={size / 2 - r * Math.cos(rad)}
            r={2.5}
            fill={layer.color}
            opacity={0.8}
          />
        );
      })}
    </svg>
  );
}

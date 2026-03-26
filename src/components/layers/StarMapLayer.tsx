"use client";

import { useMemo } from "react";
import type { StarMapLayer } from "@/types/layers";

interface Props {
  layer: StarMapLayer;
  size: number;
}

// Seeded pseudo-random for deterministic star generation
function seededRandom(seed: number) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// Simple star catalog positions (major stars, normalized 0-1)
const MAJOR_STARS = [
  { x: 0.12, y: 0.08, mag: 1.0, name: "Sirius" },
  { x: 0.72, y: 0.15, mag: 0.8, name: "Canopus" },
  { x: 0.45, y: 0.28, mag: 0.6, name: "Arcturus" },
  { x: 0.88, y: 0.22, mag: 0.5, name: "Vega" },
  { x: 0.33, y: 0.42, mag: 0.7, name: "Rigel" },
  { x: 0.65, y: 0.55, mag: 0.9, name: "Betelgeuse" },
  { x: 0.2,  y: 0.72, mag: 0.6, name: "Polaris" },
  { x: 0.55, y: 0.8,  mag: 0.5, name: "Altair" },
  { x: 0.78, y: 0.65, mag: 0.4, name: "Aldebaran" },
  { x: 0.38, y: 0.18, mag: 0.8, name: "Spica" },
  { x: 0.92, y: 0.48, mag: 0.5, name: "Antares" },
  { x: 0.15, y: 0.55, mag: 0.4, name: "Deneb" },
];

interface StarPoint {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

export default function StarMapLayerRenderer({ layer, size }: Props) {
  const { stars, width, height } = useMemo(() => {
    const w = size;
    const h = size;
    const seed = layer.date.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const rand = seededRandom(seed);

    const generatedStars: StarPoint[] = [];

    // Background faint stars
    for (let i = 0; i < layer.starCount; i++) {
      generatedStars.push({
        x: rand() * w,
        y: rand() * h,
        radius: rand() * 1.2 + 0.2,
        opacity: rand() * 0.5 + 0.2,
      });
    }

    // Medium stars
    for (let i = 0; i < Math.floor(layer.starCount * 0.3); i++) {
      generatedStars.push({
        x: rand() * w,
        y: rand() * h,
        radius: rand() * 1.8 + 1,
        opacity: rand() * 0.4 + 0.5,
      });
    }

    return { stars: generatedStars, width: w, height: h };
  }, [layer.starCount, layer.date, size]);

  // Major named stars
  const namedStars = useMemo(() =>
    MAJOR_STARS.map((s) => ({
      ...s,
      cx: s.x * size,
      cy: s.y * size,
      r: (s.mag * 3.5 + 1.5),
    })),
    [size]
  );

  // Milky way band (simplified)
  const milkyWayPath = useMemo(() => {
    const pts = [
      [size * 0.1, size * 0.1],
      [size * 0.25, size * 0.25],
      [size * 0.4, size * 0.35],
      [size * 0.5, size * 0.5],
      [size * 0.6, size * 0.65],
      [size * 0.75, size * 0.75],
      [size * 0.9, size * 0.9],
    ];
    return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  }, [size]);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background */}
      {layer.showBackground && (
        <rect
          x={0}
          y={0}
          width={width}
          height={height}
          fill={layer.backgroundColor}
          rx={8}
        />
      )}

      {/* Milky way band */}
      <path
        d={milkyWayPath}
        fill="none"
        stroke="rgba(180,180,255,0.06)"
        strokeWidth={size * 0.12}
        strokeLinecap="round"
      />

      {/* Background stars */}
      {stars.map((star, idx) => (
        <circle
          key={idx}
          cx={star.x}
          cy={star.y}
          r={star.radius}
          fill={layer.starColor}
          opacity={star.opacity}
        />
      ))}

      {/* Named major stars with glow */}
      {namedStars.map((star, idx) => (
        <g key={idx}>
          <circle cx={star.cx} cy={star.cy} r={star.r * 3} fill={layer.starColor} opacity={0.06} />
          <circle cx={star.cx} cy={star.cy} r={star.r * 1.8} fill={layer.starColor} opacity={0.15} />
          <circle cx={star.cx} cy={star.cy} r={star.r} fill={layer.starColor} opacity={0.95} />
          {/* Star spike cross for bright stars */}
          {star.mag > 0.7 && (
            <>
              <line x1={star.cx - star.r * 2} y1={star.cy} x2={star.cx + star.r * 2} y2={star.cy}
                stroke={layer.starColor} strokeWidth={0.5} opacity={0.4} />
              <line x1={star.cx} y1={star.cy - star.r * 2} x2={star.cx} y2={star.cy + star.r * 2}
                stroke={layer.starColor} strokeWidth={0.5} opacity={0.4} />
            </>
          )}
        </g>
      ))}

      {/* Constellation outlines (if enabled) */}
      {layer.showConstellations && (
        <>
          {/* Orion outline */}
          <g opacity={0.4}>
            <line x1={size*0.3} y1={size*0.25} x2={size*0.45} y2={size*0.35} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.45} y1={size*0.35} x2={size*0.55} y2={size*0.35} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.55} y1={size*0.35} x2={size*0.7} y2={size*0.25} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.45} y1={size*0.35} x2={size*0.5} y2={size*0.55} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.55} y1={size*0.35} x2={size*0.5} y2={size*0.55} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.5} y1={size*0.55} x2={size*0.4} y2={size*0.7} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.5} y1={size*0.55} x2={size*0.6} y2={size*0.7} stroke={layer.constellationColor} strokeWidth={0.8} />
          </g>
          {/* Big Dipper outline */}
          <g opacity={0.35}>
            <line x1={size*0.15} y1={size*0.55} x2={size*0.22} y2={size*0.5} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.22} y1={size*0.5} x2={size*0.28} y2={size*0.52} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.28} y1={size*0.52} x2={size*0.32} y2={size*0.48} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.32} y1={size*0.48} x2={size*0.35} y2={size*0.55} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.35} y1={size*0.55} x2={size*0.28} y2={size*0.62} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.28} y1={size*0.62} x2={size*0.22} y2={size*0.6} stroke={layer.constellationColor} strokeWidth={0.8} />
            <line x1={size*0.22} y1={size*0.6} x2={size*0.15} y2={size*0.55} stroke={layer.constellationColor} strokeWidth={0.8} />
          </g>
        </>
      )}

      {/* Decorative border circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 2}
        fill="none"
        stroke={layer.color}
        strokeWidth={1}
        opacity={0.4}
      />

      {/* Cardinal direction labels */}
      {[
        { label: "N", x: size / 2, y: 14 },
        { label: "S", x: size / 2, y: size - 6 },
        { label: "E", x: size - 8, y: size / 2 },
        { label: "W", x: 8, y: size / 2 },
      ].map(({ label, x, y }) => (
        <text
          key={label}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={size * 0.05}
          fill={layer.color}
          fontFamily="serif"
          opacity={0.7}
        >
          {label}
        </text>
      ))}
    </svg>
  );
}

"use client";

import type { InitialsLayer } from "@/types/layers";

interface Props {
  layer: InitialsLayer;
  size: number;
}

export default function InitialsLayerRenderer({ layer, size }: Props) {
  const padH = size * 0.12;
  const padV = size * 0.18;
  const boxW = size;
  const boxH = size * 0.7;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Optional background rectangle */}
      {layer.showBackground && (
        <rect
          x={padH}
          y={padV}
          width={boxW - padH * 2}
          height={boxH}
          fill={layer.backgroundColor}
          rx={6}
        />
      )}

      {/* Decorative lines above & below text */}
      <line
        x1={padH}
        y1={size * 0.28}
        x2={size - padH}
        y2={size * 0.28}
        stroke={layer.color}
        strokeWidth={1}
        opacity={0.4}
      />
      <line
        x1={padH}
        y1={size * 0.72}
        x2={size - padH}
        y2={size * 0.72}
        stroke={layer.color}
        strokeWidth={1}
        opacity={0.4}
      />

      {/* Main initials text */}
      <text
        x={size / 2}
        y={size / 2 - (layer.label ? size * 0.06 : 0)}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={layer.fontSize * (size / 300)}
        fill={layer.color}
        fontFamily={layer.fontFamily}
        fontWeight={layer.fontWeight}
        letterSpacing={layer.letterSpacing}
        stroke={layer.strokeWidth > 0 ? layer.strokeColor : "none"}
        strokeWidth={layer.strokeWidth}
        paintOrder="stroke"
      >
        {layer.text}
      </text>

      {/* Optional sub-label */}
      {layer.label && (
        <text
          x={size / 2}
          y={size / 2 + size * 0.18}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={size * 0.075}
          fill={layer.color}
          fontFamily={layer.fontFamily}
          letterSpacing={3}
          opacity={0.75}
        >
          {layer.label.toUpperCase()}
        </text>
      )}

      {/* Corner ornaments */}
      {[
        [padH, padV],
        [size - padH, padV],
        [padH, size - padV],
        [size - padH, size - padV],
      ].map(([cx, cy], idx) => {
        const dx = idx % 2 === 0 ? 1 : -1;
        const dy = idx < 2 ? 1 : -1;
        return (
          <g key={idx}>
            <line x1={cx} y1={cy} x2={cx + dx * 16} y2={cy} stroke={layer.color} strokeWidth={1.5} opacity={0.5} />
            <line x1={cx} y1={cy} x2={cx} y2={cy + dy * 16} stroke={layer.color} strokeWidth={1.5} opacity={0.5} />
          </g>
        );
      })}
    </svg>
  );
}

"use client";

import { useRef, useCallback } from "react";
import type { AnyLayer, CityMapLayer, LandmarksLayer } from "@/types/layers";
import ZodiacLayerRenderer from "./layers/ZodiacLayer";
import StarMapLayerRenderer from "./layers/StarMapLayer";
import InitialsLayerRenderer from "./layers/InitialsLayer";
import CityMapLayerRenderer from "./layers/CityMapLayer";
import LandmarksLayerRenderer from "./layers/LandmarksLayer";

interface Props {
  layers: AnyLayer[];
  activeLayerId: string | null;
  posterWidth: number;
  posterHeight: number;
  posterBackground: string;
  title: string;
  subtitle: string;
  showTitle: boolean;
  onLayerSelect: (id: string) => void;
  onLayerMove: (id: string, x: number, y: number) => void;
  exportRef?: React.RefObject<HTMLDivElement | null>;
}

const LAYER_BASE_SIZES: Record<string, number> = {
  zodiac: 260,
  starmap: 340,
  initials: 280,
  landmarks: 0,
  citymap: 0,
};

function LayerWrapper({
  layer,
  posterWidth,
  posterHeight,
  isActive,
  onSelect,
  onMove,
  children,
}: {
  layer: AnyLayer;
  posterWidth: number;
  posterHeight: number;
  isActive: boolean;
  onSelect: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}) {
  const dragStart = useRef<{ mx: number; my: number; lx: number; ly: number } | null>(null);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (layer.locked) return;
      e.stopPropagation();
      onSelect();
      dragStart.current = {
        mx: e.clientX,
        my: e.clientY,
        lx: layer.x,
        ly: layer.y,
      };

      const handleMouseMove = (me: MouseEvent) => {
        if (!dragStart.current) return;
        const dx = ((me.clientX - dragStart.current.mx) / posterWidth) * 100;
        const dy = ((me.clientY - dragStart.current.my) / posterHeight) * 100;
        const newX = Math.max(0, Math.min(100, dragStart.current.lx + dx));
        const newY = Math.max(0, Math.min(100, dragStart.current.ly + dy));
        onMove(newX, newY);
      };

      const handleMouseUp = () => {
        dragStart.current = null;
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [layer.locked, layer.x, layer.y, onSelect, onMove, posterWidth, posterHeight],
  );

  const cx = (layer.x / 100) * posterWidth;
  const cy = (layer.y / 100) * posterHeight;

  return (
    <div
      style={{
        position: "absolute",
        left: cx,
        top: cy,
        transform: `translate(-50%, -50%) rotate(${layer.rotation}deg) scale(${layer.scale})`,
        opacity: layer.opacity,
        cursor: layer.locked ? "default" : "grab",
        pointerEvents: layer.visible ? "auto" : "none",
        display: layer.visible ? "block" : "none",
        outline: isActive ? "2px dashed rgba(139,92,246,0.8)" : "none",
        outlineOffset: 4,
        borderRadius: 4,
      }}
      onMouseDown={handleMouseDown}
    >
      {children}
    </div>
  );
}

export default function PosterCanvas({
  layers,
  activeLayerId,
  posterWidth,
  posterHeight,
  posterBackground,
  title,
  subtitle,
  showTitle,
  onLayerSelect,
  onLayerMove,
  exportRef,
}: Props) {
  // Find city map for landmark reference
  const cityMapLayer = layers.find((l) => l.type === "citymap") as CityMapLayer | undefined;
  const mapConfig = cityMapLayer
    ? {
        latitude: cityMapLayer.latitude,
        longitude: cityMapLayer.longitude,
        zoom: cityMapLayer.zoom,
        mapTheme: cityMapLayer.mapTheme,
      }
    : { latitude: 52.3759, longitude: 9.732, zoom: 12, mapTheme: "midnight" as const };

  return (
    <div
      ref={exportRef as React.RefObject<HTMLDivElement>}
      style={{
        width: posterWidth,
        height: posterHeight,
        background: posterBackground,
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 8px 48px rgba(0,0,0,0.7)",
        borderRadius: 4,
        userSelect: "none",
      }}
      onClick={() => onLayerSelect("")}
    >
      {/* Render each layer in order (bottom to top) */}
      {layers.map((layer) => {
        if (!layer.visible) return null;

        // Full-size layers (citymap, landmarks)
        if (layer.type === "citymap") {
          const cl = layer as CityMapLayer;
          return (
            <div
              key={layer.id}
              style={{
                position: "absolute",
                inset: 0,
                opacity: layer.opacity,
                outline: layer.id === activeLayerId ? "2px dashed rgba(139,92,246,0.8)" : "none",
                outlineOffset: -2,
              }}
              onClick={(e) => { e.stopPropagation(); onLayerSelect(layer.id); }}
            >
              <CityMapLayerRenderer layer={cl} width={posterWidth} height={posterHeight} />
            </div>
          );
        }

        if (layer.type === "landmarks") {
          const ll = layer as LandmarksLayer;
          return (
            <div
              key={layer.id}
              style={{
                position: "absolute",
                inset: 0,
                opacity: layer.opacity,
                pointerEvents: "none",
                outline: layer.id === activeLayerId ? "2px dashed rgba(139,92,246,0.8)" : "none",
                outlineOffset: -2,
              }}
            >
              <LandmarksLayerRenderer
                layer={ll}
                mapConfig={mapConfig}
                width={posterWidth}
                height={posterHeight}
              />
            </div>
          );
        }

        // Positioned/rotatable layers
        const baseSize = LAYER_BASE_SIZES[layer.type] || 200;

        return (
          <LayerWrapper
            key={layer.id}
            layer={layer}
            posterWidth={posterWidth}
            posterHeight={posterHeight}
            isActive={layer.id === activeLayerId}
            onSelect={() => onLayerSelect(layer.id)}
            onMove={(x, y) => onLayerMove(layer.id, x, y)}
          >
            {layer.type === "zodiac" && (
              <ZodiacLayerRenderer layer={layer as import("@/types/layers").ZodiacLayer} size={baseSize} />
            )}
            {layer.type === "starmap" && (
              <StarMapLayerRenderer layer={layer as import("@/types/layers").StarMapLayer} size={baseSize} />
            )}
            {layer.type === "initials" && (
              <InitialsLayerRenderer layer={layer as import("@/types/layers").InitialsLayer} size={baseSize} />
            )}
          </LayerWrapper>
        );
      })}

      {/* Poster title overlay */}
      {showTitle && (title || subtitle) && (
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 0,
            right: 0,
            textAlign: "center",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          {title && (
            <div
              style={{
                color: "#ffffff",
                fontSize: Math.max(18, posterWidth * 0.04),
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                letterSpacing: 6,
                textTransform: "uppercase",
                textShadow: "0 2px 12px rgba(0,0,0,0.8)",
              }}
            >
              {title}
            </div>
          )}
          {subtitle && (
            <div
              style={{
                color: "rgba(255,255,255,0.65)",
                fontSize: Math.max(11, posterWidth * 0.02),
                fontFamily: "Georgia, serif",
                letterSpacing: 4,
                marginTop: 6,
                textShadow: "0 1px 6px rgba(0,0,0,0.7)",
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

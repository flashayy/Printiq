"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { LandmarksLayer, CityMapLayer } from "@/types/layers";
import { MAP_THEMES } from "@/lib/constants";

interface Props {
  layer: LandmarksLayer;
  mapConfig: {
    latitude: number;
    longitude: number;
    zoom: number;
    mapTheme: CityMapLayer["mapTheme"];
  };
  width: number;
  height: number;
}

export default function LandmarksLayerRenderer({ layer, mapConfig, width, height }: Props) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const [mapReady, setMapReady] = useState(false);

  const theme = MAP_THEMES[mapConfig.mapTheme];

  const mapStyle = {
    version: 8 as const,
    sources: {
      "osm-tiles": {
        type: "raster" as const,
        tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        attribution: "© OpenStreetMap contributors",
        maxzoom: 19,
      },
    },
    layers: [
      {
        id: "osm-tiles",
        type: "raster" as const,
        source: "osm-tiles",
        paint: {
          "raster-opacity": 1,
          "raster-saturation": -0.6,
          "raster-brightness-min": 0.1,
          "raster-brightness-max": 0.7,
        },
      },
    ],
  };

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: mapStyle,
      center: [mapConfig.longitude, mapConfig.latitude],
      zoom: mapConfig.zoom,
      interactive: false,
      attributionControl: false,
    });

    map.on("load", () => {
      mapInstance.current = map;
      setMapReady(true);
    });

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapInstance.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update map center/zoom when mapConfig changes
  useEffect(() => {
    if (!mapInstance.current || !mapReady) return;
    mapInstance.current.setCenter([mapConfig.longitude, mapConfig.latitude]);
    mapInstance.current.setZoom(mapConfig.zoom);
  }, [mapConfig.latitude, mapConfig.longitude, mapConfig.zoom, mapReady]);

  // Sync markers
  useEffect(() => {
    if (!mapInstance.current || !mapReady) return;

    // Remove old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    if (!layer.visible) return;

    layer.landmarks.forEach((landmark) => {
      const el = document.createElement("div");
      el.style.cssText = `
        display: flex; flex-direction: column; align-items: center;
        cursor: default; pointer-events: none;
      `;

      const icon = document.createElement("div");
      icon.style.cssText = `
        font-size: ${layer.iconSize}px;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.8));
        line-height: 1;
      `;
      icon.textContent = landmark.icon;

      el.appendChild(icon);

      if (layer.showLabels) {
        const label = document.createElement("div");
        label.style.cssText = `
          color: ${layer.labelColor};
          font-size: ${Math.max(10, layer.iconSize * 0.4)}px;
          font-family: sans-serif;
          font-weight: bold;
          text-shadow: 0 1px 3px rgba(0,0,0,0.9), 0 0 6px rgba(0,0,0,0.7);
          margin-top: 2px;
          white-space: nowrap;
          max-width: 120px;
          overflow: hidden;
          text-overflow: ellipsis;
          text-align: center;
        `;
        label.textContent = landmark.name;
        el.appendChild(label);
      }

      const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
        .setLngLat([landmark.lon, landmark.lat])
        .addTo(mapInstance.current!);

      markersRef.current.push(marker);
    });
  }, [layer, mapReady]);

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        borderRadius: 4,
        overflow: "hidden",
        background: theme.background,
      }}
    >
      <div ref={mapContainer} style={{ width: "100%", height: "100%" }} />

      {/* Color overlay tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, ${theme.background}22, transparent, ${theme.water}11)`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

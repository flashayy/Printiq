"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl, { type StyleSpecification, type LayerSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { CityMapLayer } from "@/types/layers";
import { MAP_THEMES } from "@/lib/constants";

interface Props {
  layer: CityMapLayer;
  width: number;
  height: number;
}

function buildMapStyle(layer: CityMapLayer): StyleSpecification {
  const theme = MAP_THEMES[layer.mapTheme];

  const layers: LayerSpecification[] = [
    {
      id: "background",
      type: "background",
      paint: { "background-color": theme.background },
    },
  ];

  if (layer.showWater) {
    layers.push({
      id: "water",
      type: "fill",
      source: "openmaptiles",
      "source-layer": "water",
      paint: { "fill-color": theme.water },
    });
  }

  if (layer.showParks) {
    layers.push({
      id: "park",
      type: "fill",
      source: "openmaptiles",
      "source-layer": "park",
      paint: { "fill-color": theme.parks, "fill-opacity": 0.8 },
    });
  }

  if (layer.showBuildings) {
    layers.push({
      id: "building",
      type: "fill",
      source: "openmaptiles",
      "source-layer": "building",
      paint: { "fill-color": theme.buildings },
    });
  }

  if (layer.showRoads) {
    layers.push({
      id: "road-case",
      type: "line",
      source: "openmaptiles",
      "source-layer": "transportation",
      filter: ["in", ["get", "class"], ["literal", ["motorway", "primary", "secondary"]]],
      paint: { "line-color": theme.background, "line-width": 3 },
    });
    layers.push({
      id: "road",
      type: "line",
      source: "openmaptiles",
      "source-layer": "transportation",
      paint: {
        "line-color": theme.roads,
        "line-width": ["interpolate", ["linear"], ["zoom"], 10, 0.5, 15, 2, 18, 6] as LayerSpecification extends { type: "line" } ? never : never,
      },
    });
  }

  return {
    version: 8 as const,
    glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
    sources: {
      openmaptiles: {
        type: "vector",
        url: "https://tiles.openfreemap.org/planet",
      },
    },
    layers,
  };
}

export default function CityMapLayerRenderer({ layer, width, height }: Props) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<maplibregl.Map | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

    const style = buildMapStyle(layer);

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style,
      center: [layer.longitude, layer.latitude],
      zoom: layer.zoom,
      interactive: false,
      attributionControl: false,
    });

    map.on("load", () => {
      mapInstance.current = map;
      setIsLoaded(true);
    });

    return () => {
      map.remove();
      mapInstance.current = null;
      setIsLoaded(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update center/zoom without reinitializing
  useEffect(() => {
    if (!mapInstance.current || !isLoaded) return;
    mapInstance.current.setCenter([layer.longitude, layer.latitude]);
    mapInstance.current.setZoom(layer.zoom);
  }, [layer.latitude, layer.longitude, layer.zoom, isLoaded]);

  // Update style when theme/visibility changes
  useEffect(() => {
    if (!mapInstance.current || !isLoaded) return;
    mapInstance.current.setStyle(buildMapStyle(layer));
  }, [layer.mapTheme, layer.showBuildings, layer.showWater, layer.showParks, layer.showRoads, isLoaded, layer]);

  const theme = MAP_THEMES[layer.mapTheme];

  return (
    <div style={{ width, height, position: "relative", overflow: "hidden", borderRadius: 4 }}>
      <div ref={mapContainer} style={{ width: "100%", height: "100%" }} />

      {/* Poster text overlay */}
      {layer.showLabels && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "20px 24px",
            background: `linear-gradient(transparent, ${theme.background}cc)`,
            pointerEvents: "none",
            textAlign: "center",
          }}
        >
          <div
            style={{
              color: theme.text,
              fontSize: Math.max(18, Math.min(32, width * 0.045)),
              fontFamily: "Georgia, serif",
              fontWeight: "bold",
              letterSpacing: 4,
              textTransform: "uppercase",
              textShadow: `0 2px 8px ${theme.background}`,
            }}
          >
            {layer.cityLabel}
          </div>
          {layer.countryLabel && (
            <div
              style={{
                color: theme.text,
                fontSize: Math.max(11, Math.min(16, width * 0.022)),
                fontFamily: "Georgia, serif",
                letterSpacing: 6,
                opacity: 0.7,
                marginTop: 4,
              }}
            >
              {layer.countryLabel.toUpperCase()}
            </div>
          )}
        </div>
      )}

      {/* Attribution */}
      <div
        style={{
          position: "absolute",
          bottom: 4,
          right: 8,
          fontSize: 8,
          color: theme.text,
          opacity: 0.35,
          fontFamily: "sans-serif",
          pointerEvents: "none",
        }}
      >
        © OpenStreetMap contributors
      </div>
    </div>
  );
}

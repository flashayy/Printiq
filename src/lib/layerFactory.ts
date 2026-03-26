import type {
  AnyLayer,
  ZodiacLayer,
  StarMapLayer,
  InitialsLayer,
  LandmarksLayer,
  CityMapLayer,
  LayerType,
} from "@/types/layers";

function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function createZodiacLayer(): ZodiacLayer {
  return {
    id: uid(),
    type: "zodiac",
    visible: true,
    rotation: 0,
    x: 50,
    y: 50,
    scale: 1,
    opacity: 1,
    color: "#c8a44a",
    locked: false,
    sign: "aries",
    showLabel: true,
    strokeWidth: 2,
  };
}

export function createStarMapLayer(): StarMapLayer {
  return {
    id: uid(),
    type: "starmap",
    visible: true,
    rotation: 0,
    x: 50,
    y: 50,
    scale: 1,
    opacity: 0.9,
    color: "#ffffff",
    locked: false,
    starCount: 200,
    showConstellations: true,
    constellationColor: "#7ab8e8",
    starColor: "#ffffff",
    backgroundColor: "#0a0a1a",
    showBackground: true,
    date: new Date().toISOString().split("T")[0],
  };
}

export function createInitialsLayer(): InitialsLayer {
  return {
    id: uid(),
    type: "initials",
    visible: true,
    rotation: 0,
    x: 50,
    y: 50,
    scale: 1,
    opacity: 1,
    color: "#ffffff",
    locked: false,
    text: "AB",
    fontSize: 96,
    fontFamily: "Georgia, serif",
    fontWeight: "bold",
    letterSpacing: 8,
    strokeColor: "#888888",
    strokeWidth: 0,
    showBackground: false,
    backgroundColor: "rgba(0,0,0,0.4)",
    label: "",
  };
}

export function createLandmarksLayer(): LandmarksLayer {
  return {
    id: uid(),
    type: "landmarks",
    visible: true,
    rotation: 0,
    x: 50,
    y: 50,
    scale: 1,
    opacity: 1,
    color: "#ff6b35",
    locked: false,
    landmarks: [],
    iconSize: 32,
    showLabels: true,
    labelColor: "#ffffff",
  };
}

export function createCityMapLayer(): CityMapLayer {
  return {
    id: uid(),
    type: "citymap",
    visible: true,
    rotation: 0,
    x: 50,
    y: 50,
    scale: 1,
    opacity: 1,
    color: "#c9d1e0",
    locked: false,
    latitude: 52.3759,
    longitude: 9.7320,
    zoom: 12,
    mapTheme: "midnight",
    showBuildings: false,
    showWater: true,
    showParks: true,
    showRoads: true,
    cityLabel: "Hanover",
    countryLabel: "Germany",
    showLabels: true,
  };
}

export function createLayer(type: LayerType): AnyLayer {
  switch (type) {
    case "zodiac": return createZodiacLayer();
    case "starmap": return createStarMapLayer();
    case "initials": return createInitialsLayer();
    case "landmarks": return createLandmarksLayer();
    case "citymap": return createCityMapLayer();
  }
}

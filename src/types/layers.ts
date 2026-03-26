// ─── Core Layer Types ───────────────────────────────────────────────────────

export type LayerType = "zodiac" | "starmap" | "initials" | "landmarks" | "citymap";

export interface BaseLayer {
  id: string;
  type: LayerType;
  visible: boolean;
  rotation: number;      // degrees
  x: number;             // percent of poster width
  y: number;             // percent of poster height
  scale: number;         // 1 = default size
  opacity: number;       // 0–1
  color: string;         // primary fill / stroke color
  locked: boolean;
}

// ─── Zodiac Layer ────────────────────────────────────────────────────────────

export type ZodiacSign =
  | "aries" | "taurus" | "gemini" | "cancer" | "leo" | "virgo"
  | "libra" | "scorpio" | "sagittarius" | "capricorn" | "aquarius" | "pisces";

export interface ZodiacLayer extends BaseLayer {
  type: "zodiac";
  sign: ZodiacSign;
  showLabel: boolean;
  strokeWidth: number;
}

// ─── Star Map Layer ───────────────────────────────────────────────────────────

export interface StarMapLayer extends BaseLayer {
  type: "starmap";
  starCount: number;
  showConstellations: boolean;
  constellationColor: string;
  starColor: string;
  backgroundColor: string;
  showBackground: boolean;
  date: string;          // ISO date string used for seeding deterministic star positions
}

// ─── Name Initials Layer ──────────────────────────────────────────────────────

export interface InitialsLayer extends BaseLayer {
  type: "initials";
  text: string;
  fontSize: number;
  fontFamily: string;
  fontWeight: "normal" | "bold" | "lighter";
  letterSpacing: number;
  strokeColor: string;
  strokeWidth: number;
  showBackground: boolean;
  backgroundColor: string;
  label: string;
}

// ─── Landmarks Layer ──────────────────────────────────────────────────────────

export interface Landmark {
  id: string;
  name: string;
  lat: number;
  lon: number;
  icon: string;         // emoji or icon name
  description: string;
}

export interface LandmarksLayer extends BaseLayer {
  type: "landmarks";
  landmarks: Landmark[];
  iconSize: number;
  showLabels: boolean;
  labelColor: string;
}

// ─── City Map Layer ───────────────────────────────────────────────────────────

export interface CityMapLayer extends BaseLayer {
  type: "citymap";
  latitude: number;
  longitude: number;
  zoom: number;
  mapTheme: MapThemeName;
  showBuildings: boolean;
  showWater: boolean;
  showParks: boolean;
  showRoads: boolean;
  cityLabel: string;
  countryLabel: string;
  showLabels: boolean;
}

export type AnyLayer =
  | ZodiacLayer
  | StarMapLayer
  | InitialsLayer
  | LandmarksLayer
  | CityMapLayer;

// ─── Map Themes ───────────────────────────────────────────────────────────────

export type MapThemeName =
  | "midnight"
  | "aurora"
  | "desert"
  | "forest"
  | "ocean"
  | "monochrome"
  | "vintage"
  | "neon";

export interface MapTheme {
  name: MapThemeName;
  label: string;
  background: string;
  water: string;
  parks: string;
  roads: string;
  buildings: string;
  text: string;
}

// ─── Poster State ─────────────────────────────────────────────────────────────

export interface PosterState {
  layers: AnyLayer[];
  activeLayerId: string | null;
  posterWidth: number;   // px
  posterHeight: number;  // px
  posterBackground: string;
  title: string;
  subtitle: string;
  showTitle: boolean;
}

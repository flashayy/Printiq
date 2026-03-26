import type { MapTheme, MapThemeName, ZodiacSign } from "@/types/layers";

// ─── Map Themes ───────────────────────────────────────────────────────────────

export const MAP_THEMES: Record<MapThemeName, MapTheme> = {
  midnight: {
    name: "midnight",
    label: "Midnight",
    background: "#0d1117",
    water: "#1a2744",
    parks: "#1a2a1a",
    roads: "#2a3244",
    buildings: "#1e2433",
    text: "#c9d1e0",
  },
  aurora: {
    name: "aurora",
    label: "Aurora",
    background: "#0a1628",
    water: "#0d3d5c",
    parks: "#0d3d2a",
    roads: "#1e3a5c",
    buildings: "#132040",
    text: "#7affdb",
  },
  desert: {
    name: "desert",
    label: "Desert",
    background: "#c8a97e",
    water: "#8cb8d0",
    parks: "#7aad6a",
    roads: "#e8c89c",
    buildings: "#b89878",
    text: "#3a2a1a",
  },
  forest: {
    name: "forest",
    label: "Forest",
    background: "#1a2e1a",
    water: "#1a3a4a",
    parks: "#2a4a2a",
    roads: "#2e3e2e",
    buildings: "#253525",
    text: "#a8d8a8",
  },
  ocean: {
    name: "ocean",
    label: "Ocean",
    background: "#0a1e3a",
    water: "#0d3a6a",
    parks: "#0d3a2e",
    roads: "#1a2e4a",
    buildings: "#132040",
    text: "#a0d0f0",
  },
  monochrome: {
    name: "monochrome",
    label: "Monochrome",
    background: "#1a1a1a",
    water: "#2a2a2a",
    parks: "#2e2e2e",
    roads: "#3a3a3a",
    buildings: "#252525",
    text: "#e0e0e0",
  },
  vintage: {
    name: "vintage",
    label: "Vintage",
    background: "#f5e6c8",
    water: "#c8d8e8",
    parks: "#c8d8b8",
    roads: "#e8d8b8",
    buildings: "#d8c8a8",
    text: "#3a2a0a",
  },
  neon: {
    name: "neon",
    label: "Neon",
    background: "#080810",
    water: "#0a0a2a",
    parks: "#001a10",
    roads: "#0a0a1a",
    buildings: "#0d0d1a",
    text: "#ff00ff",
  },
};

// ─── Zodiac Signs ─────────────────────────────────────────────────────────────

export const ZODIAC_SIGNS: Record<ZodiacSign, { label: string; symbol: string; dates: string; element: string }> = {
  aries:       { label: "Aries",       symbol: "♈", dates: "Mar 21 – Apr 19", element: "Fire" },
  taurus:      { label: "Taurus",      symbol: "♉", dates: "Apr 20 – May 20", element: "Earth" },
  gemini:      { label: "Gemini",      symbol: "♊", dates: "May 21 – Jun 20", element: "Air" },
  cancer:      { label: "Cancer",      symbol: "♋", dates: "Jun 21 – Jul 22", element: "Water" },
  leo:         { label: "Leo",         symbol: "♌", dates: "Jul 23 – Aug 22", element: "Fire" },
  virgo:       { label: "Virgo",       symbol: "♍", dates: "Aug 23 – Sep 22", element: "Earth" },
  libra:       { label: "Libra",       symbol: "♎", dates: "Sep 23 – Oct 22", element: "Air" },
  scorpio:     { label: "Scorpio",     symbol: "♏", dates: "Oct 23 – Nov 21", element: "Water" },
  sagittarius: { label: "Sagittarius", symbol: "♐", dates: "Nov 22 – Dec 21", element: "Fire" },
  capricorn:   { label: "Capricorn",   symbol: "♑", dates: "Dec 22 – Jan 19", element: "Earth" },
  aquarius:    { label: "Aquarius",    symbol: "♒", dates: "Jan 20 – Feb 18", element: "Air" },
  pisces:      { label: "Pisces",      symbol: "♓", dates: "Feb 19 – Mar 20", element: "Water" },
};

// ─── Constellation Star Data ──────────────────────────────────────────────────

// Normalized x,y pairs for key constellations (0–1 range)
export const CONSTELLATION_DATA: Record<ZodiacSign, { stars: [number, number][]; lines: [number, number][] }> = {
  aries: {
    stars: [[0.5,0.3],[0.55,0.4],[0.45,0.5],[0.6,0.55],[0.4,0.6]],
    lines: [[0,1],[1,2],[2,3],[2,4]],
  },
  taurus: {
    stars: [[0.5,0.25],[0.4,0.35],[0.6,0.35],[0.35,0.5],[0.65,0.5],[0.5,0.65],[0.45,0.72],[0.55,0.72]],
    lines: [[0,1],[0,2],[1,3],[2,4],[3,5],[4,5],[5,6],[5,7]],
  },
  gemini: {
    stars: [[0.35,0.2],[0.65,0.2],[0.35,0.4],[0.65,0.4],[0.35,0.6],[0.65,0.6],[0.35,0.8],[0.65,0.8]],
    lines: [[0,2],[2,4],[4,6],[1,3],[3,5],[5,7],[0,1],[4,5]],
  },
  cancer: {
    stars: [[0.5,0.2],[0.35,0.4],[0.65,0.4],[0.3,0.65],[0.7,0.65]],
    lines: [[0,1],[0,2],[1,3],[2,4],[3,4]],
  },
  leo: {
    stars: [[0.5,0.15],[0.35,0.3],[0.65,0.3],[0.25,0.5],[0.5,0.5],[0.75,0.5],[0.35,0.7],[0.65,0.7]],
    lines: [[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[3,6],[5,7],[6,7]],
  },
  virgo: {
    stars: [[0.5,0.1],[0.35,0.25],[0.65,0.25],[0.3,0.45],[0.7,0.45],[0.35,0.65],[0.65,0.65],[0.5,0.85]],
    lines: [[0,1],[0,2],[1,3],[2,4],[3,5],[4,6],[5,7],[6,7]],
  },
  libra: {
    stars: [[0.5,0.2],[0.3,0.4],[0.7,0.4],[0.3,0.65],[0.7,0.65],[0.5,0.8]],
    lines: [[0,1],[0,2],[1,2],[1,3],[2,4],[3,5],[4,5]],
  },
  scorpio: {
    stars: [[0.5,0.1],[0.4,0.25],[0.6,0.25],[0.35,0.45],[0.65,0.45],[0.3,0.6],[0.7,0.6],[0.4,0.75],[0.6,0.75],[0.5,0.9]],
    lines: [[0,1],[0,2],[1,3],[2,4],[3,5],[4,6],[5,7],[6,8],[7,9],[8,9]],
  },
  sagittarius: {
    stars: [[0.5,0.15],[0.35,0.3],[0.65,0.3],[0.25,0.5],[0.5,0.5],[0.75,0.5],[0.4,0.7],[0.6,0.7]],
    lines: [[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[4,6],[4,7]],
  },
  capricorn: {
    stars: [[0.5,0.2],[0.3,0.35],[0.7,0.35],[0.3,0.55],[0.7,0.55],[0.4,0.75],[0.6,0.75]],
    lines: [[0,1],[0,2],[1,3],[2,4],[3,5],[4,6],[5,6]],
  },
  aquarius: {
    stars: [[0.5,0.2],[0.3,0.35],[0.7,0.35],[0.2,0.55],[0.5,0.55],[0.8,0.55],[0.3,0.75],[0.7,0.75]],
    lines: [[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[3,6],[5,7],[6,7]],
  },
  pisces: {
    stars: [[0.3,0.2],[0.7,0.2],[0.25,0.4],[0.75,0.4],[0.25,0.6],[0.75,0.6],[0.3,0.8],[0.7,0.8],[0.5,0.5]],
    lines: [[0,2],[2,4],[4,6],[1,3],[3,5],[5,7],[0,1],[6,7],[6,8],[7,8]],
  },
};

// ─── Default Layer Sizes ──────────────────────────────────────────────────────

export const DEFAULT_LAYER_SIZE = {
  zodiac: 200,
  starmap: 300,
  initials: 180,
  landmarks: 40,
};

// ─── Poster Presets ───────────────────────────────────────────────────────────

export const POSTER_PRESETS = [
  { label: "Portrait A3", width: 600, height: 850 },
  { label: "Portrait A4", width: 500, height: 707 },
  { label: "Square", width: 700, height: 700 },
  { label: "Landscape", width: 850, height: 600 },
];

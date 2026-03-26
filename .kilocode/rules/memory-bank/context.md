# Active Context: TerraInk Custom Map Poster Studio

## Current State

**App Status**: ✅ Fully implemented and building

A custom map poster studio inspired by TerraInk (https://github.com/yousifamanuel/terraink), built on Next.js 16 + TypeScript + Tailwind CSS 4 + MapLibre GL + html-to-image.

## Recently Completed

- [x] Base Next.js 16 setup with App Router
- [x] TypeScript configuration with strict mode
- [x] Tailwind CSS 4 integration
- [x] ESLint configuration
- [x] Memory bank documentation
- [x] Recipe system for common features
- [x] Installed maplibre-gl@5 and html-to-image@1.11 packages
- [x] Created full layer type system in `src/types/layers.ts`
- [x] Created constants (map themes, zodiac data, constellations) in `src/lib/constants.ts`
- [x] Created layer factory in `src/lib/layerFactory.ts`
- [x] Implemented ZodiacLayer SVG renderer (`src/components/layers/ZodiacLayer.tsx`)
- [x] Implemented StarMapLayer SVG renderer (`src/components/layers/StarMapLayer.tsx`)
- [x] Implemented InitialsLayer SVG renderer (`src/components/layers/InitialsLayer.tsx`)
- [x] Implemented LandmarksLayer with MapLibre + Nominatim (`src/components/layers/LandmarksLayer.tsx`)
- [x] Implemented CityMapLayer with MapLibre + OpenFreeMap tiles (`src/components/layers/CityMapLayer.tsx`)
- [x] Created interactive LayerControls panel (`src/components/ui/LayerControls.tsx`)
- [x] Created LayerPanel sidebar with layer stack, reordering, visibility (`src/components/ui/LayerPanel.tsx`)
- [x] Created PosterCanvas with drag-to-position, rotate, scale, opacity (`src/components/PosterCanvas.tsx`)
- [x] Created geocoding utility using Nominatim (`src/lib/geocode.ts`)
- [x] Created PNG/JPG export utility using html-to-image (`src/lib/export.ts`)
- [x] Built PosterApp main orchestrator with full state management (`src/components/PosterApp.tsx`)
- [x] Updated page.tsx and layout.tsx
- [x] All typecheck/lint/build passing ✅

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Renders PosterApp | ✅ Ready |
| `src/app/layout.tsx` | Root layout with metadata | ✅ Ready |
| `src/types/layers.ts` | All layer TypeScript types | ✅ Ready |
| `src/lib/constants.ts` | Map themes, zodiac data, presets | ✅ Ready |
| `src/lib/layerFactory.ts` | Creates default layer instances | ✅ Ready |
| `src/lib/geocode.ts` | Nominatim geocoding | ✅ Ready |
| `src/lib/export.ts` | PNG/JPG export via html-to-image | ✅ Ready |
| `src/components/PosterApp.tsx` | Main app with state management | ✅ Ready |
| `src/components/PosterCanvas.tsx` | Poster visual output + drag interaction | ✅ Ready |
| `src/components/layers/ZodiacLayer.tsx` | SVG zodiac sign renderer | ✅ Ready |
| `src/components/layers/StarMapLayer.tsx` | SVG star map renderer | ✅ Ready |
| `src/components/layers/InitialsLayer.tsx` | SVG initials renderer | ✅ Ready |
| `src/components/layers/LandmarksLayer.tsx` | MapLibre landmarks overlay | ✅ Ready |
| `src/components/layers/CityMapLayer.tsx` | MapLibre city map layer | ✅ Ready |
| `src/components/ui/LayerControls.tsx` | Per-layer control panels | ✅ Ready |
| `src/components/ui/LayerPanel.tsx` | Sidebar layer stack manager | ✅ Ready |

## Current Focus

The TerraInk Custom Poster Studio is fully implemented. Users can:
1. Add city map layers (OpenStreetMap/MapLibre with 8 themes)
2. Add zodiac sign overlays (all 12 signs with constellations)
3. Add star map overlays (deterministic from date, constellations)
4. Add name initials (font/size/color/stroke controls)
5. Add landmark pins (geocoded via Nominatim, shown on map)
6. Drag, rotate, scale, adjust opacity for each layer
7. Search and geocode locations
8. Export final poster as PNG or JPG

## Quick Start Guide

### To add a new page:

Create a file at `src/app/[route]/page.tsx`:
```tsx
export default function NewPage() {
  return <div>New page content</div>;
}
```

### To add components:

Create `src/components/` directory and add components:
```tsx
// src/components/ui/Button.tsx
export function Button({ children }: { children: React.ReactNode }) {
  return <button className="px-4 py-2 bg-blue-600 text-white rounded">{children}</button>;
}
```

### To add a database:

Follow `.kilocode/recipes/add-database.md`

### To add API routes:

Create `src/app/api/[route]/route.ts`:
```tsx
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello" });
}
```

## Available Recipes

| Recipe | File | Use Case |
|--------|------|----------|
| Add Database | `.kilocode/recipes/add-database.md` | Data persistence with Drizzle + SQLite |

## Pending Improvements

- [ ] Add more recipes (auth, email, etc.)
- [ ] Add example components
- [ ] Add testing setup recipe

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2026-03-26 | Built full TerraInk Custom Poster Studio with 5 layer types, interactive controls, MapLibre integration, geocoding, and PNG/JPG export |

"use client";

import { useCallback, useRef, useState } from "react";
import type { AnyLayer, LayerType, PosterState, CityMapLayer } from "@/types/layers";
import { createLayer } from "@/lib/layerFactory";
import { exportPoster } from "@/lib/export";
import { geocodeCity } from "@/lib/geocode";
import { POSTER_PRESETS } from "@/lib/constants";
import LayerPanel from "./ui/LayerPanel";
import PosterCanvas from "./PosterCanvas";

const INITIAL_STATE: PosterState = {
  layers: [],
  activeLayerId: null,
  posterWidth: 600,
  posterHeight: 850,
  posterBackground: "#0d1117",
  title: "",
  subtitle: "",
  showTitle: false,
};

function uid() {
  return Math.random().toString(36).slice(2, 8);
}
void uid; // suppress unused

export default function PosterApp() {
  const [state, setState] = useState<PosterState>(INITIAL_STATE);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");
  const [geocodeQuery, setGeocodeQuery] = useState("");
  const [geocodeResults, setGeocodeResults] = useState<Awaited<ReturnType<typeof geocodeCity>>>([]);
  const [geocodeLoading, setGeocodeLoading] = useState(false);
  const [rightTab, setRightTab] = useState<"layers" | "poster">("layers");

  const exportRef = useRef<HTMLDivElement>(null);

  // ── Layer operations ──────────────────────────────────────────────────────

  const addLayer = useCallback((type: LayerType) => {
    const layer = createLayer(type);
    setState((prev) => ({
      ...prev,
      layers: [...prev.layers, layer],
      activeLayerId: layer.id,
    }));
  }, []);

  const updateLayer = useCallback((id: string, changes: Partial<AnyLayer>) => {
    setState((prev) => ({
      ...prev,
      layers: prev.layers.map((l) =>
        l.id === id ? { ...l, ...changes } as AnyLayer : l,
      ),
    }));
  }, []);

  const deleteLayer = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      layers: prev.layers.filter((l) => l.id !== id),
      activeLayerId: prev.activeLayerId === id ? null : prev.activeLayerId,
    }));
  }, []);

  const toggleVisibility = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      layers: prev.layers.map((l) =>
        l.id === id ? { ...l, visible: !l.visible } : l,
      ),
    }));
  }, []);

  const reorderLayers = useCallback((fromIdx: number, toIdx: number) => {
    setState((prev) => {
      const layers = [...prev.layers];
      const [moved] = layers.splice(fromIdx, 1);
      layers.splice(toIdx, 0, moved);
      return { ...prev, layers };
    });
  }, []);

  const selectLayer = useCallback((id: string) => {
    setState((prev) => ({ ...prev, activeLayerId: id || null }));
  }, []);

  const moveLayer = useCallback((id: string, x: number, y: number) => {
    setState((prev) => ({
      ...prev,
      layers: prev.layers.map((l) =>
        l.id === id ? { ...l, x, y } as AnyLayer : l,
      ),
    }));
  }, []);

  // ── Export ────────────────────────────────────────────────────────────────

  const handleExport = useCallback(
    async (format: "png" | "jpg") => {
      if (!exportRef.current) return;
      setExporting(true);
      setExportError("");
      try {
        await exportPoster(exportRef.current, {
          format,
          scale: 2,
          filename: state.title || "custom-poster",
        });
      } catch (e) {
        setExportError(String(e));
      } finally {
        setExporting(false);
      }
    },
    [state.title],
  );

  // ── Geocode ───────────────────────────────────────────────────────────────

  const handleGeocode = useCallback(async () => {
    if (!geocodeQuery.trim()) return;
    setGeocodeLoading(true);
    setGeocodeResults([]);
    try {
      const results = await geocodeCity(geocodeQuery);
      setGeocodeResults(results);
    } catch {
      setGeocodeResults([]);
    } finally {
      setGeocodeLoading(false);
    }
  }, [geocodeQuery]);

  const applyGeocode = useCallback(
    (result: Awaited<ReturnType<typeof geocodeCity>>[number]) => {
      setState((prev) => {
        const updatedLayers = prev.layers.map((l): AnyLayer => {
          if (l.type === "citymap") {
            return {
              ...l,
              latitude: result.lat,
              longitude: result.lon,
              cityLabel: result.city,
              countryLabel: result.country,
            } as CityMapLayer;
          }
          return l;
        });
        return {
          ...prev,
          layers: updatedLayers,
          title: result.city,
          subtitle: result.country,
        };
      });
      setGeocodeResults([]);
      setGeocodeQuery("");
    },
    [],
  );

  // ─────────────────────────────────────────────────────────────────────────

  const canvasScale = Math.min(
    (typeof window !== "undefined" ? window.innerWidth * 0.52 : 700) / state.posterWidth,
    1,
  );

  return (
    <div className="flex h-screen bg-neutral-950 overflow-hidden">
      {/* ── Left sidebar ────────────────────────────────────────────────── */}
      <div
        className={`flex flex-col w-72 shrink-0 bg-neutral-900 border-r border-neutral-700 overflow-hidden transition-all duration-200 ${sidebarOpen ? "" : "w-0"}`}
      >
        {sidebarOpen && (
          <>
            {/* Tab bar */}
            <div className="flex border-b border-neutral-700">
              <button
                type="button"
                onClick={() => setRightTab("layers")}
                className={`flex-1 py-2 text-xs font-semibold uppercase tracking-widest transition-colors ${
                  rightTab === "layers" ? "text-violet-400 border-b-2 border-violet-500" : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                Layers
              </button>
              <button
                type="button"
                onClick={() => setRightTab("poster")}
                className={`flex-1 py-2 text-xs font-semibold uppercase tracking-widest transition-colors ${
                  rightTab === "poster" ? "text-violet-400 border-b-2 border-violet-500" : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                Poster
              </button>
            </div>

            {rightTab === "layers" ? (
              <div className="flex-1 overflow-y-auto">
                <LayerPanel
                  layers={state.layers}
                  activeLayerId={state.activeLayerId}
                  onSelect={selectLayer}
                  onAdd={addLayer}
                  onChange={updateLayer}
                  onDelete={deleteLayer}
                  onToggleVisibility={toggleVisibility}
                  onReorder={reorderLayers}
                />
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-3 text-sm text-white space-y-4">
                {/* Geocoding */}
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Search Location</p>
                  <div className="flex gap-1">
                    <input
                      type="text"
                      value={geocodeQuery}
                      onChange={(e) => setGeocodeQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleGeocode()}
                      placeholder="Paris, London, Tokyo..."
                      className="flex-1 bg-neutral-800 border border-neutral-600 rounded px-2 py-1.5 text-xs text-neutral-200 placeholder-neutral-500"
                    />
                    <button
                      type="button"
                      onClick={handleGeocode}
                      disabled={geocodeLoading}
                      className="px-3 py-1.5 rounded bg-violet-700 hover:bg-violet-600 text-white text-xs font-semibold disabled:opacity-50"
                    >
                      {geocodeLoading ? "…" : "Go"}
                    </button>
                  </div>
                  {geocodeResults.length > 0 && (
                    <div className="mt-1 bg-neutral-800 border border-neutral-600 rounded overflow-hidden">
                      {geocodeResults.slice(0, 4).map((r, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => applyGeocode(r)}
                          className="w-full text-left px-2 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700 border-b border-neutral-700 last:border-b-0 truncate"
                        >
                          {r.displayName}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Poster size presets */}
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Poster Size</p>
                  <div className="grid grid-cols-2 gap-1">
                    {POSTER_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setState((p) => ({ ...p, posterWidth: preset.width, posterHeight: preset.height }))}
                        className={`py-2 px-2 rounded text-xs text-center transition-colors ${
                          state.posterWidth === preset.width && state.posterHeight === preset.height
                            ? "bg-violet-700 text-white"
                            : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
                        }`}
                      >
                        <div className="font-semibold">{preset.label}</div>
                        <div className="text-neutral-500">{preset.width}×{preset.height}</div>
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div>
                      <label className="text-xs text-neutral-500">Width px</label>
                      <input
                        type="number"
                        value={state.posterWidth}
                        onChange={(e) => setState((p) => ({ ...p, posterWidth: Math.max(200, Number(e.target.value)) }))}
                        className="w-full bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200 mt-0.5"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-neutral-500">Height px</label>
                      <input
                        type="number"
                        value={state.posterHeight}
                        onChange={(e) => setState((p) => ({ ...p, posterHeight: Math.max(200, Number(e.target.value)) }))}
                        className="w-full bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200 mt-0.5"
                      />
                    </div>
                  </div>
                </div>

                {/* Background color */}
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Background</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={state.posterBackground}
                      onChange={(e) => setState((p) => ({ ...p, posterBackground: e.target.value }))}
                      className="w-8 h-8 rounded border border-neutral-600 bg-transparent cursor-pointer"
                    />
                    <input
                      type="text"
                      value={state.posterBackground}
                      onChange={(e) => setState((p) => ({ ...p, posterBackground: e.target.value }))}
                      className="flex-1 bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200 font-mono"
                    />
                  </div>
                </div>

                {/* Title */}
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Poster Title</p>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-neutral-400">Show Title</span>
                    <button
                      type="button"
                      onClick={() => setState((p) => ({ ...p, showTitle: !p.showTitle }))}
                      className={`w-10 h-5 rounded-full transition-colors relative ${state.showTitle ? "bg-violet-600" : "bg-neutral-700"}`}
                    >
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${state.showTitle ? "translate-x-5" : "translate-x-0.5"}`} />
                    </button>
                  </div>
                  {state.showTitle && (
                    <>
                      <input
                        type="text"
                        value={state.title}
                        onChange={(e) => setState((p) => ({ ...p, title: e.target.value }))}
                        placeholder="Poster title..."
                        className="w-full bg-neutral-800 border border-neutral-600 rounded px-2 py-1.5 text-xs text-neutral-200 mb-1"
                      />
                      <input
                        type="text"
                        value={state.subtitle}
                        onChange={(e) => setState((p) => ({ ...p, subtitle: e.target.value }))}
                        placeholder="Subtitle..."
                        className="w-full bg-neutral-800 border border-neutral-600 rounded px-2 py-1.5 text-xs text-neutral-200"
                      />
                    </>
                  )}
                </div>

                {/* Export */}
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Export</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleExport("png")}
                      disabled={exporting}
                      className="flex-1 py-2.5 rounded bg-violet-700 hover:bg-violet-600 disabled:opacity-50 text-white text-sm font-bold transition-colors"
                    >
                      {exporting ? "Exporting…" : "Download PNG"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExport("jpg")}
                      disabled={exporting}
                      className="flex-1 py-2.5 rounded bg-neutral-700 hover:bg-neutral-600 disabled:opacity-50 text-white text-sm font-bold transition-colors"
                    >
                      JPG
                    </button>
                  </div>
                  {exportError && (
                    <p className="text-xs text-red-400 mt-1">{exportError}</p>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Main canvas area ─────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-neutral-800 bg-neutral-900 shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((o) => !o)}
            className="p-1.5 rounded hover:bg-neutral-700 text-neutral-400 hover:text-white transition-colors"
            title="Toggle sidebar"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="1" y="4" width="16" height="1.5" rx="0.75" fill="currentColor" />
              <rect x="1" y="8.25" width="16" height="1.5" rx="0.75" fill="currentColor" />
              <rect x="1" y="12.5" width="16" height="1.5" rx="0.75" fill="currentColor" />
            </svg>
          </button>
          <div className="text-xs font-bold text-white tracking-widest uppercase">TerraInk</div>
          <span className="text-xs text-violet-400 bg-violet-900/40 rounded px-1.5 py-0.5">Custom Poster</span>
          <div className="flex-1" />
          <span className="text-xs text-neutral-500">{state.posterWidth}×{state.posterHeight}px</span>
          <button
            type="button"
            onClick={() => handleExport("png")}
            disabled={exporting}
            className="px-3 py-1.5 rounded bg-violet-700 hover:bg-violet-600 disabled:opacity-50 text-white text-xs font-semibold transition-colors"
          >
            {exporting ? "…" : "Export PNG"}
          </button>
        </div>

        {/* Canvas viewport */}
        <div className="flex-1 flex items-center justify-center bg-neutral-950 overflow-auto p-8">
          <div
            style={{
              transform: `scale(${canvasScale})`,
              transformOrigin: "center center",
            }}
          >
            <PosterCanvas
              layers={state.layers}
              activeLayerId={state.activeLayerId}
              posterWidth={state.posterWidth}
              posterHeight={state.posterHeight}
              posterBackground={state.posterBackground}
              title={state.title}
              subtitle={state.subtitle}
              showTitle={state.showTitle}
              onLayerSelect={selectLayer}
              onLayerMove={moveLayer}
              exportRef={exportRef}
            />
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center gap-4 px-4 py-1.5 bg-neutral-900 border-t border-neutral-800 text-xs text-neutral-500 shrink-0">
          <span>{state.layers.length} layer{state.layers.length !== 1 ? "s" : ""}</span>
          {state.activeLayerId && (
            <span>
              Selected: <span className="text-neutral-300">
                {state.layers.find((l) => l.id === state.activeLayerId)?.type}
              </span>
            </span>
          )}
          <span className="flex-1" />
          <span>© OpenStreetMap contributors · TerraInk Custom Poster (MIT)</span>
        </div>
      </div>
    </div>
  );
}

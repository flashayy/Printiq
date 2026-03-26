"use client";

import type { AnyLayer, LayerType, ZodiacLayer, InitialsLayer, LandmarksLayer } from "@/types/layers";
import LayerControls from "./LayerControls";
import { ZODIAC_SIGNS } from "@/lib/constants";

interface Props {
  layers: AnyLayer[];
  activeLayerId: string | null;
  onSelect: (id: string) => void;
  onAdd: (type: LayerType) => void;
  onChange: (id: string, changes: Partial<AnyLayer>) => void;
  onDelete: (id: string) => void;
  onToggleVisibility: (id: string) => void;
  onReorder: (fromIdx: number, toIdx: number) => void;
}

function layerIcon(layer: AnyLayer): string {
  switch (layer.type) {
    case "zodiac": return ZODIAC_SIGNS[(layer as ZodiacLayer).sign].symbol;
    case "starmap": return "✦";
    case "initials": return (layer as InitialsLayer).text.slice(0, 2) || "AB";
    case "landmarks": return "📍";
    case "citymap": return "🗺";
  }
}

function layerLabel(layer: AnyLayer): string {
  switch (layer.type) {
    case "zodiac": return `Zodiac · ${ZODIAC_SIGNS[(layer as ZodiacLayer).sign].label}`;
    case "starmap": return "Star Map";
    case "initials": return `Initials · ${(layer as InitialsLayer).text || "AB"}`;
    case "landmarks": return `Landmarks · ${(layer as unknown as LandmarksLayer).landmarks.length}`;
    case "citymap": return "City Map";
  }
}

const ADD_BUTTONS: { type: LayerType; label: string; emoji: string }[] = [
  { type: "citymap",   label: "City Map",  emoji: "🗺" },
  { type: "starmap",   label: "Star Map",  emoji: "✦" },
  { type: "zodiac",    label: "Zodiac",    emoji: "♈" },
  { type: "initials",  label: "Initials",  emoji: "AB" },
  { type: "landmarks", label: "Landmarks", emoji: "📍" },
];

export default function LayerPanel({
  layers,
  activeLayerId,
  onSelect,
  onAdd,
  onChange,
  onDelete,
  onToggleVisibility,
  onReorder,
}: Props) {
  const activeLayer = layers.find((l) => l.id === activeLayerId) ?? null;

  return (
    <div className="flex flex-col h-full bg-neutral-900 text-white">
      {/* Add Layer Buttons */}
      <div className="p-3 border-b border-neutral-700">
        <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Add Layer</p>
        <div className="grid grid-cols-5 gap-1">
          {ADD_BUTTONS.map(({ type, label, emoji }) => (
            <button
              key={type}
              type="button"
              onClick={() => onAdd(type)}
              className="flex flex-col items-center gap-0.5 py-2 px-1 rounded bg-neutral-800 hover:bg-violet-800 transition-colors text-neutral-300 hover:text-white"
              title={label}
            >
              <span className="text-xl leading-none">{emoji}</span>
              <span className="text-[9px] leading-tight">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Layer Stack */}
      <div className="p-3 border-b border-neutral-700">
        <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Layers</p>
        {layers.length === 0 && (
          <p className="text-xs text-neutral-500 italic text-center py-2">No layers yet. Add one above.</p>
        )}
        <div className="space-y-1">
          {[...layers].reverse().map((layer, reversedIdx) => {
            const originalIdx = layers.length - 1 - reversedIdx;
            return (
              <div
                key={layer.id}
                className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors ${
                  layer.id === activeLayerId
                    ? "bg-violet-800/60 border border-violet-600"
                    : "bg-neutral-800 hover:bg-neutral-700 border border-transparent"
                }`}
                onClick={() => onSelect(layer.id)}
              >
                {/* Visibility toggle */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleVisibility(layer.id);
                  }}
                  className={`text-sm transition-opacity ${layer.visible ? "opacity-100" : "opacity-30"}`}
                  title={layer.visible ? "Hide layer" : "Show layer"}
                >
                  👁
                </button>

                {/* Icon */}
                <span className="text-sm w-6 text-center shrink-0 font-bold" style={{ color: layer.color }}>
                  {layerIcon(layer)}
                </span>

                {/* Label */}
                <span className="text-xs text-neutral-300 truncate flex-1">
                  {layerLabel(layer)}
                </span>

                {/* Move buttons */}
                <div className="flex flex-col gap-0" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    disabled={originalIdx >= layers.length - 1}
                    onClick={() => onReorder(originalIdx, originalIdx + 1)}
                    className="text-[10px] text-neutral-500 hover:text-neutral-200 disabled:opacity-20 leading-none"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    disabled={originalIdx <= 0}
                    onClick={() => onReorder(originalIdx, originalIdx - 1)}
                    className="text-[10px] text-neutral-500 hover:text-neutral-200 disabled:opacity-20 leading-none"
                  >
                    ▼
                  </button>
                </div>

                {/* Lock badge */}
                {layer.locked && <span className="text-xs text-yellow-500" title="Locked">🔒</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Layer Controls */}
      {activeLayer && (
        <div className="flex-1 overflow-y-auto p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              {activeLayer.type.charAt(0).toUpperCase() + activeLayer.type.slice(1)} Settings
            </p>
            <button
              type="button"
              onClick={() => onChange(activeLayer.id, { locked: !activeLayer.locked })}
              className={`text-xs ${activeLayer.locked ? "text-yellow-500" : "text-neutral-500"} hover:text-yellow-400`}
              title={activeLayer.locked ? "Unlock layer" : "Lock layer"}
            >
              {activeLayer.locked ? "🔒" : "🔓"}
            </button>
          </div>
          <LayerControls
            layer={activeLayer}
            onChange={(updated) => onChange(activeLayer.id, updated)}
            onDelete={() => onDelete(activeLayer.id)}
          />
        </div>
      )}
    </div>
  );
}

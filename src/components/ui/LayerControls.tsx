"use client";

import type {
  AnyLayer,
  ZodiacLayer,
  StarMapLayer,
  InitialsLayer,
  LandmarksLayer,
  CityMapLayer,
  ZodiacSign,
  Landmark,
} from "@/types/layers";
import { ZODIAC_SIGNS, MAP_THEMES } from "@/lib/constants";
import { useState } from "react";

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<AnyLayer>) => void;
  onDelete: () => void;
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mt-4 mb-2 border-b border-neutral-700 pb-1">
      {title}
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  unit = "",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  unit?: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <label className="text-xs text-neutral-400 w-20 shrink-0">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 accent-violet-500"
      />
      <span className="text-xs text-neutral-300 w-12 text-right tabular-nums">
        {typeof value === "number" ? value.toFixed(step < 1 ? 2 : 0) : value}{unit}
      </span>
    </div>
  );
}

function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <label className="text-xs text-neutral-400 w-20 shrink-0">{label}</label>
      <div className="flex items-center gap-2 flex-1">
        <input
          type="color"
          value={value.startsWith("rgba") ? "#888888" : value}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border border-neutral-600 bg-transparent"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200 font-mono"
        />
      </div>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <label className="text-xs text-neutral-400 w-20 shrink-0">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200"
      />
    </div>
  );
}

function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between mb-2">
      <label className="text-xs text-neutral-400">{label}</label>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`w-10 h-5 rounded-full transition-colors relative ${value ? "bg-violet-600" : "bg-neutral-700"}`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${value ? "translate-x-5" : "translate-x-0.5"}`}
        />
      </button>
    </div>
  );
}

// ─── Zodiac Controls ──────────────────────────────────────────────────────────

function ZodiacControls({ layer, onChange }: { layer: ZodiacLayer; onChange: (c: Partial<ZodiacLayer>) => void }) {
  return (
    <>
      <SectionHeader title="Sign" />
      <div className="grid grid-cols-4 gap-1 mb-3">
        {(Object.keys(ZODIAC_SIGNS) as ZodiacSign[]).map((sign) => (
          <button
            key={sign}
            type="button"
            onClick={() => onChange({ sign })}
            className={`p-1 rounded text-center transition-colors ${
              layer.sign === sign
                ? "bg-violet-700 text-white"
                : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
            }`}
          >
            <div className="text-lg">{ZODIAC_SIGNS[sign].symbol}</div>
            <div className="text-[9px]">{ZODIAC_SIGNS[sign].label}</div>
          </button>
        ))}
      </div>
      <SectionHeader title="Style" />
      <ColorPicker label="Color" value={layer.color} onChange={(color) => onChange({ color })} />
      <Slider label="Stroke" value={layer.strokeWidth} min={0} max={8} step={0.5} onChange={(v) => onChange({ strokeWidth: v })} />
      <Toggle label="Show Label" value={layer.showLabel} onChange={(v) => onChange({ showLabel: v })} />
    </>
  );
}

// ─── Star Map Controls ────────────────────────────────────────────────────────

function StarMapControls({ layer, onChange }: { layer: StarMapLayer; onChange: (c: Partial<StarMapLayer>) => void }) {
  return (
    <>
      <SectionHeader title="Stars" />
      <Slider label="Star Count" value={layer.starCount} min={50} max={600} step={10} onChange={(v) => onChange({ starCount: v })} />
      <ColorPicker label="Star Color" value={layer.starColor} onChange={(v) => onChange({ starColor: v })} />
      <Toggle label="Constellations" value={layer.showConstellations} onChange={(v) => onChange({ showConstellations: v })} />
      {layer.showConstellations && (
        <ColorPicker label="Constellation" value={layer.constellationColor} onChange={(v) => onChange({ constellationColor: v })} />
      )}
      <SectionHeader title="Background" />
      <Toggle label="Show BG" value={layer.showBackground} onChange={(v) => onChange({ showBackground: v })} />
      {layer.showBackground && (
        <ColorPicker label="BG Color" value={layer.backgroundColor} onChange={(v) => onChange({ backgroundColor: v })} />
      )}
      <SectionHeader title="Date" />
      <div className="flex items-center gap-2 mb-2">
        <label className="text-xs text-neutral-400 w-20 shrink-0">Date</label>
        <input
          type="date"
          value={layer.date}
          onChange={(e) => onChange({ date: e.target.value })}
          className="flex-1 bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200"
        />
      </div>
    </>
  );
}

// ─── Initials Controls ────────────────────────────────────────────────────────

function InitialsControls({ layer, onChange }: { layer: InitialsLayer; onChange: (c: Partial<InitialsLayer>) => void }) {
  return (
    <>
      <SectionHeader title="Text" />
      <TextInput label="Initials" value={layer.text} onChange={(v) => onChange({ text: v })} placeholder="AB" />
      <TextInput label="Sub-label" value={layer.label} onChange={(v) => onChange({ label: v })} placeholder="Optional label" />
      <SectionHeader title="Font" />
      <div className="flex items-center gap-2 mb-2">
        <label className="text-xs text-neutral-400 w-20 shrink-0">Family</label>
        <select
          value={layer.fontFamily}
          onChange={(e) => onChange({ fontFamily: e.target.value })}
          className="flex-1 bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200"
        >
          <option value="Georgia, serif">Georgia (Serif)</option>
          <option value="'Times New Roman', serif">Times New Roman</option>
          <option value="'Palatino Linotype', serif">Palatino</option>
          <option value="Arial, sans-serif">Arial (Sans)</option>
          <option value="'Helvetica Neue', sans-serif">Helvetica Neue</option>
          <option value="'Courier New', monospace">Courier New</option>
          <option value="Impact, sans-serif">Impact</option>
          <option value="'Book Antiqua', serif">Book Antiqua</option>
        </select>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <label className="text-xs text-neutral-400 w-20 shrink-0">Weight</label>
        <select
          value={layer.fontWeight}
          onChange={(e) => onChange({ fontWeight: e.target.value as InitialsLayer["fontWeight"] })}
          className="flex-1 bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200"
        >
          <option value="lighter">Light</option>
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>
      </div>
      <Slider label="Font Size" value={layer.fontSize} min={24} max={200} onChange={(v) => onChange({ fontSize: v })} />
      <Slider label="Spacing" value={layer.letterSpacing} min={0} max={40} onChange={(v) => onChange({ letterSpacing: v })} />
      <SectionHeader title="Color" />
      <ColorPicker label="Fill" value={layer.color} onChange={(v) => onChange({ color: v })} />
      <Toggle label="Stroke" value={layer.strokeWidth > 0} onChange={(v) => onChange({ strokeWidth: v ? 2 : 0 })} />
      {layer.strokeWidth > 0 && (
        <>
          <ColorPicker label="Stroke" value={layer.strokeColor} onChange={(v) => onChange({ strokeColor: v })} />
          <Slider label="Width" value={layer.strokeWidth} min={0.5} max={10} step={0.5} onChange={(v) => onChange({ strokeWidth: v })} />
        </>
      )}
      <Toggle label="Background" value={layer.showBackground} onChange={(v) => onChange({ showBackground: v })} />
      {layer.showBackground && (
        <ColorPicker label="BG Color" value={layer.backgroundColor} onChange={(v) => onChange({ backgroundColor: v })} />
      )}
    </>
  );
}

// ─── Landmarks Controls ────────────────────────────────────────────────────────

function LandmarksControls({ layer, onChange }: { layer: LandmarksLayer; onChange: (c: Partial<LandmarksLayer>) => void }) {
  const [newName, setNewName] = useState("");
  const [newLat, setNewLat] = useState("");
  const [newLon, setNewLon] = useState("");
  const [newIcon, setNewIcon] = useState("📍");
  const [newDesc, setNewDesc] = useState("");

  const addLandmark = () => {
    if (!newName || !newLat || !newLon) return;
    const newLandmark: Landmark = {
      id: Math.random().toString(36).slice(2, 8),
      name: newName,
      lat: parseFloat(newLat),
      lon: parseFloat(newLon),
      icon: newIcon,
      description: newDesc,
    };
    onChange({ landmarks: [...layer.landmarks, newLandmark] });
    setNewName("");
    setNewLat("");
    setNewLon("");
    setNewIcon("📍");
    setNewDesc("");
  };

  const removeLandmark = (id: string) => {
    onChange({ landmarks: layer.landmarks.filter((l) => l.id !== id) });
  };

  const COMMON_ICONS = ["📍", "⭐", "🏛️", "🏰", "🗼", "🌉", "🗺️", "🏔️", "🌊", "🌳", "🎭", "🏟️", "⛪", "🕌", "🕍"];

  return (
    <>
      <SectionHeader title="Add Landmark" />
      <div className="grid grid-cols-2 gap-1 mb-2">
        {COMMON_ICONS.map((icon) => (
          <button
            key={icon}
            type="button"
            onClick={() => setNewIcon(icon)}
            className={`py-1 text-lg rounded ${newIcon === icon ? "bg-violet-700" : "bg-neutral-800 hover:bg-neutral-700"}`}
          >
            {icon}
          </button>
        ))}
      </div>
      <TextInput label="Name" value={newName} onChange={setNewName} placeholder="Eiffel Tower" />
      <div className="grid grid-cols-2 gap-2 mb-2">
        <div>
          <label className="text-xs text-neutral-400">Latitude</label>
          <input
            type="number"
            value={newLat}
            onChange={(e) => setNewLat(e.target.value)}
            placeholder="48.8584"
            step="0.0001"
            className="w-full bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200 mt-0.5"
          />
        </div>
        <div>
          <label className="text-xs text-neutral-400">Longitude</label>
          <input
            type="number"
            value={newLon}
            onChange={(e) => setNewLon(e.target.value)}
            placeholder="2.2945"
            step="0.0001"
            className="w-full bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200 mt-0.5"
          />
        </div>
      </div>
      <button
        type="button"
        onClick={addLandmark}
        disabled={!newName || !newLat || !newLon}
        className="w-full py-2 rounded bg-violet-700 hover:bg-violet-600 disabled:opacity-40 text-sm text-white font-semibold mb-3 transition-colors"
      >
        + Add Landmark
      </button>

      <SectionHeader title={`Landmarks (${layer.landmarks.length})`} />
      {layer.landmarks.length === 0 && (
        <p className="text-xs text-neutral-500 italic text-center py-2">No landmarks added yet.</p>
      )}
      <div className="space-y-1 max-h-40 overflow-y-auto">
        {layer.landmarks.map((lm) => (
          <div
            key={lm.id}
            className="flex items-center gap-2 bg-neutral-800 rounded px-2 py-1"
          >
            <span className="text-base">{lm.icon}</span>
            <span className="flex-1 text-xs text-neutral-300 truncate">{lm.name}</span>
            <span className="text-xs text-neutral-500 font-mono tabular-nums">
              {lm.lat.toFixed(3)}, {lm.lon.toFixed(3)}
            </span>
            <button
              type="button"
              onClick={() => removeLandmark(lm.id)}
              className="text-red-400 hover:text-red-300 text-xs ml-1"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <SectionHeader title="Display" />
      <Slider label="Icon Size" value={layer.iconSize} min={16} max={80} onChange={(v) => onChange({ iconSize: v })} />
      <Toggle label="Show Labels" value={layer.showLabels} onChange={(v) => onChange({ showLabels: v })} />
      {layer.showLabels && (
        <ColorPicker label="Label Color" value={layer.labelColor} onChange={(v) => onChange({ labelColor: v })} />
      )}
    </>
  );
}

// ─── City Map Controls ────────────────────────────────────────────────────────

function CityMapControls({ layer, onChange }: { layer: CityMapLayer; onChange: (c: Partial<CityMapLayer>) => void }) {
  return (
    <>
      <SectionHeader title="Location" />
      <div className="grid grid-cols-2 gap-2 mb-2">
        <div>
          <label className="text-xs text-neutral-400">Latitude</label>
          <input
            type="number"
            value={layer.latitude}
            onChange={(e) => onChange({ latitude: parseFloat(e.target.value) || 0 })}
            step="0.001"
            className="w-full bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200 mt-0.5"
          />
        </div>
        <div>
          <label className="text-xs text-neutral-400">Longitude</label>
          <input
            type="number"
            value={layer.longitude}
            onChange={(e) => onChange({ longitude: parseFloat(e.target.value) || 0 })}
            step="0.001"
            className="w-full bg-neutral-800 border border-neutral-600 rounded px-2 py-1 text-xs text-neutral-200 mt-0.5"
          />
        </div>
      </div>
      <Slider label="Zoom" value={layer.zoom} min={1} max={18} step={0.5} onChange={(v) => onChange({ zoom: v })} />
      <SectionHeader title="Map Theme" />
      <div className="grid grid-cols-2 gap-1 mb-3">
        {(Object.keys(MAP_THEMES) as CityMapLayer["mapTheme"][]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onChange({ mapTheme: t })}
            className={`py-2 px-2 rounded text-xs transition-colors flex items-center gap-2 ${
              layer.mapTheme === t
                ? "bg-violet-700 text-white"
                : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
            }`}
          >
            <span
              className="w-4 h-4 rounded-full shrink-0"
              style={{ background: MAP_THEMES[t].background, border: `2px solid ${MAP_THEMES[t].text}44` }}
            />
            {MAP_THEMES[t].label}
          </button>
        ))}
      </div>
      <SectionHeader title="Layers" />
      <Toggle label="Buildings" value={layer.showBuildings} onChange={(v) => onChange({ showBuildings: v })} />
      <Toggle label="Water" value={layer.showWater} onChange={(v) => onChange({ showWater: v })} />
      <Toggle label="Parks" value={layer.showParks} onChange={(v) => onChange({ showParks: v })} />
      <Toggle label="Roads" value={layer.showRoads} onChange={(v) => onChange({ showRoads: v })} />
      <SectionHeader title="Labels" />
      <Toggle label="Show Text" value={layer.showLabels} onChange={(v) => onChange({ showLabels: v })} />
      {layer.showLabels && (
        <>
          <TextInput label="City" value={layer.cityLabel} onChange={(v) => onChange({ cityLabel: v })} />
          <TextInput label="Country" value={layer.countryLabel} onChange={(v) => onChange({ countryLabel: v })} />
        </>
      )}
    </>
  );
}

// ─── Main Layer Controls ──────────────────────────────────────────────────────

export default function LayerControls({ layer, onChange, onDelete }: Props) {
  const update = (changes: Partial<AnyLayer>) =>
    onChange({ ...layer, ...changes } as AnyLayer);

  return (
    <div className="text-sm">
      {/* Common controls */}
      <SectionHeader title="Transform" />
      <Slider label="Rotation" value={layer.rotation} min={-180} max={180} onChange={(v) => update({ rotation: v })} unit="°" />
      <Slider label="Scale" value={layer.scale} min={0.1} max={3} step={0.05} onChange={(v) => update({ scale: v })} />
      <Slider label="Opacity" value={layer.opacity} min={0} max={1} step={0.05} onChange={(v) => update({ opacity: v })} />
      <SectionHeader title="Position" />
      <Slider label="X (%)" value={layer.x} min={0} max={100} onChange={(v) => update({ x: v })} unit="%" />
      <Slider label="Y (%)" value={layer.y} min={0} max={100} onChange={(v) => update({ y: v })} unit="%" />

      {/* Layer-specific controls */}
      {layer.type === "zodiac" && (
        <ZodiacControls layer={layer as ZodiacLayer} onChange={(c) => update(c as Partial<AnyLayer>)} />
      )}
      {layer.type === "starmap" && (
        <StarMapControls layer={layer as StarMapLayer} onChange={(c) => update(c as Partial<AnyLayer>)} />
      )}
      {layer.type === "initials" && (
        <InitialsControls layer={layer as InitialsLayer} onChange={(c) => update(c as Partial<AnyLayer>)} />
      )}
      {layer.type === "landmarks" && (
        <LandmarksControls layer={layer as LandmarksLayer} onChange={(c) => update(c as Partial<AnyLayer>)} />
      )}
      {layer.type === "citymap" && (
        <CityMapControls layer={layer as CityMapLayer} onChange={(c) => update(c as Partial<AnyLayer>)} />
      )}

      {/* Delete */}
      <div className="mt-4 pt-3 border-t border-neutral-700">
        <button
          type="button"
          onClick={onDelete}
          className="w-full py-2 rounded bg-red-900/60 hover:bg-red-800 text-red-300 text-xs font-semibold transition-colors"
        >
          Delete Layer
        </button>
      </div>
    </div>
  );
}

export const accentPresets = [
  {
    id: "blue",
    label: "Blue",
    swatch: "#2563eb",
    description: "Clear, familiar, and focused",
  },
  {
    id: "violet",
    label: "Violet",
    swatch: "#7c3aed",
    description: "Creative and expressive",
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#059669",
    description: "Calm, natural, and balanced",
  },
  {
    id: "rose",
    label: "Rose",
    swatch: "#e11d48",
    description: "Warm, bold, and energetic",
  },
  {
    id: "orange",
    label: "Orange",
    swatch: "#c2410c",
    description: "Friendly and optimistic",
  },
] as const;

export type Accent = (typeof accentPresets)[number]["id"];

export const defaultAccent: Accent = "blue";

export function isAccent(value: string | null): value is Accent {
  return accentPresets.some((preset) => preset.id === value);
}

export const accentStorageKey = "ag-ui-accent";

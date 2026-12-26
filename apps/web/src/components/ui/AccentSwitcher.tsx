import { useState } from "react";
import { Check } from "lucide-react";
import { accentPresets, defaultAccent, type Accent } from "../../theme/accents";
import { cn } from "../../utils/cn";

interface AccentSwitcherProps {
  value?: Accent;
  defaultValue?: Accent;
  onValueChange?: (accent: Accent) => void;
  showLabels?: boolean;
  className?: string;
}

export function AccentSwitcher({
  value,
  defaultValue = defaultAccent,
  onValueChange,
  showLabels = false,
  className,
}: AccentSwitcherProps) {
  const [internalValue, setInternalValue] = useState<Accent>(defaultValue);
  const selected = value ?? internalValue;

  function selectAccent(accent: Accent) {
    if (value === undefined) setInternalValue(accent);
    onValueChange?.(accent);
  }

  return (
    <div
      role="radiogroup"
      aria-label="Accent color"
      className={cn(
        showLabels ? "grid grid-cols-5 gap-2" : "flex items-center gap-2",
        className,
      )}
    >
      {accentPresets.map((preset) => {
        const active = selected === preset.id;
        return (
          <button
            key={preset.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`Use ${preset.label} accent`}
            title={preset.label}
            onClick={() => selectAccent(preset.id)}
            className={cn(
              "group flex min-w-0 flex-col items-center gap-1.5 rounded-xl text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
              showLabels && "px-1 py-1.5",
            )}
          >
            <span
              className={cn(
                "relative flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform group-hover:scale-105",
                active
                  ? "border-[var(--ink)] shadow-sm"
                  : "border-transparent ring-1 ring-black/5",
              )}
              style={{ backgroundColor: preset.swatch }}
            >
              {active && (
                <Check
                  className="h-4 w-4 text-white drop-shadow-sm"
                  strokeWidth={3}
                />
              )}
            </span>
            {showLabels && (
              <span
                className={cn(
                  "w-full truncate text-[9px] font-medium",
                  active ? "text-[var(--ink)]" : "text-[var(--muted)]",
                )}
              >
                {preset.label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

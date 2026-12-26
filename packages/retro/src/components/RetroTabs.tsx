import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../utils/cn";

export interface RetroTabItem {
  value: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface RetroTabsProps {
  items: RetroTabItem[];
  value: string;
  onValueChange: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function RetroTabs({
  items,
  value,
  onValueChange,
  ariaLabel = "Tabs",
  className,
}: RetroTabsProps) {
  const baseId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = items.find((item) => item.value === value) ?? items[0];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const enabled = items.map((item, i) => ({ item, i })).filter(({ item }) => !item.disabled);
    const pos = enabled.findIndex(({ i }) => i === index);
    if (pos === -1) return;

    let next: number | null = null;
    if (event.key === "ArrowRight") next = (pos + 1) % enabled.length;
    if (event.key === "ArrowLeft") next = (pos - 1 + enabled.length) % enabled.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = enabled.length - 1;

    if (next !== null) {
      event.preventDefault();
      const target = enabled[next];
      onValueChange(target.item.value);
      refs.current[target.i]?.focus();
    }
  }

  return (
    <div className={cn("w-full", className)}>
      <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap gap-1.5">
        {items.map((item, index) => {
          const selected = item.value === active?.value;
          return (
            <button
              key={item.value}
              ref={(el) => {
                refs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.value}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.value}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => onValueChange(item.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                "retro-nav-pill cursor-pointer rounded-[4px] px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7] disabled:opacity-50",
                selected && "is-active",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {active && (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${active.value}`}
          aria-labelledby={`${baseId}-tab-${active.value}`}
          className="retro-box mt-3 p-4"
        >
          {active.content}
        </div>
      )}
    </div>
  );
}

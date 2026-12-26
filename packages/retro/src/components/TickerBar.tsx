import { useState } from "react";
import { cn } from "../utils/cn";

export interface TickerBarProps {
  items: string[];
  badge?: string;
  pausable?: boolean;
  className?: string;
}

export function TickerBar({
  items,
  badge = "NEWS",
  pausable = true,
  className,
}: TickerBarProps) {
  const [paused, setPaused] = useState(false);
  const repeated = [...items, ...items];

  return (
    <div
      className={cn(
        "retro-ticker-bar flex items-center gap-2.5 px-2.5 py-1.5 text-xs font-bold",
        className,
      )}
    >
      {badge && (
        <span className="shrink-0 rounded-[3px] border border-[#7f1d1d] bg-[#dc2626] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
          {badge}
        </span>
      )}
      <div className="retro-ticker-viewport min-w-0 flex-1">
        <div
          className={cn("retro-ticker-track uppercase tracking-wide", paused && "is-paused")}
        >
          {repeated.map((item, idx) => (
            <span key={`${idx}-${item}`} className="inline-flex items-center gap-4 px-4">
              <span>{item}</span>
              <span aria-hidden="true">•</span>
            </span>
          ))}
        </div>
      </div>
      {pausable && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume ticker" : "Pause ticker"}
          aria-pressed={paused}
          className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[#fde68a] bg-[#b45309] text-[10px] font-extrabold text-white shadow-inner hover:bg-[#92400e]"
        >
          {paused ? "▶" : "❚❚"}
        </button>
      )}
    </div>
  );
}

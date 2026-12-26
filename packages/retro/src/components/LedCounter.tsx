import { cn } from "../utils/cn";

export interface LedCounterProps {
  value: number | string;
  digits?: number;
  label?: string;
  className?: string;
}

export function LedCounter({ value, digits = 6, label, className }: LedCounterProps) {
  const formatted = String(value).padStart(digits, "0");
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      {label && <span className="text-xs font-bold text-[#475569]">{label}</span>}
      <output aria-label={label ? `${label}: ${formatted}` : formatted} className="retro-led rounded-[4px] px-2.5 py-1 text-xs font-bold">
        {formatted}
      </output>
    </div>
  );
}

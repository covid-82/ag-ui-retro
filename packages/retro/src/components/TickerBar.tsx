import { cn } from "../utils/cn";

export interface TickerBarProps {
  items: string[];
  className?: string;
}

export function TickerBar({ items, className }: TickerBarProps) {
  const repeated = [...items, ...items];
  return (
    <div className={cn("retro-ticker-bar px-2 py-1.5 text-xs font-bold", className)}>
      <div className="retro-ticker-viewport">
        <div className="retro-ticker-track">
          {repeated.map((item, idx) => (
            <span key={`${idx}-${item}`} className="inline-flex items-center gap-4 px-4">
              <span>{item}</span>
              <span aria-hidden="true">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface RetroBoxProps {
  title: ReactNode;
  icon?: ReactNode;
  right?: ReactNode;
  showWindowDots?: boolean;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function RetroBox({
  title,
  icon,
  right,
  showWindowDots = true,
  children,
  className,
  bodyClassName,
}: RetroBoxProps) {
  return (
    <section className={cn("retro-box", className)}>
      <header className="retro-gloss-bar flex items-center justify-between gap-3 px-3 py-2 text-xs font-bold">
        <div className="flex min-w-0 items-center gap-2">
          {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
          <span className="truncate">{title}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {right}
          {showWindowDots && (
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-[#b45309] bg-[#fbbf24]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#15803d] bg-[#4ade80]" />
            </span>
          )}
        </div>
      </header>
      <div className={cn("bg-white p-4", bodyClassName)}>{children}</div>
    </section>
  );
}

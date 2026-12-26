import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface RetroBoxProps {
  title: ReactNode;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function RetroBox({ title, right, children, className, bodyClassName }: RetroBoxProps) {
  return (
    <section className={cn("retro-box", className)}>
      <header className="retro-gloss-bar flex items-center justify-between gap-3 px-3 py-2 text-xs font-bold">
        <span className="truncate">{title}</span>
        {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
      </header>
      <div className={cn("p-4", bodyClassName)}>{children}</div>
    </section>
  );
}

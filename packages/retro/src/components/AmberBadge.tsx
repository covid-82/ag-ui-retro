import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

export function AmberBadge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "retro-badge-amber inline-flex items-center gap-1 rounded-[4px] px-2 py-0.5 text-[11px] font-bold leading-tight",
        className,
      )}
      {...props}
    />
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

export function CreamCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("retro-cream-card rounded-[6px] p-4", className)} {...props} />;
}

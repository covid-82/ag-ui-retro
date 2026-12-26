import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

export function RetroShell({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("retro-shell overflow-hidden rounded-md", className)} {...props} />;
}

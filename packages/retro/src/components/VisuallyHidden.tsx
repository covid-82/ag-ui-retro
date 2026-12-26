import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

export function VisuallyHidden({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("sr-only", className)} {...props} />;
}

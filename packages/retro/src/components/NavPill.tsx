import type { ButtonHTMLAttributes } from "react";
import { cn } from "../utils/cn";

export interface NavPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function NavPill({ active = false, className, type = "button", ...props }: NavPillProps) {
  return (
    <button
      type={type}
      aria-current={active ? "page" : undefined}
      className={cn(
        "retro-nav-pill inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7]",
        active && "is-active",
        className,
      )}
      {...props}
    />
  );
}

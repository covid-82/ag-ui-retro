import type { MouseEvent } from "react";
import { cn } from "../utils/cn";

export function SkipLink({
  targetId = "main-content",
  label = "Skip to main content",
  className,
}: {
  targetId?: string;
  label?: string;
  className?: string;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.scrollIntoView?.({ behavior: "smooth" });
  }

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className={cn(
        "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-[4px] focus:border-2 focus:border-[#075985] focus:bg-[#fef3c7] focus:px-3 focus:py-1.5 focus:text-xs focus:font-bold focus:text-[#451a03]",
        className,
      )}
    >
      {label}
    </a>
  );
}

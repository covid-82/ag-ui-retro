import { type ReactNode } from "react";
import { cn } from "../../../utils/cn";

export function Frame({
  detailed,
  children,
  className,
  contentClassName,
}: {
  detailed?: boolean;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full justify-center",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
        className,
      )}
    >
      <div className={cn("w-full", contentClassName)}>{children}</div>
    </div>
  );
}

export function ActionButton({
  children,
  onClick,
  active = false,
  className,
  label,
}: {
  children: ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
  label?: string;
}) {
  return (
    <button type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-[11px] font-semibold transition hover:border-[var(--muted)]",
        active &&
          "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]",
        className,
      )}
    >
      {children}
    </button>
  );
}


import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { GlossyButton } from "./GlossyButton";

export interface GlossyIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon: ReactNode;
  variant?: "default" | "primary" | "danger";
}

export function GlossyIconButton({
  label,
  icon,
  variant = "default",
  className,
  ...props
}: GlossyIconButtonProps) {
  return (
    <GlossyButton
      variant={variant}
      size="sm"
      aria-label={label}
      className={cn("h-8 w-8 p-0", className)}
      {...props}
    >
      {icon}
    </GlossyButton>
  );
}

export function RetroChip({
  children,
  onRemove,
  tone = "sky",
  className,
}: {
  children: ReactNode;
  onRemove?: () => void;
  tone?: "sky" | "amber" | "indigo" | "emerald" | "slate";
  className?: string;
}) {
  const tones = {
    sky: "bg-[#e0f2fe] text-[#0c4a6e] border-[#38bdf8]",
    amber: "bg-[#fef3c7] text-[#451a03] border-[#d97706]",
    indigo: "bg-[#e0e7ff] text-[#1e1b4b] border-[#818cf8]",
    emerald: "bg-[#dcfce7] text-[#14532d] border-[#22c55e]",
    slate: "bg-[#e2e8f0] text-[#0f172a] border-[#64748b]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[11px] font-bold",
        tones[tone],
        className,
      )}
    >
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove chip"
          className="cursor-pointer font-extrabold opacity-70 hover:opacity-100"
        >
          ×
        </button>
      )}
    </span>
  );
}

const POINTER_SVG =
  '<svg viewBox="0 0 18 22" style="width:100%;height:100%" aria-hidden="true"><path d="M2 1.5L15.5 11.8L9.6 12.6L12.7 19.2L10.3 20.3L7.2 13.7L2.6 17.4Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/></svg>';

export function CursorTrailToggle({
  defaultEnabled = true,
  className,
}: {
  defaultEnabled?: boolean;
  className?: string;
}) {
  const [enabled, setEnabled] = useState(defaultEnabled);

  useEffect(() => {
    if (!enabled) return;
    let lastTime = 0;
    let count = 0;

    const onMove = (e: PointerEvent) => {
      if (
        e.pointerType === "touch" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      const now = performance.now();
      if (now - lastTime < 65 || count >= 14) return;
      lastTime = now;
      count += 1;

      const el = document.createElement("div");
      el.className = "retro-cursor-trail";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.innerHTML = POINTER_SVG;
      document.body.appendChild(el);
      window.setTimeout(() => {
        el.remove();
        count = Math.max(0, count - 1);
      }, 580);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, [enabled]);

  return (
    <GlossyButton
      size="sm"
      variant={enabled ? "primary" : "default"}
      aria-pressed={enabled}
      onClick={() => setEnabled((v) => !v)}
      className={className}
    >
      Cursor FX: {enabled ? "ON" : "OFF"}
    </GlossyButton>
  );
}

export function RetroProgress({
  value,
  max = 100,
  label,
  className,
}: {
  value: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div className={cn("w-full space-y-1", className)}>
      {label && (
        <div className="flex justify-between text-[11px] font-bold text-[#0f172a]">
          <span>{label}</span>
          <span className="font-mono">{pct}%</span>
        </div>
      )}
      {/* biome-ignore lint/a11y/useFocusableInteractive: read-only progress indicator */}
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
        className="h-4 w-full overflow-hidden rounded-[4px] border-2 border-[#64748b] bg-[#e2e8f0]"
        style={{ borderStyle: "inset" }}
      >
        <div
          className="retro-progress-stripes h-full bg-[#0284c7] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function RetroSpinner({ label = "Loading", className }: { label?: string; className?: string }) {
  return (
    <output className={cn("inline-flex items-center gap-2 text-xs font-bold text-[#0369a1]", className)}>
      <span
        aria-hidden="true"
        className="h-4 w-4 animate-spin rounded-full border-2 border-[#0369a1] border-t-transparent"
      />
      <span>{label}</span>
    </output>
  );
}

export function RetroToast({
  message,
  onClose,
  className,
}: {
  message: string;
  onClose?: () => void;
  className?: string;
}) {
  return (
    <output
      className={cn(
        "fixed bottom-4 right-4 z-[90] inline-flex items-center gap-2.5 rounded-[5px] border-2 border-[#f59e0b] bg-[#0f172a] px-3.5 py-2 text-xs font-bold text-white shadow-xl",
        className,
      )}
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="cursor-pointer font-extrabold text-[#fde047]"
        >
          ×
        </button>
      )}
    </output>
  );
}

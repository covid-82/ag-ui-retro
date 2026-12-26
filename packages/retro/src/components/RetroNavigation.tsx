import { useId, useState, type ReactNode } from "react";
import { useEscapeKey } from "../hooks/useEscapeKey";
import { cn } from "../utils/cn";

export function RetroBottomNav({
  items,
  activeValue,
  onValueChange,
  className,
}: {
  items: { value: string; label: string; icon?: ReactNode }[];
  activeValue: string;
  onValueChange: (value: string) => void;
  className?: string;
}) {
  return (
    <nav
      aria-label="Bottom navigation"
      className={cn(
        "flex items-stretch justify-around gap-1 border-t-2 border-[#075985] bg-[#f8fafc] p-1.5",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.value === activeValue;
        return (
          <button
            key={item.value}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "retro-nav-pill flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[4px] px-2 py-1.5 text-[11px] font-bold",
              active && "is-active",
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function RetroBreadcrumb({
  items,
  className,
}: {
  items: { label: string; onClick?: () => void }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1.5 text-xs font-bold", className)}>
      {items.map((item, idx) => {
        const last = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {item.onClick && !last ? (
              <button
                type="button"
                onClick={item.onClick}
                className="cursor-pointer text-[#0369a1] underline hover:text-[#b45309]"
              >
                {item.label}
              </button>
            ) : (
              <span className={last ? "text-[#0f172a]" : "text-[#475569]"}>{item.label}</span>
            )}
            {!last && (
              <span aria-hidden="true" className="text-[#94a3b8]">
                /
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function RetroStepper({
  steps,
  activeStep,
  className,
}: {
  steps: string[];
  activeStep: number;
  className?: string;
}) {
  return (
    <ol className={cn("flex flex-wrap items-center gap-2", className)}>
      {steps.map((step, idx) => {
        const done = idx < activeStep;
        const active = idx === activeStep;
        return (
          <li key={step} className="inline-flex items-center gap-1.5 text-xs font-bold">
            <span
              className={cn(
                "inline-flex h-6 w-6 items-center justify-center rounded-[4px] border font-mono text-[11px]",
                done
                  ? "border-[#15803d] bg-[#dcfce7] text-[#14532d]"
                  : active
                    ? "retro-gloss-bar border-[#075985]"
                    : "border-[#94a3b8] bg-[#e2e8f0] text-[#475569]",
              )}
            >
              {done ? "✓" : idx + 1}
            </span>
            <span className={active ? "text-[#0369a1]" : "text-[#475569]"}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function RetroAccordion({
  items,
  className,
}: {
  items: { id: string; title: string; content: ReactNode }[];
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className={cn("space-y-2", className)}>
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id} className="retro-box">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
              className="retro-gloss-bar flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs font-bold"
            >
              <span>{item.title}</span>
              <span aria-hidden="true">{open ? "−" : "+"}</span>
            </button>
            {open && <div className="bg-white p-3 text-xs text-[#334155]">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function RetroDrawer({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const titleId = useId();
  useEscapeKey(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape key dismissal is handled by useEscapeKey */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#075985]/60" onClick={onClose} />
      {/* biome-ignore lint/a11y/useSemanticElements: styled retro slide drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="retro-shell relative z-10 flex h-full w-full max-w-sm flex-col rounded-none"
      >
        <div className="retro-gloss-bar flex items-center justify-between px-3 py-2 text-xs font-bold">
          <h2 id={titleId}>{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="retro-btn cursor-pointer rounded-[3px] px-2 py-0.5 text-[11px] font-bold"
          >
            X
          </button>
        </div>
        <div className="flex-1 overflow-y-auto bg-[#f8fafc] p-4">{children}</div>
      </div>
    </div>
  );
}

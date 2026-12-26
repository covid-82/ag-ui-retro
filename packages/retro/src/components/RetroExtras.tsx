import { cn } from "../utils/cn";

export function PinBadge({ label = "PIN", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-[3px] border border-[#b45309] bg-[#fcd34d] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0f172a]",
        className,
      )}
    >
      {label}
    </span>
  );
}

export function RetroDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("my-5 h-1 border-y border-[#cbd5e1] bg-[#f8fafc]", className)}
    />
  );
}

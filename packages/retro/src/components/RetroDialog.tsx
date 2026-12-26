import { useId, type ReactNode } from "react";
import { useEscapeKey } from "../hooks/useEscapeKey";
import { cn } from "../utils/cn";

export interface RetroDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

export function RetroDialog({ open, onClose, title, children, className }: RetroDialogProps) {
  const titleId = useId();
  useEscapeKey(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape key dismissal is handled by useEscapeKey */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#075985]/60" onClick={onClose} />
      {/* biome-ignore lint/a11y/useSemanticElements: custom styled retro window dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn("retro-shell relative z-10 w-full max-w-md overflow-hidden rounded-md", className)}
      >
        <div className="retro-gloss-bar flex items-center justify-between px-3 py-2 text-xs font-bold">
          <h2 id={titleId} className="truncate">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="retro-btn cursor-pointer rounded-[3px] px-2 py-0.5 text-[11px] font-bold leading-none"
          >
            X
          </button>
        </div>
        <div className="bg-[#f8fafc] p-4">{children}</div>
      </div>
    </div>
  );
}

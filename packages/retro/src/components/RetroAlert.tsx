import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export type RetroAlertTone = "info" | "success" | "warning" | "danger";

export interface RetroAlertProps {
  tone?: RetroAlertTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

const toneClasses: Record<RetroAlertTone, string> = {
  info: "border-[#0284c7] bg-[#e0f2fe] text-[#0c4a6e]",
  success: "border-[#15803d] bg-[#dcfce7] text-[#14532d]",
  warning: "border-[#d97706] bg-[#fef3c7] text-[#451a03]",
  danger: "border-[#b91c1c] bg-[#fee2e2] text-[#7f1d1d]",
};

export function RetroAlert({ tone = "info", title, children, className }: RetroAlertProps) {
  return (
    <div
      role="alert"
      className={cn("rounded-[4px] border-2 px-3 py-2.5 text-xs leading-relaxed", toneClasses[tone], className)}
    >
      {title && <p className="font-bold">{title}</p>}
      <div className={cn(title && "mt-0.5")}>{children}</div>
    </div>
  );
}

import type { ButtonHTMLAttributes } from "react";
import { cn } from "../utils/cn";

export type GlossyButtonVariant = "default" | "primary" | "danger";
export type GlossyButtonSize = "sm" | "md" | "lg";

export interface GlossyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GlossyButtonVariant;
  size?: GlossyButtonSize;
}

const variantClasses: Record<GlossyButtonVariant, string> = {
  default: "retro-btn",
  primary: "retro-btn-primary",
  danger: "retro-btn-danger",
};

const sizeClasses: Record<GlossyButtonSize, string> = {
  sm: "px-2.5 py-1 text-xs rounded-[4px]",
  md: "px-4 py-1.5 text-xs font-bold rounded-[4px]",
  lg: "px-5 py-2.5 text-sm font-bold rounded-[5px]",
};

export function GlossyButton({
  className,
  variant = "default",
  size = "md",
  type = "button",
  ...props
}: GlossyButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7] disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}

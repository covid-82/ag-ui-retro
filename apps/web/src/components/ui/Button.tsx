import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { GlossyButton } from "@covid-82/ag-ui-retro";
import { ArrowRight, Check, Copy } from "lucide-react";
import { cn } from "../../utils/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "accent" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  icon,
  trailingIcon,
  children,
  ...props
}: ButtonProps) {
  const retroVariant =
    variant === "danger"
      ? "danger"
      : variant === "primary" || variant === "accent"
        ? "primary"
        : "default";

  return (
    <GlossyButton
      variant={retroVariant}
      size={size}
      className={cn("font-bold", className)}
      {...props}
    >
      {icon}
      {children}
      {trailingIcon}
    </GlossyButton>
  );
}

export function ArrowButton({ children, ...props }: Omit<ButtonProps, "trailingIcon">) {
  return (
    <Button trailingIcon={<ArrowRight className="h-3.5 w-3.5" />} {...props}>
      {children}
    </Button>
  );
}

export function CopyButton({
  value,
  label = "Copy",
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <GlossyButton
      size="sm"
      onClick={copy}
      className={cn("h-7 px-2.5 text-[11px]", className)}
      aria-label={copied ? "Copied to clipboard" : label}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#15803d]" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {copied ? "Copied" : label}
    </GlossyButton>
  );
}

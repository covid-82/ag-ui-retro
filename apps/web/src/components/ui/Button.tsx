import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { cn } from "../../utils/cn";

type Variant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "accent"
  | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary: "bg-[var(--ink)] text-[var(--surface)] hover:opacity-85 shadow-sm",
  danger:
    "bg-[var(--danger)] text-[var(--danger-contrast)] hover:opacity-85 shadow-sm",
  accent:
    "bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-strong)] shadow-sm",
  secondary:
    "bg-[var(--surface-subtle)] text-[var(--ink)] hover:bg-[var(--line)]",
  outline:
    "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--muted)]",
  ghost:
    "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
};

const sizes: Record<Size, string> = {
  sm: "h-8 gap-1.5 px-3 text-xs rounded-lg",
  md: "h-10 gap-2 px-4 text-sm rounded-xl",
  lg: "h-12 gap-2.5 px-5 text-sm rounded-xl",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  icon,
  trailingIcon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:pointer-events-none disabled:opacity-45",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
      {trailingIcon}
    </button>
  );
}

export function ArrowButton({
  children,
  ...props
}: Omit<ButtonProps, "trailingIcon">) {
  return (
    <Button trailingIcon={<ArrowRight className="h-4 w-4" />} {...props}>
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
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--muted)] transition hover:text-[var(--ink)]",
        className,
      )}
      aria-label={copied ? "Copied to clipboard" : label}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[var(--success)]" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}

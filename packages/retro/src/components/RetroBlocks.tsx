import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useEscapeKey } from "../hooks/useEscapeKey";
import { cn } from "../utils/cn";

export interface RetroNavItem {
  label: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  icon?: ReactNode;
}

export interface RetroHeaderProps {
  brand: ReactNode;
  items?: RetroNavItem[];
  actions?: ReactNode;
  className?: string;
}

export function RetroHeader({ brand, items = [], actions, className }: RetroHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEscapeKey(menuOpen, () => setMenuOpen(false));

  return (
    <header className={cn("border-b-2 border-[#075985] bg-[#f1f5f9]", className)}>
      <div className="retro-gloss-bar flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">{brand}</div>
        <div className="flex items-center gap-2">
          {actions && <div className="hidden items-center gap-2 sm:flex">{actions}</div>}
          {items.length > 0 && (
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="retro-btn cursor-pointer rounded-[4px] px-2.5 py-1 text-xs font-bold md:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          )}
        </div>
      </div>

      {items.length > 0 && (
        <nav
          aria-label="Primary navigation"
          className="hidden flex-wrap items-center gap-1.5 border-t border-[#cbd5e1] bg-[#e2e8f0] px-3 py-2 md:flex"
        >
          {items.map((item) => {
            const cls = cn(
              "retro-nav-pill inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-bold whitespace-nowrap",
              item.active && "is-active",
            );
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={item.onClick}
                className={cls}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                aria-current={item.active ? "page" : undefined}
                onClick={item.onClick}
                className={cls}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {menuOpen && items.length > 0 && (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1.5 border-t border-[#cbd5e1] bg-[#f8fafc] p-3 md:hidden"
        >
          {items.map((item) => {
            const cls = cn(
              "retro-nav-pill flex w-full cursor-pointer items-center gap-2 rounded-[4px] px-3 py-2 text-left text-xs font-bold",
              item.active && "is-active",
            );
            const handle = () => {
              item.onClick?.();
              setMenuOpen(false);
            };
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={handle}
                className={cls}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                aria-current={item.active ? "page" : undefined}
                onClick={handle}
                className={cls}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
          {actions && <div className="flex flex-wrap gap-2 border-t border-[#cbd5e1] pt-2 sm:hidden">{actions}</div>}
        </nav>
      )}
    </header>
  );
}

export interface RetroHeroProps {
  badge?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  className?: string;
}

export function RetroHero({ badge, title, description, actions, media, className }: RetroHeroProps) {
  return (
    <section
      className={cn(
        "retro-box overflow-hidden bg-white p-4 sm:p-6",
        className,
      )}
    >
      <div
        className={cn(
          "grid items-center gap-6",
          media ? "lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)]" : "max-w-2xl",
        )}
      >
        <div className="space-y-3">
          {badge && <div>{badge}</div>}
          <h1 className="text-2xl font-extrabold leading-tight text-[#0f172a] sm:text-3xl">{title}</h1>
          {description && <p className="max-w-prose text-sm leading-relaxed text-[#334155]">{description}</p>}
          {actions && <div className="flex flex-wrap items-center gap-2.5 pt-1">{actions}</div>}
        </div>
        {media && (
          <div className="retro-cream-card overflow-hidden rounded-[6px] p-2.5">
            {media}
          </div>
        )}
      </div>
    </section>
  );
}

export interface RetroFooterColumn {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}

export interface RetroBadge88x31Props {
  prefix: string;
  topText: string;
  bottomText: string;
  prefixBg?: string;
  bg?: string;
  topColor?: string;
  bottomColor?: string;
  ariaLabel?: string;
  className?: string;
}

export function RetroBadge88x31({
  prefix,
  topText,
  bottomText,
  prefixBg = "#e34f26",
  bg = "#1e293b",
  topColor = "#f8fafc",
  bottomColor = "#fbbf24",
  ariaLabel,
  className,
}: RetroBadge88x31Props) {
  return (
    <svg
      width="88"
      height="31"
      viewBox="0 0 88 31"
      role="img"
      aria-label={ariaLabel ?? `${prefix} ${topText} ${bottomText}`}
      className={cn("inline-block shrink-0", className)}
    >
      <rect width="88" height="31" fill={bg} stroke="#94a3b8" strokeWidth="2" />
      <rect x="2" y="2" width="30" height="27" fill={prefixBg} />
      <text x="17" y="20" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="10" fontWeight="bold">
        {prefix}
      </text>
      <text x="59" y="14" textAnchor="middle" fill={topColor} fontFamily="monospace" fontSize="8" fontWeight="bold">
        {topText}
      </text>
      <text x="59" y="24" textAnchor="middle" fill={bottomColor} fontFamily="monospace" fontSize="8" fontWeight="bold">
        {bottomText}
      </text>
    </svg>
  );
}

export interface RetroFooterProps {
  variant?: "classic" | "dark";
  brand?: ReactNode;
  description?: ReactNode;
  columns?: RetroFooterColumn[];
  badges?: ReactNode;
  tagline?: ReactNode;
  copyright: ReactNode;
  right?: ReactNode;
  className?: string;
}

export function RetroFooter({
  variant = "classic",
  brand,
  description,
  columns = [],
  badges,
  tagline,
  copyright,
  right,
  className,
}: RetroFooterProps) {
  if (variant === "dark") {
    return (
      <footer
        className={cn(
          "space-y-3 border-t-4 border-double border-slate-400 bg-[#1e293b] px-4 py-6 text-center text-slate-100",
          className,
        )}
      >
        <p className="text-xs sm:text-sm">{copyright}</p>
        {badges && (
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded border border-slate-500 bg-slate-900/80 px-3 py-2">
            {badges}
          </div>
        )}
        {tagline && <div className="text-xs text-slate-100">{tagline}</div>}
      </footer>
    );
  }

  return (
    <footer className={cn("border-t-2 border-[#075985] bg-[#e2e8f0] text-[#1e293b]", className)}>
      {(brand || description || columns.length > 0) && (
        <div className="grid gap-6 p-4 sm:p-6 md:grid-cols-[minmax(0,1.2fr)_repeat(auto-fit,minmax(140px,1fr))]">
          {(brand || description) && (
            <div className="space-y-2">
              {brand && <div className="text-sm font-extrabold text-[#0369a1]">{brand}</div>}
              {description && <p className="max-w-xs text-xs leading-relaxed text-[#475569]">{description}</p>}
            </div>
          )}
          {columns.map((col) => (
            <div key={col.heading} className="space-y-2">
              <h3 className="text-[11px] font-bold uppercase tracking-wide text-[#0f172a]">{col.heading}</h3>
              <ul className="space-y-1.5 text-xs">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="font-semibold text-[#0369a1] underline-offset-2 hover:text-[#b45309] hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <div className="retro-gloss-bar flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] font-bold">
        <span>{copyright}</span>
        {right && <div className="flex items-center gap-2">{right}</div>}
      </div>
    </footer>
  );
}

export interface RetroSidebarGroup {
  label: string;
  items: RetroNavItem[];
}

export function RetroSidebar({
  header,
  groups,
  footer,
  className,
}: {
  header?: ReactNode;
  groups: RetroSidebarGroup[];
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <aside
      aria-label="Sidebar navigation"
      className={cn("retro-box flex h-full w-full max-w-[260px] flex-col bg-[#f1f5f9]", className)}
    >
      {header && <div className="retro-gloss-bar px-3 py-2.5 text-xs font-bold">{header}</div>}
      <nav aria-label="Sidebar menu" className="flex-1 space-y-4 overflow-y-auto p-3">
        {groups.map((group) => (
          <div key={group.label} className="space-y-1">
            <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-[#475569]">
              {group.label}
            </div>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const cls = cn(
                  "retro-nav-pill flex w-full cursor-pointer items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-left text-xs font-bold",
                  item.active && "is-active",
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        aria-current={item.active ? "page" : undefined}
                        onClick={item.onClick}
                        className={cls}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        aria-current={item.active ? "page" : undefined}
                        onClick={item.onClick}
                        className={cls}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      {footer && <div className="border-t border-[#cbd5e1] bg-[#e2e8f0] p-2.5 text-xs">{footer}</div>}
    </aside>
  );
}

export function RetroEmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "retro-cream-card flex flex-col items-center justify-center rounded-[6px] px-5 py-8 text-center",
        className,
      )}
    >
      {icon && <div className="mb-2 text-[#0369a1]">{icon}</div>}
      <h3 className="text-sm font-extrabold text-[#0f172a]">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#475569]">{description}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export function RetroSkeleton({
  className,
  label = "Loading",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "h-4 w-full animate-pulse rounded-[3px] border border-[#cbd5e1] bg-[#e2e8f0]",
        className,
      )}
    />
  );
}

export function RetroSearchInput({
  value,
  onChange,
  placeholder = "Search...",
  label = "Search",
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={cn("relative flex items-center", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="retro-field w-full rounded-[4px] py-1.5 pl-2.5 pr-8 text-xs"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-1.5 cursor-pointer rounded-[3px] border border-[#94a3b8] bg-[#e2e8f0] px-1.5 py-0.5 text-[10px] font-bold text-[#0f172a]"
        >
          X
        </button>
      )}
    </div>
  );
}

export interface RetroDropdownItem {
  label: string;
  onSelect: () => void;
  danger?: boolean;
}

export function RetroDropdownMenu({
  label,
  items,
  align = "right",
  className,
}: {
  label: string;
  items: RetroDropdownItem[];
  align?: "left" | "right";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useEscapeKey(open, () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="retro-btn cursor-pointer rounded-[4px] px-3 py-1.5 text-xs font-bold"
      >
        {label} ▾
      </button>
      {open && (
        <div
          role="menu"
          className={cn(
            "retro-box absolute z-40 mt-1 min-w-[160px] bg-white p-1 shadow-lg",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              onClick={() => {
                item.onSelect();
                setOpen(false);
              }}
              className={cn(
                "block w-full cursor-pointer rounded-[3px] px-2.5 py-1.5 text-left text-xs font-bold hover:bg-[#e0f2fe]",
                item.danger ? "text-[#991b1b] hover:bg-[#fee2e2]" : "text-[#0f172a]",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function RetroTooltip({
  content,
  children,
  className,
}: {
  content: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-describedby={open ? id : undefined}
    >
      {children}
      {open && (
        <span
          id={id}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-[4px] border border-[#075985] bg-[#0f172a] px-2 py-1 text-[10px] font-bold text-white shadow"
        >
          {content}
        </span>
      )}
    </span>
  );
}

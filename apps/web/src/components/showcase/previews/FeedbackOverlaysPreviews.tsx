import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileText,
  Filter,
  Info,
  LoaderCircle,
  Mail,
  Package,
  Plus,
  Trash2,
  User,
  X,
} from "lucide-react";
import { cn } from "../../../utils/cn";
import { Frame, ActionButton } from "./shared";

export function EmptyStatePreview({ detailed }: { detailed?: boolean }) {
  const [created, setCreated] = useState(false);
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-sm rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-8 text-center">
        {created ? (
          <div className="animate-enter">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--success-soft)] text-[var(--success)]">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <p className="mt-4 text-sm font-bold">Project created!</p>
            <p className="mt-2 text-[11px] text-[var(--muted)]">
              Your new workspace is ready to use.
            </p>
            <ActionButton onClick={() => setCreated(false)} className="mt-4">
              Reset preview
            </ActionButton>
          </div>
        ) : (
          <>
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface-subtle)] text-[var(--muted)]">
              <Package className="h-5 w-5" />
            </span>
            <p className="mt-4 text-sm font-bold">No projects yet</p>
            <p className="mx-auto mt-2 max-w-[240px] text-[11px] leading-relaxed text-[var(--muted)]">
              Create your first project to start collaborating with your team.
            </p>
            <ActionButton
              onClick={() => setCreated(true)}
              className="mt-4 bg-[var(--ink)] text-[var(--surface)]"
            >
              <Plus className="h-3.5 w-3.5" /> Create project
            </ActionButton>
            {detailed && (
              <p className="mt-4 text-[9px] text-[var(--muted)]">
                Or import an existing project from GitHub
              </p>
            )}
          </>
        )}
      </div>
    </Frame>
  );
}

export function SpinnerPreview({ detailed }: { detailed?: boolean }) {
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <Frame detailed={detailed} className="items-center">
      <div className="flex flex-col items-center gap-6">
        <ActionButton
          onClick={() => {
            setLoading(true);
            if (timerRef.current !== null) window.clearTimeout(timerRef.current);
            timerRef.current = window.setTimeout(() => setLoading(false), 1800);
          }}
          className="h-10 min-w-36 bg-[var(--ink)] text-[var(--surface)]"
        >
          {loading && <LoaderCircle className="h-4 w-4 animate-spin" />}
          {loading ? "Saving changes..." : "Save changes"}
        </ActionButton>
        {detailed && (
          <div className="flex items-center gap-5 text-[var(--muted)]">
            <LoaderCircle className="h-4 w-4 animate-spin" />
            <LoaderCircle className="h-6 w-6 animate-spin text-[var(--accent)]" />
            <LoaderCircle className="h-8 w-8 animate-spin" />
            <div className="flex items-center gap-2 text-[10px]">
              <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
              Loading data
            </div>
          </div>
        )}
      </div>
    </Frame>
  );
}

export function BannerPreview({ detailed }: { detailed?: boolean }) {
  const [visible, setVisible] = useState(true);
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-lg">
        {visible ? (
          <div className="flex items-start gap-3 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent-soft)] p-4">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-[var(--accent)]">
                Scheduled maintenance
              </p>
              <p className="mt-1 text-[10px] leading-relaxed text-[var(--muted)]">
                AG UI services will be briefly unavailable on Sunday at 02:00
                UTC.
              </p>
              {detailed && (
                <button type="button" className="mt-2 text-[10px] font-bold text-[var(--accent)]">
                  Learn more →
                </button>
              )}
            </div>
            <button type="button"
              onClick={() => setVisible(false)}
              className="text-[var(--muted)] hover:text-[var(--ink)]"
              aria-label="Close banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-[11px] text-[var(--muted)]">Banner dismissed</p>
            <ActionButton onClick={() => setVisible(true)} className="mt-3">
              Show banner
            </ActionButton>
          </div>
        )}
      </div>
    </Frame>
  );
}
export function DrawerPreview({ detailed }: { detailed?: boolean }) {
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState(["Design", "Development"]);
  const options = ["Design", "Development", "Research", "Marketing"];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="relative flex justify-center">
        <ActionButton onClick={() => setOpen(true)} className="h-10 px-4">
          <Filter className="h-3.5 w-3.5" /> Open filters
        </ActionButton>
        {open && (
          <div className="absolute inset-0 z-30 flex justify-end overflow-hidden rounded-xl">
            <button type="button"
              className="absolute inset-0 bg-black/35 backdrop-blur-[1px]"
              onClick={() => setOpen(false)}
              aria-label="Close drawer"
            />
            <div className="animate-enter relative flex h-full w-[230px] flex-col border-l border-[var(--line)] bg-[var(--surface-raised)] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[var(--line)] p-4">
                <div>
                  <p className="text-xs font-bold">Filters</p>
                  {detailed && (
                    <p className="mt-0.5 text-[9px] text-[var(--muted)]">
                      Refine your results
                    </p>
                  )}
                </div>
                <button type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md p-1 text-[var(--muted)] hover:bg-[var(--surface-subtle)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 p-4">
                <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--muted)]">
                  Categories
                </p>
                <div className="mt-3 space-y-2">
                  {options.map((option) => (
                    <button type="button"
                      key={option}
                      onClick={() =>
                        setFilters((current) =>
                          current.includes(option)
                            ? current.filter((item) => item !== option)
                            : [...current, option],
                        )
                      }
                      className="flex w-full items-center gap-2 text-left text-[11px]"
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded border",
                          filters.includes(option)
                            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                            : "border-[var(--line)]",
                        )}
                      >
                        {filters.includes(option) && (
                          <Check className="h-3 w-3" />
                        )}
                      </span>
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 border-t border-[var(--line)] p-3">
                <ActionButton onClick={() => setFilters([])} className="flex-1">
                  Reset
                </ActionButton>
                <ActionButton
                  onClick={() => setOpen(false)}
                  className="flex-1 bg-[var(--ink)] text-[var(--surface)]"
                >
                  Apply
                </ActionButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </Frame>
  );
}

export function PopoverPreview({ detailed }: { detailed?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <Frame detailed={detailed} className="items-start justify-center pt-16">
      <div className="relative flex justify-center">
        <ActionButton onClick={() => setOpen((current) => !current)}>
          <User className="h-3.5 w-3.5" /> View profile
        </ActionButton>
        {open && (
          <div className="absolute left-1/2 top-10 z-20 w-60 -translate-x-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-4 shadow-xl">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-[var(--line)] bg-[var(--surface-raised)]" />
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                AN
              </span>
              <div>
                <p className="text-[11px] font-bold">Anisa Nuraini</p>
                <p className="mt-0.5 text-[9px] text-[var(--muted)]">
                  Product Designer
                </p>
              </div>
            </div>
            {detailed && (
              <>
                <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-lg bg-[var(--surface-subtle)] p-2">
                    <p className="text-xs font-bold">24</p>
                    <p className="text-[8px] text-[var(--muted)]">Projects</p>
                  </div>
                  <div className="rounded-lg bg-[var(--surface-subtle)] p-2">
                    <p className="text-xs font-bold">148</p>
                    <p className="text-[8px] text-[var(--muted)]">Followers</p>
                  </div>
                </div>
                <ActionButton className="mt-3 w-full">
                  <Mail className="h-3 w-3" /> Send message
                </ActionButton>
              </>
            )}
          </div>
        )}
      </div>
    </Frame>
  );
}

export function ContextMenuPreview({ detailed }: { detailed?: boolean }) {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(
    null,
  );
  const menu = [
    { label: "Open file", icon: FileText },
    { label: "Open in new tab", icon: ArrowUpRight },
    { label: "Move to trash", icon: Trash2, danger: true },
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div
        className="relative mx-auto max-w-sm"
        onClick={() => setPosition(null)}
        onContextMenu={(event) => {
          event.preventDefault();
          const bounds = event.currentTarget.getBoundingClientRect();
          setPosition({
            x: Math.min(event.clientX - bounds.left, 170),
            y: Math.min(event.clientY - bounds.top, detailed ? 150 : 110),
          });
        }}
      >
        <div className="flex min-h-[130px] cursor-context-menu flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--muted)] bg-[var(--surface)] p-6 text-center">
          <FileText className="h-6 w-6 text-[var(--accent)]" />
          <p className="mt-3 text-[11px] font-bold">project-brief.pdf</p>
          <p className="mt-1 text-[9px] text-[var(--muted)]">
            Right-click to open context menu
          </p>
          <button type="button"
            onClick={(event) => {
              event.stopPropagation();
              setPosition({ x: 75, y: 55 });
            }}
            className="mt-3 text-[9px] font-bold text-[var(--accent)] sm:hidden"
          >
            Tap to open menu
          </button>
        </div>
        {position && (
          <div
            className="absolute z-30 w-44 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-1.5 shadow-xl"
            style={{ left: position.x, top: position.y }}
            onClick={(event) => event.stopPropagation()}
          >
            {menu.map((item) => {
              const Icon = item.icon;
              return (
                <button type="button"
                  key={item.label}
                  onClick={() => setPosition(null)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[10px] hover:bg-[var(--surface-subtle)]",
                    item.danger && "text-[var(--danger)]",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </Frame>
  );
}


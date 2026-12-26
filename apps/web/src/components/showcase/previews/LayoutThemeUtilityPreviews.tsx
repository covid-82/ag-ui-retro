import { useState } from "react";
import {
  BarChart3,
  CreditCard,
  FileText,
  Folder,
  Home,
  Inbox,
  List,
  Mail,
  Search,
  Settings,
  ShoppingBag,
  Palette,
  Trash2,
  Users,
} from "lucide-react";
import { cn } from "../../../utils/cn";
import { useTheme } from "../../../hooks/useTheme";
import { accentPresets } from "../../../theme/accents";
import { AccentSwitcher } from "../../ui/AccentSwitcher";
import { Kbd } from "../../ui/Surface";
import { VisuallyHidden } from "../../ui/VisuallyHidden";
import { Frame } from "./shared";

export function DividerPreview({ detailed }: { detailed?: boolean }) {
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-md space-y-7">
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-[var(--line)]" />
          <span className="text-[11px] font-medium text-[var(--muted)]">
            or continue with
          </span>
          <span className="h-px flex-1 bg-[var(--line)]" />
        </div>
        {detailed && (
          <>
            <div className="flex h-16 items-center justify-center gap-5 text-[11px]">
              <span>Profile</span>
              <span className="h-full w-px bg-[var(--line)]" />
              <span>Settings</span>
              <span className="h-full w-px bg-[var(--line)]" />
              <span>Billing</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 border-t border-dashed border-[var(--muted)]" />
              <span className="font-mono text-[8px] text-[var(--muted)]">
                DASHED
              </span>
              <span className="h-px flex-1 border-t border-dashed border-[var(--muted)]" />
            </div>
          </>
        )}
      </div>
    </Frame>
  );
}

export function ScrollAreaPreview({ detailed }: { detailed?: boolean }) {
  const items = [
    "Introduction to AG UI",
    "Design principles",
    "Color foundations",
    "Typography scale",
    "Spacing system",
    "Component anatomy",
    "Accessibility checklist",
    "Theming your product",
    "Responsive patterns",
    "Release notes",
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
          <p className="text-[11px] font-bold">Documentation</p>
          <List className="h-3.5 w-3.5 text-[var(--muted)]" />
        </div>
        <div
          className={cn(
            "overflow-y-auto p-2 [scrollbar-width:thin] [scrollbar-color:var(--line)_transparent]",
            detailed ? "h-48" : "h-28",
          )}
        >
          {items.map((item, index) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-[var(--surface-subtle)]"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--muted)]" />
              <span className="text-[10px] font-medium">{item}</span>
              <span className="ml-auto font-mono text-[8px] text-[var(--muted)]">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function StackPreview({ detailed }: { detailed?: boolean }) {
  const [direction, setDirection] = useState<"row" | "column">("row");
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-sm">
        {detailed && (
          <div className="mb-4 flex justify-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1">
            {["row", "column"].map((item) => (
              <button type="button"
                key={item}
                onClick={() => setDirection(item as "row" | "column")}
                className={cn(
                  "rounded-md px-3 py-1 font-mono text-[9px]",
                  direction === item &&
                    "bg-[var(--surface)] font-bold shadow-sm",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        )}
        <div
          className={cn(
            "flex rounded-2xl border border-dashed border-[var(--muted)] bg-[var(--surface)] p-4",
            direction === "row"
              ? "flex-row items-center gap-3"
              : "flex-col gap-3",
          )}
        >
          {["Avatar", "Name", "Action"].map((item, index) => (
            <div
              key={item}
              className={cn(
                "flex items-center justify-center rounded-xl text-[9px] font-semibold",
                index === 0
                  ? "h-12 w-12 rounded-full bg-violet-100 text-violet-700"
                  : index === 1
                    ? "h-10 flex-1 bg-[var(--surface-subtle)]"
                    : "h-9 w-20 bg-[var(--accent-soft)] text-[var(--accent)]",
              )}
            >
              {item}
            </div>
          ))}
        </div>
        {detailed && (
          <p className="mt-3 text-center font-mono text-[9px] text-[var(--muted)]">
            direction="{direction}" gap="md" align="center"
          </p>
        )}
      </div>
    </Frame>
  );
}

export function GridPreview({ detailed }: { detailed?: boolean }) {
  const [columns, setColumns] = useState(3);
  const cards = [
    { label: "Analytics", icon: BarChart3 },
    { label: "Customers", icon: Users },
    { label: "Revenue", icon: CreditCard },
    { label: "Products", icon: ShoppingBag },
    { label: "Messages", icon: Mail },
    { label: "Settings", icon: Settings },
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-md">
        {detailed && (
          <div className="mb-4 flex justify-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1">
            {[2, 3].map((item) => (
              <button type="button"
                key={item}
                onClick={() => setColumns(item)}
                className={cn(
                  "rounded-md px-3 py-1 font-mono text-[9px]",
                  columns === item && "bg-[var(--surface)] font-bold shadow-sm",
                )}
              >
                {item} columns
              </button>
            ))}
          </div>
        )}
        <div
          className={cn(
            "grid gap-2",
            columns === 3 ? "grid-cols-3" : "grid-cols-2",
          )}
        >
          {cards.slice(0, detailed ? 6 : 4).map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="flex flex-col items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 text-center"
              >
                <Icon className="h-4 w-4 text-[var(--accent)]" />
                <span className="mt-2 text-[8px] font-semibold">
                  {card.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}

export function AppShellPreview({ detailed }: { detailed?: boolean }) {
  const [active, setActive] = useState("Home");
  const nav = [
    { label: "Home", icon: Home },
    { label: "Projects", icon: Folder },
    { label: "Inbox", icon: Inbox },
    { label: "Settings", icon: Settings },
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div
        className={cn(
          "mx-auto overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--surface)] shadow-sm",
          detailed ? "h-[260px] max-w-[480px]" : "h-[160px] max-w-[310px]",
        )}
      >
        <div className="flex h-full">
          <div className="hidden w-28 flex-col border-r border-[var(--line)] bg-[var(--page)] p-2 sm:flex">
            <div className="flex items-center gap-1.5 px-2 py-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[var(--ink)] text-[7px] font-bold text-[var(--surface)]">
                AG
              </span>
              <span className="text-[9px] font-extrabold">AG UI</span>
            </div>
            <div className="mt-2 space-y-1">
              {nav.slice(0, 3).map((item) => {
                const Icon = item.icon;
                return (
                  <button type="button"
                    key={item.label}
                    onClick={() => setActive(item.label)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[8px] font-semibold",
                      active === item.label
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "text-[var(--muted)]",
                    )}
                  >
                    <Icon className="h-3 w-3" /> {item.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-10 items-center justify-between border-b border-[var(--line)] px-3">
              <p className="text-[10px] font-bold">{active}</p>
              <div className="flex items-center gap-2">
                <Search className="h-3 w-3 text-[var(--muted)]" />
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-100 text-[6px] font-bold text-violet-700">
                  AN
                </span>
              </div>
            </div>
            <div className="flex-1 bg-[var(--page)] p-3">
              <div className="grid grid-cols-3 gap-2">
                {["Revenue", "Users", "Orders"].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2"
                  >
                    <p className="text-[6px] text-[var(--muted)]">{item}</p>
                    <p className="mt-1 text-[10px] font-bold">2.4K</p>
                  </div>
                ))}
              </div>
              <div className="mt-2 h-16 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2">
                <div className="flex h-full items-end gap-1">
                  {[40, 70, 55, 85, 65, 95, 75, 60].map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-sm bg-[var(--accent-soft)]"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 border-t border-[var(--line)] bg-[var(--surface)] py-1 sm:hidden">
              {nav.map((item) => {
                const Icon = item.icon;
                return (
                  <button type="button"
                    key={item.label}
                    onClick={() => setActive(item.label)}
                    className={cn(
                      "flex flex-col items-center gap-0.5 text-[6px]",
                      active === item.label
                        ? "text-[var(--accent)]"
                        : "text-[var(--muted)]",
                    )}
                  >
                    <Icon className="h-3 w-3" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}


export function AccentSwitcherPreview({ detailed }: { detailed?: boolean }) {
  const { accent, setAccent } = useTheme();
  const current = accentPresets.find((preset) => preset.id === accent);

  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold">Choose accent color</p>
              <p className="mt-1 text-[9px] text-[var(--muted)]">
                Applied globally across the interface.
              </p>
            </div>
            <span className="rounded-md bg-[var(--accent-soft)] px-2 py-1 text-[9px] font-bold text-[var(--accent)]">
              {current?.label}
            </span>
          </div>
          <AccentSwitcher
            value={accent}
            onValueChange={setAccent}
            showLabels
            className="mt-4"
          />
          <div className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--page)] p-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Palette className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold">Your workspace</p>
                <p className="mt-0.5 text-[8px] text-[var(--muted)]">
                  Styled with the active accent token
                </p>
              </div>
              <button
                type="button"
                className="rounded-lg bg-[var(--accent)] px-3 py-2 text-[9px] font-bold text-[var(--accent-contrast)]"
              >
                Continue
              </button>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--surface-subtle)]">
              <div className="h-full w-2/3 rounded-full bg-[var(--accent)]" />
            </div>
            {detailed && (
              <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-3 font-mono text-[8px] text-[var(--muted)]">
                <span>--accent · {current?.id}</span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: current?.swatch }}
                  />
                  {current?.swatch.toUpperCase()}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function KbdPreview({ detailed }: { detailed?: boolean }) {
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-1.5">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
          <span className="px-1 text-[11px] text-[var(--muted)]">
            open search
          </span>
        </div>
        {detailed && (
          <div className="flex items-center gap-1.5">
            <Kbd>Shift</Kbd>
            <Kbd>?</Kbd>
            <span className="px-1 text-[11px] text-[var(--muted)]">
              shortcut help
            </span>
          </div>
        )}
      </div>
    </Frame>
  );
}

export function VisuallyHiddenPreview({ detailed }: { detailed?: boolean }) {
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ink)] text-[var(--surface)]"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          <VisuallyHidden>Delete item</VisuallyHidden>
        </button>
        <p className="max-w-xs text-center text-[10px] leading-relaxed text-[var(--muted)]">
          Button text is exposed to screen readers via{" "}
          <code className="font-mono">VisuallyHidden</code> without rendering visually.
        </p>
      </div>
    </Frame>
  );
}

export function SkipLinkPreview({ detailed }: { detailed?: boolean }) {
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-[11px] font-semibold text-[var(--accent-contrast)] shadow-lg"
        >
          Skip to main content
        </button>
        {detailed && (
          <p className="max-w-xs text-center text-[10px] leading-relaxed text-[var(--muted)]">
            Visible on first Tab press and mounted at the application root.
          </p>
        )}
      </div>
    </Frame>
  );
}

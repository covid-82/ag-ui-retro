import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  Heart,
  Home,
  Info,
  LockKeyhole,
  LogOut,
  Mail,
  Minus,
  MoreHorizontal,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Layers,
  Trash2,
  Upload,
  User,
  Users,
  X,
} from "lucide-react";
import {
  components as componentCatalog,
  type ComponentId,
} from "../../data/catalog";
import { cn } from "../../utils/cn";
import { ExtraComponentPreview } from "./ExtraPreviews";

function MiniButton({
  children,
  variant = "primary",
  className,
  onClick,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  className?: string;
  onClick?: () => void;
}) {
  const styles = {
    primary: "bg-[var(--ink)] text-[var(--surface)] hover:opacity-80",
    secondary:
      "bg-[var(--surface-subtle)] text-[var(--ink)] hover:bg-[var(--line)]",
    outline:
      "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--muted)]",
    ghost:
      "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
  };
  return (
    <button type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition",
        styles[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}

function ButtonPreview({ detailed }: { detailed?: boolean }) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-6",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <MiniButton>
          Get started <ArrowRight className="h-3.5 w-3.5" />
        </MiniButton>
        <MiniButton variant="secondary">Secondary</MiniButton>
        <MiniButton variant="outline">Outline</MiniButton>
        <MiniButton variant="ghost">Ghost</MiniButton>
      </div>
      {detailed && (
        <>
          <div className="h-px w-full max-w-md bg-[var(--line)]" />
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <MiniButton className="h-7 px-2.5 text-[10px]">Small</MiniButton>
            <MiniButton>Medium</MiniButton>
            <MiniButton className="h-11 px-5">Large</MiniButton>
            <MiniButton>
              <Plus className="h-3.5 w-3.5" /> With icon
            </MiniButton>
            <button type="button"
              disabled
              className="inline-flex h-9 items-center rounded-lg bg-[var(--ink)] px-3.5 text-xs font-semibold text-[var(--surface)] opacity-35"
            >
              Disabled
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function TextFieldPreview({ detailed }: { detailed?: boolean }) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-sm flex-col",
        detailed
          ? "min-h-[310px] justify-center gap-5"
          : "min-h-[180px] justify-center gap-3",
      )}
    >
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold">
          Email address
        </span>
        <span className="flex h-10 items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 transition focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent-soft)]">
          <Mail className="h-4 w-4 text-[var(--muted)]" />
          <input
            type="email"
            placeholder="you@example.com"
            className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-[var(--muted)]"
          />
        </span>
        {detailed && (
          <span className="mt-1.5 block text-[11px] text-[var(--muted)]">
            We’ll never share your email.
          </span>
        )}
      </label>
      {detailed && (
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold">Password</span>
          <span className="flex h-10 items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent-soft)]">
            <LockKeyhole className="h-4 w-4 text-[var(--muted)]" />
            <input
              type={showPassword ? "text" : "password"}
              defaultValue="agui123"
              className="min-w-0 flex-1 bg-transparent text-xs outline-none"
            />
            <button type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label="Show password"
              className="text-[var(--muted)] hover:text-[var(--ink)]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </span>
        </label>
      )}
    </div>
  );
}

function SelectionPreview({ detailed }: { detailed?: boolean }) {
  const [checked, setChecked] = useState(true);
  const [radio, setRadio] = useState("monthly");
  const [enabled, setEnabled] = useState(true);
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-sm flex-col justify-center",
        detailed ? "min-h-[310px] gap-6" : "min-h-[180px] gap-4",
      )}
    >
      <label className="flex cursor-pointer items-center gap-3 text-xs font-medium">
        <button type="button"
          role="checkbox"
          aria-checked={checked}
          onClick={() => setChecked((value) => !value)}
          className={cn(
            "flex h-[18px] w-[18px] items-center justify-center rounded-md border transition",
            checked
              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
              : "border-[var(--muted)] bg-[var(--surface)]",
          )}
        >
          {checked && <Check className="h-3 w-3" strokeWidth={3} />}
        </button>
        Remember me
      </label>
      {detailed && (
        <div className="flex gap-5">
          {["monthly", "yearly"].map((value) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2.5 text-xs font-medium capitalize"
            >
              <button type="button"
                role="radio"
                aria-checked={radio === value}
                onClick={() => setRadio(value)}
                className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[var(--muted)]"
              >
                {radio === value && (
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                )}
              </button>
              {value}
            </label>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-3">
        <div className="flex items-center gap-2.5">
          <Bell className="h-4 w-4 text-[var(--muted)]" />
          <span className="text-xs font-medium">Notifications</span>
        </div>
        <button type="button"
          role="switch"
          aria-checked={enabled}
          onClick={() => setEnabled((value) => !value)}
          className={cn(
            "relative h-5 w-9 rounded-full transition",
            enabled ? "bg-[var(--accent)]" : "bg-[var(--line)]",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all",
              enabled ? "left-[18px]" : "left-0.5",
            )}
          />
        </button>
      </div>
    </div>
  );
}

function CardPreview({ detailed }: { detailed?: boolean }) {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-center",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div
        className={cn(
          "w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm",
          detailed ? "max-w-[310px]" : "max-w-[240px]",
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden bg-[var(--accent-soft)]",
            detailed ? "h-24" : "h-14",
          )}
        >
          <div className="absolute -right-5 -top-8 h-24 w-24 rounded-full border-[18px] border-[var(--accent)] opacity-10" />
          <div className="absolute bottom-3 left-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)]">
            <Layers className="h-4 w-4" />
          </div>
        </div>
        <div className={detailed ? "p-5" : "p-4"}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold">Professional</p>
              <p className="mt-1 text-[10px] text-[var(--muted)]">
                For growing teams
              </p>
            </div>
            <span className="rounded-full bg-[var(--success-soft)] px-2 py-1 text-[9px] font-bold text-[var(--success)]">
              POPULAR
            </span>
          </div>
          {detailed && (
            <p className="mt-4 text-[11px] leading-relaxed text-[var(--muted)]">
              Everything you need to build and scale your next product.
            </p>
          )}
          <div className="mt-4 flex items-end justify-between">
            <p className="font-display text-xl font-bold tracking-tight">
              $24
              <span className="text-[10px] font-medium text-[var(--muted)]">
                {" "}
                /month
              </span>
            </p>
            <MiniButton className={detailed ? "" : "h-7 px-2.5 text-[10px]"}>
              Choose <ArrowRight className="h-3 w-3" />
            </MiniButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function BadgePreview({ detailed }: { detailed?: boolean }) {
  const badges = [
    {
      label: "Active",
      className: "bg-[var(--success-soft)] text-[var(--success)]",
      dot: "bg-[var(--success)]",
    },
    {
      label: "Pending",
      className:
        "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
      dot: "bg-amber-500",
    },
    {
      label: "Draft",
      className: "bg-[var(--surface-subtle)] text-[var(--muted)]",
      dot: "bg-[var(--muted)]",
    },
    {
      label: "Failed",
      className: "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400",
      dot: "bg-red-500",
    },
  ];
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-6",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {badges.map((badge) => (
          <span
            key={badge.label}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold",
              badge.className,
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", badge.dot)} />
            {badge.label}
          </span>
        ))}
      </div>
      {detailed && (
        <div className="flex flex-wrap justify-center gap-2">
          <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-semibold text-[var(--accent)]">
            Design
          </span>
          <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-semibold text-[var(--accent)]">
            Development
          </span>
          <span className="rounded-md bg-[var(--ink)] px-2.5 py-1 text-[10px] font-semibold text-[var(--surface)]">
            New
          </span>
          <span className="rounded-md border border-[var(--line)] px-2.5 py-1 text-[10px] font-semibold">
            v1.4.0
          </span>
        </div>
      )}
    </div>
  );
}

function TabsPreview({ detailed }: { detailed?: boolean }) {
  const [active, setActive] = useState("overview");
  const tabs = ["overview", "activity", "settings"];
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-md flex-col justify-center",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="flex border-b border-[var(--line)]">
        {tabs.slice(0, detailed ? 3 : 2).map((tab) => (
          <button type="button"
            key={tab}
            onClick={() => setActive(tab)}
            className={cn(
              "relative flex-1 pb-3 text-xs font-semibold capitalize transition",
              active === tab
                ? "text-[var(--ink)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]",
            )}
          >
            {tab}
            {active === tab && (
              <span className="absolute inset-x-3 bottom-[-1px] h-0.5 rounded-full bg-[var(--accent)]" />
            )}
          </button>
        ))}
      </div>
      <div className="pt-5">
        {active === "overview" && (
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
              <p className="text-[10px] text-[var(--muted)]">Total views</p>
              <p className="mt-1 font-display text-lg font-bold">24.8K</p>
              <p className="mt-1 text-[9px] font-semibold text-[var(--success)]">
                ↑ 12.5%
              </p>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
              <p className="text-[10px] text-[var(--muted)]">Conversion</p>
              <p className="mt-1 font-display text-lg font-bold">4.28%</p>
              <p className="mt-1 text-[9px] font-semibold text-[var(--success)]">
                ↑ 2.1%
              </p>
            </div>
          </div>
        )}
        {active === "activity" && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <p className="text-[11px]">New component published</p>
              <span className="ml-auto text-[9px] text-[var(--muted)]">2m</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
              <p className="text-[11px]">
                {detailed ? "Design tokens updated" : "Tokens updated"}
              </p>
              <span className="ml-auto text-[9px] text-[var(--muted)]">1h</span>
            </div>
          </div>
        )}
        {active === "settings" && (
          <div className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
            <div>
              <p className="text-[11px] font-semibold">Public profile</p>
              <p className="mt-1 text-[9px] text-[var(--muted)]">
                Visible to everyone
              </p>
            </div>
            <div className="h-5 w-9 rounded-full bg-[var(--accent)] p-0.5">
              <div className="ml-auto h-4 w-4 rounded-full bg-white" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MobileNavPreview({ detailed }: { detailed?: boolean }) {
  const [active, setActive] = useState("home");
  const items = [
    { id: "home", label: "Home", icon: Home },
    { id: "search", label: "Search", icon: Search },
    { id: "saved", label: "Saved", icon: Heart, badge: 3 },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <div
      className={cn(
        "flex w-full items-center justify-center",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div
        className={cn(
          "w-full overflow-hidden border border-[var(--line)] bg-[var(--surface)] shadow-sm",
          detailed
            ? "max-w-[290px] rounded-[28px] border-[5px] border-[var(--ink)]"
            : "max-w-[270px] rounded-2xl",
        )}
      >
        {detailed && (
          <div className="flex justify-center bg-[var(--surface)] pt-2">
            <span className="h-1 w-12 rounded-full bg-[var(--line)]" />
          </div>
        )}
        <div className={cn("bg-[var(--page)]", detailed ? "p-4" : "p-3")}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] text-[var(--muted)]">Welcome back</p>
              <p
                className={cn(
                  "font-display font-bold",
                  detailed ? "text-base" : "text-xs",
                )}
              >
                Discover
              </p>
            </div>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-[8px] font-bold text-violet-700">
              RA
            </span>
          </div>
          <div
            className={cn("grid grid-cols-2 gap-2", detailed ? "mt-4" : "mt-3")}
          >
            <div
              className={cn(
                "rounded-xl bg-[var(--accent-soft)]",
                detailed ? "h-24 p-3" : "h-12 p-2",
              )}
            >
              <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
              {detailed && (
                <p className="mt-5 text-[9px] font-semibold">
                  Saved views
                </p>
              )}
            </div>
            <div
              className={cn(
                "rounded-xl bg-[var(--surface-subtle)]",
                detailed ? "h-24 p-3" : "h-12 p-2",
              )}
            >
              <CreditCard className="h-3.5 w-3.5 text-[var(--muted)]" />
              {detailed && (
                <p className="mt-5 text-[9px] font-semibold">Your collection</p>
              )}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 border-t border-[var(--line)] bg-[var(--surface)] px-1 py-1.5">
          {items.map((item) => {
            const Icon = item.icon;
            const selected = active === item.id;
            return (
              <button type="button"
                key={item.id}
                onClick={() => setActive(item.id)}
                aria-current={selected ? "page" : undefined}
                className={cn(
                  "relative flex flex-col items-center gap-1 rounded-xl py-1.5 transition",
                  selected
                    ? "text-[var(--accent)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]",
                )}
              >
                <span
                  className={cn(
                    "relative flex h-6 w-10 items-center justify-center rounded-full",
                    selected && "bg-[var(--accent-soft)]",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.badge && (
                    <span className="absolute -right-0.5 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[var(--danger)] px-0.5 text-[7px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </span>
                <span className="text-[8px] font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AlertPreview({ detailed }: { detailed?: boolean }) {
  const [toast, setToast] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function showToast() {
    setToast(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(false), 3200);
  }
  return (
    <div
      className={cn(
        "relative mx-auto flex w-full max-w-md flex-col justify-center",
        detailed ? "min-h-[310px] gap-4" : "min-h-[180px] gap-3",
      )}
    >
      <div className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 dark:border-emerald-900 dark:bg-emerald-950/30">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <div className="flex-1">
          <p className="text-[11px] font-bold text-emerald-900 dark:text-emerald-300">
            Changes saved
          </p>
          <p className="mt-1 text-[10px] leading-relaxed text-emerald-700 dark:text-emerald-500">
            Your profile has been updated successfully.
          </p>
        </div>
        <X className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-500" />
      </div>
      {detailed && (
        <div className="flex gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-3.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
          <div>
            <p className="text-[11px] font-bold">Scheduled maintenance</p>
            <p className="mt-1 text-[10px] leading-relaxed text-[var(--muted)]">
              We’ll be back online shortly.
            </p>
          </div>
        </div>
      )}
      <div className="flex justify-center">
        <MiniButton variant="outline" onClick={showToast}>
          <Bell className="h-3.5 w-3.5" /> Show toast
        </MiniButton>
      </div>
      {toast && (
        <div className="animate-toast absolute bottom-3 right-0 flex w-64 items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-3 shadow-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
            <Check className="h-4 w-4" />
          </span>
          <div className="flex-1">
            <p className="text-[11px] font-bold">Successfully saved</p>
            <p className="mt-0.5 text-[9px] text-[var(--muted)]">Just now</p>
          </div>
          <button type="button" onClick={() => setToast(false)}>
            <X className="h-3.5 w-3.5 text-[var(--muted)]" />
          </button>
        </div>
      )}
    </div>
  );
}

function TablePreview({ detailed }: { detailed?: boolean }) {
  const rows = [
    {
      name: "Olivia Martin",
      initials: "OM",
      email: "olivia@example.com",
      status: "Paid",
      amount: "$1,250.00",
      color: "bg-violet-100 text-violet-700",
    },
    {
      name: "Jackson Lee",
      initials: "JL",
      email: "jackson@example.com",
      status: "Pending",
      amount: "$840.00",
      color: "bg-blue-100 text-blue-700",
    },
    {
      name: "Isabella Nguyen",
      initials: "IN",
      email: "isabella@example.com",
      status: "Paid",
      amount: "$2,100.00",
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  return (
    <div
      className={cn(
        "flex w-full items-center justify-center",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
          <p className="text-[11px] font-bold">Recent transactions</p>
          <div className="flex gap-1.5">
            <button type="button" className="rounded-md p-1 text-[var(--muted)] hover:bg-[var(--surface-subtle)]">
              <Search className="h-3 w-3" />
            </button>
            <button type="button" className="rounded-md p-1 text-[var(--muted)] hover:bg-[var(--surface-subtle)]">
              <MoreHorizontal className="h-3 w-3" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[440px] text-left">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[var(--surface-subtle)] text-[9px] uppercase tracking-wider text-[var(--muted)]">
                <th className="px-4 py-2.5 font-semibold">Customer</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-4 py-2.5 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, detailed ? 3 : 2).map((row) => (
                <tr
                  key={row.email}
                  className="border-b border-[var(--line)] last:border-0"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold",
                          row.color,
                        )}
                      >
                        {row.initials}
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold">{row.name}</p>
                        {detailed && (
                          <p className="mt-0.5 text-[9px] text-[var(--muted)]">
                            {row.email}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        "rounded-full px-2 py-1 text-[9px] font-semibold",
                        row.status === "Paid"
                          ? "bg-[var(--success-soft)] text-[var(--success)]"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
                      )}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-[10px] font-medium">
                    {row.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SelectPreview({ detailed }: { detailed?: boolean }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("Indonesia");
  const options = ["Indonesia", "Singapore", "Malaysia", "Japan"];

  return (
    <div
      className={cn(
        "relative mx-auto flex w-full max-w-xs flex-col justify-center",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <label className="text-xs font-semibold">Country</label>
      <button type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="mt-1.5 flex h-10 w-full items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-left text-xs outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
      >
        {value}
        <ChevronDown
          className={cn(
            "h-4 w-4 text-[var(--muted)] transition",
            open && "rotate-180",
          )}
        />
      </button>
      {detailed && (
        <p className="mt-1.5 text-[10px] text-[var(--muted)]">
          Used for currency and regional settings.
        </p>
      )}
      {open && (
        <div
          className={cn(
            "absolute inset-x-0 top-[68px] z-20 overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-1.5 shadow-xl",
            detailed ? "max-h-48" : "max-h-24",
          )}
        >
          {options.map((option) => (
            <button type="button"
              key={option}
              onClick={() => {
                setValue(option);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-[var(--surface-subtle)]"
            >
              {option}
              {value === option && (
                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SliderPreview({ detailed }: { detailed?: boolean }) {
  const [value, setValue] = useState(64);
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-sm flex-col justify-center",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="flex items-center justify-between">
        <label htmlFor="volume-slider" className="text-xs font-semibold">
          Volume
        </label>
        <output className="rounded-md bg-[var(--accent-soft)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--accent)]">
          {value}%
        </output>
      </div>
      <input
        id="volume-slider"
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="mt-5 h-1.5 w-full cursor-pointer accent-[var(--accent)]"
      />
      <div className="mt-2 flex justify-between font-mono text-[9px] text-[var(--muted)]">
        <span>0</span>
        <span>50</span>
        <span>100</span>
      </div>
      {detailed && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3">
          <button type="button"
            onClick={() => setValue((current) => Math.max(0, current - 10))}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-subtle)]"
            aria-label="Decrease volume"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <div className="flex-1">
            <p className="text-[10px] font-semibold">Precise adjustment</p>
            <p className="mt-0.5 text-[9px] text-[var(--muted)]">
              Use arrow keys or buttons
            </p>
          </div>
          <button type="button"
            onClick={() => setValue((current) => Math.min(100, current + 10))}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-subtle)]"
            aria-label="Increase volume"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

function AvatarPreview({ detailed }: { detailed?: boolean }) {
  const avatars = [
    {
      initials: "AN",
      color: "bg-violet-100 text-violet-700",
      status: "bg-emerald-500",
    },
    {
      initials: "BR",
      color: "bg-amber-100 text-amber-700",
      status: "bg-emerald-500",
    },
    {
      initials: "CS",
      color: "bg-blue-100 text-blue-700",
      status: "bg-slate-400",
    },
    {
      initials: "DW",
      color: "bg-rose-100 text-rose-700",
      status: "bg-amber-500",
    },
  ];

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-6",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="flex -space-x-3">
        {avatars.map((avatar) => (
          <span
            key={avatar.initials}
            className={cn(
              "relative flex items-center justify-center rounded-full border-[3px] border-[var(--surface)] font-bold",
              avatar.color,
              detailed ? "h-14 w-14 text-sm" : "h-11 w-11 text-[11px]",
            )}
          >
            {avatar.initials}
            <span
              className={cn(
                "absolute bottom-0 right-0 rounded-full border-2 border-[var(--surface)]",
                avatar.status,
                detailed ? "h-3.5 w-3.5" : "h-3 w-3",
              )}
            />
          </span>
        ))}
        <span
          className={cn(
            "flex items-center justify-center rounded-full border-[3px] border-[var(--surface)] bg-[var(--ink)] font-bold text-[var(--surface)]",
            detailed ? "h-14 w-14 text-xs" : "h-11 w-11 text-[10px]",
          )}
        >
          +8
        </span>
      </div>
      {detailed && (
        <div className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
          <Users className="h-4 w-4 text-[var(--accent)]" />
          <div>
            <p className="text-[11px] font-bold">12 collaborators online</p>
            <p className="mt-0.5 text-[9px] text-[var(--muted)]">
              Working together in real time
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ProgressPreview({ detailed }: { detailed?: boolean }) {
  const [value, setValue] = useState(64);
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-sm flex-col justify-center",
        detailed ? "min-h-[310px] gap-6" : "min-h-[180px]",
      )}
    >
      <div className="flex items-center gap-5">
        {detailed && (
          <div
            className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(var(--accent) ${value * 3.6}deg, var(--surface-subtle) 0deg)`,
            }}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)] font-mono text-xs font-bold">
              {value}%
            </div>
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold">Uploading files</span>
            <span className="font-mono text-[10px] text-[var(--muted)]">
              {value}%
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface-subtle)]">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${value}%` }}
            />
          </div>
          <p className="mt-2 text-[9px] text-[var(--muted)]">
            {value === 100 ? "Upload complete" : "Please keep this tab open"}
          </p>
        </div>
      </div>
      <div className="flex justify-center">
        <MiniButton
          variant="outline"
          onClick={() =>
            setValue((current) => (current >= 100 ? 0 : current + 8))
          }
        >
          {value >= 100 ? (
            <RotateCcw className="h-3.5 w-3.5" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          {value >= 100 ? "Reset progress" : "Add progress"}
        </MiniButton>
      </div>
    </div>
  );
}

function SkeletonPreview({ detailed }: { detailed?: boolean }) {
  const [loading, setLoading] = useState(true);
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-sm flex-col justify-center gap-4",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        {loading ? (
          <div className="animate-pulse">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[var(--surface-subtle)]" />
              <div className="flex-1 space-y-2">
                <div className="h-2.5 w-2/3 rounded-full bg-[var(--surface-subtle)]" />
                <div className="h-2 w-1/3 rounded-full bg-[var(--surface-subtle)]" />
              </div>
            </div>
            {detailed && (
              <div className="mt-5 space-y-2">
                <div className="h-2.5 rounded-full bg-[var(--surface-subtle)]" />
                <div className="h-2.5 w-11/12 rounded-full bg-[var(--surface-subtle)]" />
                <div className="h-2.5 w-3/4 rounded-full bg-[var(--surface-subtle)]" />
              </div>
            )}
          </div>
        ) : (
          <div className="animate-enter">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                AN
              </span>
              <div>
                <p className="text-xs font-bold">Anisa Nuraini</p>
                <p className="mt-0.5 text-[9px] text-[var(--muted)]">
                  Product Designer
                </p>
              </div>
            </div>
            {detailed && (
              <p className="mt-4 text-[11px] leading-relaxed text-[var(--muted)]">
                Designing thoughtful digital experiences with a focus on
                accessibility and simplicity.
              </p>
            )}
          </div>
        )}
      </div>
      <div className="flex justify-center">
        <MiniButton
          variant="outline"
          onClick={() => setLoading((current) => !current)}
        >
          {loading ? "Show content" : "Show skeleton"}
        </MiniButton>
      </div>
    </div>
  );
}

function DialogPreview({ detailed }: { detailed?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <MiniButton onClick={() => setOpen(true)}>
        <Trash2 className="h-3.5 w-3.5" /> Delete project
      </MiniButton>
      {open && (
        <div
          className={cn(
            "absolute inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-[2px]",
            detailed ? "p-4" : "p-2",
          )}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            className={cn(
              "animate-enter w-full max-w-[310px] rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] shadow-2xl",
              detailed ? "p-5" : "p-3",
            )}
          >
            <div className="flex items-start justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/40">
                <Trash2 className="h-4 w-4" />
              </span>
              <button type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-[var(--muted)] hover:bg-[var(--surface-subtle)]"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3
              id="delete-dialog-title"
              className={cn("text-sm font-bold", detailed ? "mt-4" : "mt-2")}
            >
              Delete this project?
            </h3>
            {detailed && (
              <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                This action cannot be undone. All files and activity will be
                permanently removed.
              </p>
            )}
            <div
              className={cn(
                "flex justify-end gap-2",
                detailed ? "mt-5" : "mt-3",
              )}
            >
              <MiniButton variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </MiniButton>
              <MiniButton
                className="bg-red-600 text-white hover:bg-red-700"
                onClick={() => setOpen(false)}
              >
                Delete
              </MiniButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DropdownPreview({ detailed }: { detailed?: boolean }) {
  const [open, setOpen] = useState(false);
  const items = [
    { label: "Edit profile", icon: Pencil },
    { label: "Duplicate", icon: Copy },
    { label: "Settings", icon: Settings },
  ];
  return (
    <div
      className={cn(
        "relative flex w-full justify-center",
        detailed
          ? "min-h-[310px] items-start pt-12"
          : "min-h-[180px] items-start pt-5",
      )}
    >
      <div className="relative">
        <MiniButton
          variant="outline"
          onClick={() => setOpen((current) => !current)}
        >
          <MoreHorizontal className="h-4 w-4" /> Account options
          <ChevronDown className="h-3.5 w-3.5" />
        </MiniButton>
        {open && (
          <div className="absolute left-0 top-11 z-20 w-52 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-1.5 shadow-xl">
            {detailed && (
              <div className="border-b border-[var(--line)] px-3 py-2.5">
                <p className="text-[11px] font-bold">Anisa Nuraini</p>
                <p className="mt-0.5 text-[9px] text-[var(--muted)]">
                  anisa@example.com
                </p>
              </div>
            )}
            <div className="py-1">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <button type="button"
                    key={item.label}
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[11px] hover:bg-[var(--surface-subtle)]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--muted)]" />
                    {item.label}
                  </button>
                );
              })}
            </div>
            {detailed && (
              <div className="border-t border-[var(--line)] pt-1">
                <button type="button"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[11px] text-[var(--danger)] hover:bg-red-50 dark:hover:bg-red-950/20"
                >
                  <LogOut className="h-3.5 w-3.5" /> Log out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function AccordionPreview({ detailed }: { detailed?: boolean }) {
  const [open, setOpen] = useState(0);
  const items = [
    {
      title: "Is it accessible?",
      content:
        "Yes. It follows the WAI-ARIA design pattern and supports keyboard navigation.",
    },
    {
      title: "Can I customize the style?",
      content:
        "Every visual decision uses design tokens, so you can adapt it to your brand.",
    },
    {
      title: "Does it support TypeScript?",
      content:
        "Yes. Every component ships with complete type definitions and autocomplete.",
    },
  ];
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-md flex-col justify-center",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
        {items.slice(0, detailed ? 3 : 2).map((item, index) => {
          const expanded = open === index;
          return (
            <div
              key={item.title}
              className="border-b border-[var(--line)] last:border-0"
            >
              <button type="button"
                onClick={() => setOpen(expanded ? -1 : index)}
                aria-expanded={expanded}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[11px] font-semibold"
              >
                {item.title}
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition",
                    expanded && "rotate-180",
                  )}
                />
              </button>
              {expanded && (
                <p className="animate-enter px-4 pb-4 text-[10px] leading-relaxed text-[var(--muted)]">
                  {item.content}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PaginationPreview({ detailed }: { detailed?: boolean }) {
  const [page, setPage] = useState(2);
  const pages = [1, 2, 3, 4, 5];
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-5",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="flex items-center gap-1">
        <button type="button"
          onClick={() => setPage((current) => Math.max(1, current - 1))}
          disabled={page === 1}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] disabled:opacity-35"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        {pages.map((item) => (
          <button type="button"
            key={item}
            onClick={() => setPage(item)}
            className={cn(
              "h-8 min-w-8 rounded-lg px-2 text-[11px] font-semibold transition",
              page === item
                ? "bg-[var(--ink)] text-[var(--surface)]"
                : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]",
              !detailed && item > 3 && item !== page && "hidden",
            )}
          >
            {item}
          </button>
        ))}
        <button type="button"
          onClick={() => setPage((current) => Math.min(5, current + 1))}
          disabled={page === 5}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] disabled:opacity-35"
          aria-label="Next page"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
      {detailed && (
        <p className="text-[10px] text-[var(--muted)]">
          Showing page <strong className="text-[var(--ink)]">{page}</strong> of
          5 · 48 results
        </p>
      )}
    </div>
  );
}

function TooltipPreview({ detailed }: { detailed?: boolean }) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-7",
        detailed ? "min-h-[310px]" : "min-h-[180px]",
      )}
    >
      <div className="group relative">
        <div className="pointer-events-none absolute bottom-[calc(100%+9px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--ink)] px-3 py-2 text-[10px] font-medium text-[var(--surface)] opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100">
          Add to your library
          <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 bg-[var(--ink)]" />
        </div>
        <MiniButton variant="outline">
          <Plus className="h-3.5 w-3.5" /> Hover me
        </MiniButton>
      </div>
      {detailed && (
        <div className="flex items-center gap-4">
          {["Top", "Right", "Bottom"].map((position) => (
            <div key={position} className="group relative">
              <div className="pointer-events-none absolute bottom-[calc(100%+7px)] left-1/2 -translate-x-1/2 rounded-md bg-[var(--ink)] px-2 py-1 text-[9px] text-[var(--surface)] opacity-0 transition group-hover:opacity-100">
                {position}
              </div>
              <button type="button" className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-[10px] font-semibold">
                {position}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ComponentPreview({
  id,
  detailed = false,
}: {
  id: ComponentId;
  detailed?: boolean;
}) {
  switch (id) {
    case "button":
      return <ButtonPreview detailed={detailed} />;
    case "text-field":
      return <TextFieldPreview detailed={detailed} />;
    case "selection":
      return <SelectionPreview detailed={detailed} />;
    case "select":
      return <SelectPreview detailed={detailed} />;
    case "slider":
      return <SliderPreview detailed={detailed} />;
    case "card":
      return <CardPreview detailed={detailed} />;
    case "badge":
      return <BadgePreview detailed={detailed} />;
    case "avatar":
      return <AvatarPreview detailed={detailed} />;
    case "progress":
      return <ProgressPreview detailed={detailed} />;
    case "skeleton":
      return <SkeletonPreview detailed={detailed} />;
    case "tabs":
      return <TabsPreview detailed={detailed} />;
    case "mobile-nav":
      return <MobileNavPreview detailed={detailed} />;
    case "dropdown":
      return <DropdownPreview detailed={detailed} />;
    case "accordion":
      return <AccordionPreview detailed={detailed} />;
    case "pagination":
      return <PaginationPreview detailed={detailed} />;
    case "alert":
      return <AlertPreview detailed={detailed} />;
    case "dialog":
      return <DialogPreview detailed={detailed} />;
    case "tooltip":
      return <TooltipPreview detailed={detailed} />;
    case "table":
      return <TablePreview detailed={detailed} />;
    default:
      return <ExtraComponentPreview id={id} detailed={detailed} />;
  }
}

export function HeroComposition() {
  const [notifications, setNotifications] = useState(true);
  return (
    <div className="relative mx-auto w-full max-w-[480px]">
      <div className="absolute -inset-6 dot-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative rounded-[26px] border border-[var(--line)] bg-[var(--surface)] p-3 shadow-[var(--shadow)]">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--ink)] text-[var(--surface)]">
              <Layers className="h-3.5 w-3.5" />
            </div>
            <span className="text-xs font-bold">Workspace</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[var(--success-soft)] px-2 py-1 text-[9px] font-semibold text-[var(--success)]">
              All systems go
            </span>
            <MoreHorizontal className="h-4 w-4 text-[var(--muted)]" />
          </div>
        </div>
        <div className="mt-2 rounded-2xl bg-[var(--surface-subtle)] p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] text-[var(--muted)]">Monday, 24 June</p>
              <h3 className="mt-1 font-display text-xl font-bold tracking-tight">
                Release 1.0 status
              </h3>
            </div>
            <div className="flex -space-x-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--surface-subtle)] bg-violet-200 text-[9px] font-bold text-violet-800">
                RA
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--surface-subtle)] bg-amber-200 text-[9px] font-bold text-amber-800">
                DS
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--surface-subtle)] bg-[var(--ink)] text-[9px] font-bold text-[var(--surface)]">
                +4
              </span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[
              {
                label: "Components",
                value: String(componentCatalog.length),
                icon: CreditCard,
              },
              { label: "Primitives", value: "9", icon: Layers },
              { label: "Categories", value: "9", icon: User },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3"
                >
                  <Icon className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <p className="mt-2 font-display text-lg font-bold">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 truncate text-[8px] text-[var(--muted)]">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-[1.15fr_0.85fr] gap-3">
          <div className="rounded-2xl border border-[var(--line)] p-4">
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Bell className="h-4 w-4" />
              </span>
              <button type="button"
                role="switch"
                aria-checked={notifications}
                onClick={() => setNotifications((value) => !value)}
                className={cn(
                  "h-5 w-9 rounded-full p-0.5 transition",
                  notifications ? "bg-[var(--accent)]" : "bg-[var(--line)]",
                )}
              >
                <span
                  className={cn(
                    "block h-4 w-4 rounded-full bg-white transition-transform",
                    notifications && "translate-x-4",
                  )}
                />
              </button>
            </div>
            <p className="mt-4 text-xs font-bold">Focus notifications</p>
            <p className="mt-1 text-[9px] leading-relaxed text-[var(--muted)]">
              Mute non-urgent alerts.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[var(--ink)] p-4 text-[var(--surface)]">
            <Heart className="h-4 w-4" />
            <div>
              <p className="text-[10px] font-semibold">Keyboard ready</p>
              <p className="mt-1 text-[8px] opacity-60">
                Focus-visible &amp; Escape
              </p>
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[var(--line)] p-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
            <Check className="h-4 w-4" />
          </span>
          <div className="flex-1">
            <p className="text-[10px] font-bold">Design system synced</p>
            <p className="text-[9px] text-[var(--muted)]">
              All platforms are up to date
            </p>
          </div>
          <span className="font-mono text-[8px] text-[var(--muted)]">NOW</span>
        </div>
      </div>
      <div className="absolute -right-4 top-16 hidden rotate-3 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-3 py-2 shadow-lg sm:flex">
        <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
        <span className="text-[10px] font-semibold">WCAG 2.1 AA</span>
      </div>
      <div className="absolute -left-5 bottom-20 hidden -rotate-3 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-3 py-2 shadow-lg sm:flex">
        <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span className="text-[10px] font-semibold">CSS token driven</span>
      </div>
    </div>
  );
}

export { MiniButton };

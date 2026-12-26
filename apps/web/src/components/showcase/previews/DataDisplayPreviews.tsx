import { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Settings,
  Layers,
  Star,
  Tag,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { cn } from "../../../utils/cn";
import { Frame, ActionButton } from "./shared";

export function ChipPreview({ detailed }: { detailed?: boolean }) {
  const [chips, setChips] = useState(["Design system", "React", "Mobile app"]);
  const [selected, setSelected] = useState("All");
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="flex flex-col items-center gap-5">
        <div className="flex flex-wrap justify-center gap-2">
          {chips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] py-1.5 pl-3 pr-2 text-[10px] font-semibold text-[var(--accent)]"
            >
              <Tag className="h-3 w-3" />
              {chip}
              <button type="button"
                onClick={() =>
                  setChips((current) => current.filter((item) => item !== chip))
                }
                className="rounded-full p-0.5 hover:bg-[var(--accent)]/10"
                aria-label={`Remove ${chip}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
        {detailed && (
          <div className="flex flex-wrap justify-center gap-2">
            {["All", "Design", "Development", "Research"].map((item) => (
              <button type="button"
                key={item}
                onClick={() => setSelected(item)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-[10px] font-semibold",
                  selected === item
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        )}
        {chips.length === 0 && (
          <ActionButton onClick={() => setChips(["Design system", "React"])}>
            Reset chips
          </ActionButton>
        )}
      </div>
    </Frame>
  );
}

export function ListPreview({ detailed }: { detailed?: boolean }) {
  const [active, setActive] = useState("Notifications");
  const items = [
    { title: "Notifications", description: "Manage your alerts", icon: Bell },
    {
      title: "Privacy & security",
      description: "Control your data",
      icon: Settings,
    },
    {
      title: "Billing",
      description: "Plans and payment methods",
      icon: CreditCard,
    },
    {
      title: "Team members",
      description: "Manage workspace access",
      icon: Users,
    },
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
        {items.slice(0, detailed ? 4 : 3).map((item) => {
          const Icon = item.icon;
          return (
            <button type="button"
              key={item.title}
              onClick={() => setActive(item.title)}
              className={cn(
                "flex w-full items-center gap-3 border-b border-[var(--line)] px-4 py-3 text-left last:border-0 hover:bg-[var(--surface-subtle)]",
                active === item.title && "bg-[var(--accent-soft)]",
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--surface-subtle)] text-[var(--muted)]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold">
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[9px] text-[var(--muted)]">
                  {item.description}
                </span>
              </span>
              {active === item.title ? (
                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 text-[var(--muted)]" />
              )}
            </button>
          );
        })}
      </div>
    </Frame>
  );
}

export function StatCardPreview({ detailed }: { detailed?: boolean }) {
  const [period, setPeriod] = useState("30d");
  const stats = [
    {
      label: "Total revenue",
      value: period === "30d" ? "$24,500" : "$6,240",
      change: "+12.5%",
      icon: CreditCard,
    },
    {
      label: "Active users",
      value: period === "30d" ? "8,421" : "2,108",
      change: "+8.2%",
      icon: Users,
    },
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-md">
        {detailed && (
          <div className="mb-3 flex justify-end gap-1">
            {["7d", "30d"].map((item) => (
              <button type="button"
                key={item}
                onClick={() => setPeriod(item)}
                className={cn(
                  "rounded-md px-2 py-1 text-[9px] font-semibold",
                  period === item
                    ? "bg-[var(--ink)] text-[var(--surface)]"
                    : "text-[var(--muted)]",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" />
                </div>
                <p className="mt-4 text-[9px] text-[var(--muted)]">
                  {stat.label}
                </p>
                <p className="mt-1 font-display text-xl font-bold tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 flex items-center gap-1 text-[9px] font-semibold text-[var(--success)]">
                  <TrendingUp className="h-3 w-3" /> {stat.change}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}

export function TimelinePreview({ detailed }: { detailed?: boolean }) {
  const events = [
    { title: "Order placed", time: "09:30", done: true },
    { title: "Payment confirmed", time: "09:32", done: true },
    { title: "Preparing your order", time: "10:15", done: false },
    { title: "Out for delivery", time: "Pending", done: false },
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-xs">
        {events.slice(0, detailed ? 4 : 3).map((event, index, array) => (
          <div key={event.title} className="relative flex gap-3 pb-5 last:pb-0">
            {index < array.length - 1 && (
              <span
                className={cn(
                  "absolute left-[11px] top-6 h-[calc(100%-16px)] w-px",
                  event.done ? "bg-[var(--accent)]" : "bg-[var(--line)]",
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                event.done
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]",
              )}
            >
              {event.done ? (
                <Check className="h-3 w-3" />
              ) : (
                <Clock className="h-3 w-3" />
              )}
            </span>
            <div className="flex-1 pt-0.5">
              <p className="text-[11px] font-bold">{event.title}</p>
              <p className="mt-1 text-[9px] text-[var(--muted)]">
                {event.time}
              </p>
            </div>
            {detailed && event.done && (
              <span className="pt-1 text-[8px] font-semibold text-[var(--success)]">
                DONE
              </span>
            )}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function CalendarPreview({ detailed }: { detailed?: boolean }) {
  const [selected, setSelected] = useState(24);
  const events = [8, 15, 24];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto w-full max-w-sm rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold">June 2026</p>
            {detailed && (
              <p className="mt-0.5 text-[9px] text-[var(--muted)]">
                3 events this month
              </p>
            )}
          </div>
          <div className="flex gap-1">
            <ActionButton
              className="h-7 w-7 border-0 px-0"
              label="Previous month"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </ActionButton>
            <ActionButton className="h-7 w-7 border-0 px-0" label="Next month">
              <ChevronRight className="h-3.5 w-3.5" />
            </ActionButton>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[8px] font-semibold text-[var(--muted)]">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1">
          {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => (
            <button type="button"
              key={day}
              onClick={() => setSelected(day)}
              className={cn(
                "relative flex h-8 flex-col items-center justify-center rounded-lg text-[9px] font-medium hover:bg-[var(--surface-subtle)]",
                selected === day &&
                  "bg-[var(--accent)] text-[var(--accent-contrast)]",
              )}
            >
              {day}
              {events.includes(day) && (
                <span
                  className={cn(
                    "absolute bottom-1 h-1 w-1 rounded-full",
                    selected === day ? "bg-white" : "bg-[var(--accent)]",
                  )}
                />
              )}
            </button>
          ))}
        </div>
        {detailed && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--surface-subtle)] p-3">
            <CalendarDays className="h-4 w-4 text-[var(--accent)]" />
            <div>
              <p className="text-[10px] font-bold">
                {events.includes(selected)
                  ? "Design sync"
                  : "No events scheduled"}
              </p>
              <p className="mt-0.5 text-[8px] text-[var(--muted)]">
                {selected} June 2026
                {events.includes(selected) ? " · 10:00–11:00" : ""}
              </p>
            </div>
          </div>
        )}
      </div>
    </Frame>
  );
}

export function RatingPreview({ detailed }: { detailed?: boolean }) {
  const [rating, setRating] = useState(4);
  const [hover, setHover] = useState(0);
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="text-center">
        <div className="flex justify-center gap-1.5">
          {Array.from({ length: 5 }, (_, index) => index + 1).map((value) => (
            <button type="button"
              key={value}
              onMouseEnter={() => setHover(value)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(value)}
              aria-label={`Rate ${value} stars`}
              className="transition hover:scale-110"
            >
              <Star
                className={cn(
                  "h-7 w-7",
                  value <= (hover || rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-[var(--line)]",
                )}
              />
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs font-bold">{rating}.0 out of 5</p>
        {detailed && (
          <p className="mt-1 text-[10px] text-[var(--muted)]">
            Based on 128 customer reviews
          </p>
        )}
      </div>
    </Frame>
  );
}

export function CarouselPreview({ detailed }: { detailed?: boolean }) {
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      title: "Consistent design tokens",
      subtitle: "Switch themes without rewriting styles",
      icon: Layers,
      color: "bg-violet-100 text-violet-700 dark:bg-violet-950/40",
    },
    {
      title: "Shared component system",
      subtitle: "Collaborate in real time",
      icon: Users,
      color: "bg-blue-100 text-blue-700 dark:bg-blue-950/40",
    },
    {
      title: "Grow your business",
      subtitle: "Insights that drive action",
      icon: TrendingUp,
      color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40",
    },
  ];
  const current = slides[slide];
  const Icon = current.icon;
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-sm">
        <div
          className={cn("relative overflow-hidden rounded-2xl", current.color)}
        >
          <div
            className={cn(
              "flex flex-col items-center justify-center p-6 text-center",
              detailed ? "h-44" : "h-28",
            )}
          >
            <Icon className="h-6 w-6" />
            <p className="mt-3 font-display text-sm font-bold">
              {current.title}
            </p>
            {detailed && (
              <p className="mt-1 text-[10px] opacity-70">{current.subtitle}</p>
            )}
          </div>
          <button type="button"
            onClick={() =>
              setSlide(
                (current) => (current + slides.length - 1) % slides.length,
              )
            }
            className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow-sm"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button"
            onClick={() => setSlide((current) => (current + 1) % slides.length)}
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow-sm"
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex justify-center gap-1.5">
          {slides.map((item, index) => (
            <button type="button"
              key={item.title}
              onClick={() => setSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                slide === index
                  ? "w-5 bg-[var(--accent)]"
                  : "w-1.5 bg-[var(--line)]",
              )}
            />
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ChartPreview({ detailed }: { detailed?: boolean }) {
  const [type, setType] = useState<"area" | "bar" | "donut">("area");
  const bars = [42, 68, 51, 82, 64, 92, 76];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] text-[var(--muted)]">Revenue overview</p>
            <p className="mt-1 font-display text-lg font-bold">$48,290</p>
          </div>
          {detailed && (
            <div className="flex rounded-lg bg-[var(--surface-subtle)] p-1">
              {["area", "bar", "donut"].map((item) => (
                <button type="button"
                  key={item}
                  onClick={() => setType(item as "area" | "bar" | "donut")}
                  className={cn(
                    "rounded-md px-2 py-1 text-[8px] font-semibold capitalize",
                    type === item && "bg-[var(--surface)] shadow-sm",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={cn("mt-4", detailed ? "h-36" : "h-24")}>
          {type === "area" && (
            <svg
              viewBox="0 0 320 120"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--accent)"
                    stopOpacity="0.28"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              <path
                d="M0,96 C35,88 42,55 80,64 C120,74 128,30 166,42 C205,54 218,16 254,28 C282,37 298,12 320,8 L320,120 L0,120 Z"
                fill="url(#chart-fill)"
              />
              <path
                d="M0,96 C35,88 42,55 80,64 C120,74 128,30 166,42 C205,54 218,16 254,28 C282,37 298,12 320,8"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          )}
          {type === "bar" && (
            <div className="flex h-full items-end gap-2 border-b border-[var(--line)]">
              {bars.map((height, index) => (
                <div key={index} className="flex h-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-md bg-[var(--accent)] opacity-80 transition hover:opacity-100"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
          )}
          {type === "donut" && (
            <div className="flex h-full items-center justify-center gap-6">
              <div
                className="relative h-24 w-24 rounded-full"
                style={{
                  background:
                    "conic-gradient(var(--accent) 0 48%, #72d6a0 48% 78%, #e8bd62 78% 100%)",
                }}
              >
                <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-[var(--surface)]">
                  <span className="font-display text-sm font-bold">48%</span>
                  <span className="text-[7px] text-[var(--muted)]">Direct</span>
                </div>
              </div>
              <div className="space-y-2 text-[9px]">
                <p className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />{" "}
                  Direct · 48%
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#72d6a0]" /> Organic
                  · 30%
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#e8bd62]" />{" "}
                  Referral · 22%
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between text-[8px] text-[var(--muted)]">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </div>
    </Frame>
  );
}


export function DiffViewerPreview({ detailed }: { detailed?: boolean }) {
  const lines = [
    { type: "same", content: "const theme = {" },
    { type: "removed", content: "  accent: '#2563eb'," },
    { type: "added", content: "  accent: '#1d4ed8'," },
    { type: "added", content: "  accentContrast: '#ffffff'," },
    { type: "same", content: "};" },
  ];

  return (
    <Frame detailed={detailed}>
      <div className="mx-auto max-w-md overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-2">
          <span className="font-mono text-[9px] text-[var(--muted)]">
            tokens.css
          </span>
          <div className="flex items-center gap-2 font-mono text-[9px]">
            <span className="text-[var(--success)]">+2</span>
            <span className="text-[var(--danger)]">-1</span>
          </div>
        </div>
        <div className="divide-y divide-[var(--line)]">
          {lines.map((line, index) => (
            <div
              key={index}
              className={cn(
                "flex gap-2 px-3 py-1.5 font-mono text-[10px]",
                line.type === "added" &&
                  "bg-[var(--success-soft)] text-[var(--success)]",
                line.type === "removed" &&
                  "bg-red-500/10 text-[var(--danger)]",
                line.type === "same" && "text-[var(--muted)]",
              )}
            >
              <span className="w-3 shrink-0 select-none opacity-60">
                {index + 1}
              </span>
              <span className="truncate">{line.content}</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

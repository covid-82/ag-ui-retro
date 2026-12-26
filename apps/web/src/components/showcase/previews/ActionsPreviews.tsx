import { useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  Bell,
  Bold,
  ExternalLink,
  Italic,
  MoreHorizontal,
  Plus,
  Search,
  Trash2,
  Underline,
} from "lucide-react";
import { Frame, ActionButton } from "./shared";

export function IconButtonPreview({ detailed }: { detailed?: boolean }) {
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-sm">
          <ActionButton label="Add item" className="w-8 border-0 px-0">
            <Plus className="h-4 w-4" />
          </ActionButton>
          <ActionButton label="Search" className="w-8 border-0 px-0">
            <Search className="h-4 w-4" />
          </ActionButton>
          <ActionButton
            label="Notifications"
            className="relative w-8 border-0 px-0"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[var(--danger)]" />
          </ActionButton>
          <ActionButton label="More options" className="w-8 border-0 px-0">
            <MoreHorizontal className="h-4 w-4" />
          </ActionButton>
        </div>
        {detailed && (
          <div className="flex items-center gap-3">
            <ActionButton className="h-7 w-7 px-0" label="Small add">
              <Plus className="h-3 w-3" />
            </ActionButton>
            <ActionButton
              className="h-10 w-10 bg-[var(--ink)] px-0 text-[var(--surface)]"
              label="Large add"
            >
              <Plus className="h-4 w-4" />
            </ActionButton>
            <ActionButton className="border-0 bg-red-50 px-3 text-red-600 dark:bg-red-950/30">
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </ActionButton>
          </div>
        )}
      </div>
    </Frame>
  );
}

export function LinkPreview({ detailed }: { detailed?: boolean }) {
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-sm text-center">
        <p className="text-sm leading-7 text-[var(--muted)]">
          Build better interfaces with{" "}
          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            className="font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-4 hover:decoration-[var(--accent)]"
          >
            thoughtful foundations
          </a>{" "}
          and reusable patterns.
        </p>
        {detailed && (
          <div className="mt-5 flex flex-col items-center gap-3 text-xs">
            <a
              href="#"
              onClick={(event) => event.preventDefault()}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] hover:underline"
            >
              Explore the documentation <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              onClick={(event) => event.preventDefault()}
              className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--ink)]"
            >
              View on GitHub <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>
    </Frame>
  );
}

export function ToggleGroupPreview({ detailed }: { detailed?: boolean }) {
  const [formats, setFormats] = useState<string[]>(["bold"]);
  const [align, setAlign] = useState("left");
  const toggle = (value: string) =>
    setFormats((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  const formatButtons = [
    { value: "bold", icon: Bold },
    { value: "italic", icon: Italic },
    { value: "underline", icon: Underline },
  ];
  const alignItems = [
    { value: "left", icon: AlignLeft },
    { value: "center", icon: AlignCenter },
    { value: "right", icon: AlignRight },
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1">
          {formatButtons.map((item) => {
            const Icon = item.icon;
            return (
              <ActionButton
                key={item.value}
                label={`Toggle ${item.value}`}
                active={formats.includes(item.value)}
                onClick={() => toggle(item.value)}
                className="w-9 border-0 px-0"
              >
                <Icon className="h-4 w-4" />
              </ActionButton>
            );
          })}
        </div>
        {detailed && (
          <div className="flex gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1">
            {alignItems.map((item) => {
              const Icon = item.icon;
              return (
                <ActionButton
                  key={item.value}
                  label={`Align ${item.value}`}
                  active={align === item.value}
                  onClick={() => setAlign(item.value)}
                  className="w-9 border-0 px-0"
                >
                  <Icon className="h-4 w-4" />
                </ActionButton>
              );
            })}
          </div>
        )}
        <p className="text-[10px] text-[var(--muted)]">
          {formats.length ? formats.join(" + ") : "No formatting"}
          {detailed && ` · Align ${align}`}
        </p>
      </div>
    </Frame>
  );
}


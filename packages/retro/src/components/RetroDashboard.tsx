import { useState, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { GlossyButton } from "./GlossyButton";

export interface RetroStatCardProps {
  label: string;
  value: ReactNode;
  delta?: string;
  tone?: "up" | "down" | "neutral";
  className?: string;
}

export function RetroStatCard({
  label,
  value,
  delta,
  tone = "neutral",
  className,
}: RetroStatCardProps) {
  const deltaColor =
    tone === "up"
      ? "bg-[#dcfce7] text-[#14532d] border-[#15803d]"
      : tone === "down"
        ? "bg-[#fee2e2] text-[#7f1d1d] border-[#b91c1c]"
        : "bg-[#fef3c7] text-[#451a03] border-[#d97706]";

  return (
    <div className={cn("retro-cream-card rounded-[6px] p-3.5", className)}>
      <p className="text-[11px] font-bold uppercase tracking-wide text-[#475569]">{label}</p>
      <div className="mt-1.5 flex flex-wrap items-end justify-between gap-2">
        <span className="font-mono text-xl font-bold text-[#0f172a]">{value}</span>
        {delta && (
          <span className={cn("rounded-[3px] border px-1.5 py-0.5 text-[10px] font-bold", deltaColor)}>
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}

export interface RetroTableColumn<T> {
  key: keyof T & string;
  header: string;
  align?: "left" | "right";
  render?: (row: T) => ReactNode;
}

export function RetroTable<T extends { id: string | number }>({
  columns,
  data,
  className,
}: {
  columns: RetroTableColumn<T>[];
  data: T[];
  className?: string;
}) {
  return (
    <div className={cn("retro-box", className)}>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-xs">
          <thead>
            <tr className="retro-gloss-bar">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-3 py-2 font-bold whitespace-nowrap",
                    col.align === "right" && "text-right",
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr
                key={row.id}
                className={cn(
                  "border-b border-[#cbd5e1] last:border-b-0 hover:bg-[#e0f2fe]",
                  idx % 2 === 1 ? "bg-[#f8fafc]" : "bg-white",
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "px-3 py-2 text-[#0f172a]",
                      col.align === "right" && "text-right font-mono",
                    )}
                  >
                    {col.render ? col.render(row) : String(row[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RetroPagination({
  page,
  totalPages,
  onPageChange,
  className,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav aria-label="Pagination" className={cn("flex flex-wrap items-center gap-1.5", className)}>
      <GlossyButton
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Prev
      </GlossyButton>
      {pages.map((p) => (
        <GlossyButton
          key={p}
          size="sm"
          variant={p === page ? "primary" : "default"}
          aria-current={p === page ? "page" : undefined}
          onClick={() => onPageChange(p)}
        >
          {p}
        </GlossyButton>
      ))}
      <GlossyButton
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </GlossyButton>
    </nav>
  );
}

export function RetroBarChart({
  data,
  className,
}: {
  data: { label: string; value: number }[];
  className?: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div
      className={cn(
        "flex h-40 items-end justify-around gap-2 rounded-[4px] border-2 border-[#94a3b8] bg-[#fffdf0] px-3 pb-2 pt-4",
        className,
      )}
      style={{ borderStyle: "inset" }}
    >
      {data.map((item) => {
        const pct = Math.max(8, Math.round((item.value / max) * 100));
        return (
          <div key={item.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span className="font-mono text-[10px] font-bold text-[#0f172a]">{item.value}</span>
            <div
              className="retro-gloss-bar w-full max-w-[36px] rounded-t-[3px] border border-[#075985]"
              style={{ height: `${pct}%` }}
            />
            <span className="text-[10px] font-bold text-[#475569]">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function RetroTimeline({
  items,
  className,
}: {
  items: { time: string; title: string; detail?: string }[];
  className?: string;
}) {
  return (
    <ol className={cn("space-y-2.5 border-l-2 border-dashed border-[#c9b458] pl-4", className)}>
      {items.map((item) => (
        <li key={`${item.time}-${item.title}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[22px] top-1 h-2.5 w-2.5 rounded-full border border-[#075985] bg-[#0ea5e9]"
          />
          <p className="font-mono text-[10px] font-bold text-[#0369a1]">{item.time}</p>
          <p className="text-xs font-bold text-[#0f172a]">{item.title}</p>
          {item.detail && <p className="text-[11px] text-[#475569]">{item.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

export function RetroAvatar({
  initials,
  src,
  alt,
  status,
  className,
}: {
  initials: string;
  src?: string;
  alt?: string;
  status?: "online" | "offline";
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border-2 border-[#075985] bg-[#e0f2fe] font-mono text-xs font-bold text-[#0c4a6e]", className)}>
      {src ? (
        <img
          src={src}
          alt={alt ?? initials}
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-[2px] object-cover"
        />
      ) : (
        initials
      )}
      {status && (
        <span
          aria-label={status}
          className={cn(
            "absolute -bottom-1 -right-1 z-10 h-3 w-3 rounded-full border border-[#0f172a]",
            status === "online" ? "bg-[#00ff66]" : "bg-[#94a3b8]",
          )}
        />
      )}
    </span>
  );
}

export function RetroAvatarGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {children}
    </div>
  );
}

export function RetroImage({
  src,
  alt,
  aspect = "16 / 9",
  caption,
  className,
}: {
  src: string;
  alt: string;
  aspect?: string;
  caption?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={cn("retro-box bg-[#fffdf0] p-1.5", className)}>
      <div
        className="relative w-full overflow-hidden rounded-[3px] border border-[#94a3b8] bg-[#e0f2fe]"
        style={{ aspectRatio: aspect }}
      >
        {failed ? (
          <div className="flex h-full w-full items-center justify-center font-mono text-xs font-bold text-[#475569]">
            [IMAGE UNAVAILABLE]
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      {caption && (
        <figcaption className="px-1 pt-1.5 text-[11px] font-bold text-[#475569]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function RetroCodeBlock({
  code,
  title = "CODE",
  className,
}: {
  code: string;
  title?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={cn("retro-box overflow-hidden", className)}>
      <div className="retro-gloss-bar flex items-center justify-between px-3 py-1.5 text-[11px] font-bold">
        <span>{title}</span>
        <GlossyButton size="sm" onClick={copy} className="px-2 py-0.5 text-[10px]">
          {copied ? "Copied!" : "Copy"}
        </GlossyButton>
      </div>
      <pre className="retro-led overflow-x-auto p-3 text-[11px] leading-relaxed" style={{ letterSpacing: 0 }}>
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}

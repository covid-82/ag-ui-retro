import { CopyButton } from "./Button";

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  dark?: boolean;
}

export function CodeBlock({
  code,
  filename = "Example.tsx",
  language = "tsx",
  dark = true,
}: CodeBlockProps) {
  const lines = code.trim().split("\n");
  return (
    <div
      className={`overflow-hidden rounded-2xl border ${dark ? "border-white/10 bg-[var(--code)] text-slate-300" : "border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink)]"}`}
    >
      <div
        className={`flex h-11 items-center justify-between border-b px-4 ${dark ? "border-white/10" : "border-[var(--line)]"}`}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff7b72]" />
            <span className="h-2 w-2 rounded-full bg-[#f2cc60]" />
            <span className="h-2 w-2 rounded-full bg-[#56d364]" />
          </div>
          <span
            className={`font-mono text-[11px] ${dark ? "text-slate-500" : "text-[var(--muted)]"}`}
          >
            {filename}
          </span>
        </div>
        <CopyButton
          value={code}
          label="Copy"
          className={
            dark
              ? "border-white/10 bg-white/5 text-slate-400 hover:text-white"
              : ""
          }
        />
      </div>
      <pre className="code-scroll overflow-x-auto p-5 text-[12.5px] leading-6">
        <code className="font-mono">
          {lines.map((line, index) => (
            <span key={index} className="table-row">
              <span
                className={`table-cell select-none pr-5 text-right text-[10px] ${dark ? "text-slate-600" : "text-[var(--muted)]"}`}
              >
                {index + 1}
              </span>
              <span className="table-cell whitespace-pre">{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
      <span className="sr-only">{language} code example</span>
    </div>
  );
}

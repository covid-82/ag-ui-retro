import { useId, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { GlossyButton } from "./GlossyButton";

export function RetroCheckbox({
  label,
  checked,
  onChange,
  disabled,
  className,
}: {
  label: ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[#0f172a]",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="h-4 w-4 accent-[#0369a1]"
      />
      <span>{label}</span>
    </label>
  );
}

export function RetroRadio({
  label,
  name,
  value,
  checked,
  onChange,
  disabled,
  className,
}: {
  label: ReactNode;
  name: string;
  value: string;
  checked?: boolean;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[#0f172a]",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange?.(value)}
        className="h-4 w-4 accent-[#0369a1]"
      />
      <span>{label}</span>
    </label>
  );
}

export function RetroSwitch({
  label,
  checked,
  onChange,
  className,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 cursor-pointer items-center rounded-[4px] border-2 p-0.5 transition",
          checked
            ? "border-[#075985] bg-[#0284c7]"
            : "border-[#64748b] bg-[#cbd5e1]",
        )}
        style={{ borderStyle: "inset" }}
      >
        <span
          className={cn(
            "h-4 w-4 rounded-[2px] border border-[#475569] bg-white shadow transition-transform",
            checked && "translate-x-5",
          )}
        />
      </button>
      <span className="text-xs font-bold text-[#0f172a]">{label}</span>
    </div>
  );
}

export function RetroNumberInput({
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
  label,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      {label && <span className="mr-1 text-xs font-bold text-[#0f172a]">{label}</span>}
      <GlossyButton
        size="sm"
        aria-label="Decrease value"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - step))}
      >
        -
      </GlossyButton>
      <output className="retro-field min-w-[44px] rounded-[4px] px-2 py-1 text-center font-mono text-xs font-bold">
        {value}
      </output>
      <GlossyButton
        size="sm"
        aria-label="Increase value"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + step))}
      >
        +
      </GlossyButton>
    </div>
  );
}

export function RetroFileUpload({
  accept,
  multiple = false,
  onFilesChange,
  className,
}: {
  accept?: string;
  multiple?: boolean;
  onFilesChange?: (files: File[]) => void;
  className?: string;
}) {
  const [files, setFiles] = useState<string[]>([]);
  const id = useId();

  return (
    <div className={cn("retro-cream-card rounded-[6px] p-4 text-center", className)}>
      <input
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        onChange={(e) => {
          const list = Array.from(e.target.files ?? []);
          setFiles(list.map((f) => f.name));
          onFilesChange?.(list);
        }}
      />
      <label
        htmlFor={id}
        className="retro-btn inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-bold"
      >
        Choose File{multiple ? "s" : ""}
      </label>
      <p className="mt-2 text-[11px] text-[#475569]">
        {files.length > 0 ? files.join(", ") : "No file selected"}
      </p>
    </div>
  );
}

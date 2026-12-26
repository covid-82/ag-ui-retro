import { useState } from "react";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  File,
  Info,
  Mail,
  Minus,
  Plus,
  Search,
  Send,
  X,
} from "lucide-react";
import { cn } from "../../../utils/cn";
import { Frame, ActionButton } from "./shared";

export function TextareaPreview({ detailed }: { detailed?: boolean }) {
  const [value, setValue] = useState(
    "Designing thoughtful digital experiences with a focus on simplicity.",
  );
  return (
    <Frame detailed={detailed} className="items-center">
      <label className="mx-auto block max-w-sm">
        <span className="mb-1.5 block text-xs font-semibold">Bio</span>
        <textarea
          value={value}
          maxLength={200}
          onChange={(event) => setValue(event.target.value)}
          rows={detailed ? 4 : 3}
          className="w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 text-xs leading-relaxed outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
        />
        <span className="mt-1.5 flex justify-between text-[10px] text-[var(--muted)]">
          <span>{detailed && "Tell us a little about yourself."}</span>
          <span className="font-mono">{value.length}/200</span>
        </span>
      </label>
    </Frame>
  );
}

export function ComboboxPreview({ detailed }: { detailed?: boolean }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("Anisa Nuraini");
  const [open, setOpen] = useState(false);
  const people = [
    "Anisa Nuraini",
    "Bima Rahadian",
    "Citra Salma",
    "Dimas Wicaksono",
  ];
  const filtered = people.filter((person) =>
    person.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Frame detailed={detailed} className="items-start justify-center pt-12">
      <div className="relative mx-auto max-w-xs">
        <label className="mb-1.5 block text-xs font-semibold">Assignee</label>
        <div className="flex h-10 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 focus-within:border-[var(--accent)]">
          <Search className="h-4 w-4 text-[var(--muted)]" />
          <input
            value={open ? query : selected}
            onFocus={() => {
              setOpen(true);
              setQuery("");
            }}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search people..."
            className="min-w-0 flex-1 bg-transparent text-xs outline-none"
          />
          <ChevronDown className="h-4 w-4 text-[var(--muted)]" />
        </div>
        {open && (
          <div className="absolute inset-x-0 top-[68px] z-20 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-1.5 shadow-xl">
            {filtered.map((person) => (
              <button type="button"
                key={person}
                onClick={() => {
                  setSelected(person);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[11px] hover:bg-[var(--surface-subtle)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[8px] font-bold text-[var(--accent)]">
                  {person
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                {person}
                {selected === person && (
                  <Check className="ml-auto h-3.5 w-3.5 text-[var(--accent)]" />
                )}
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="px-3 py-5 text-center text-[10px] text-[var(--muted)]">
                No people found
              </p>
            )}
          </div>
        )}
        {detailed && !open && (
          <p className="mt-2 text-[10px] text-[var(--muted)]">
            Type to search from workspace members.
          </p>
        )}
      </div>
    </Frame>
  );
}

export function MultiSelectPreview({ detailed }: { detailed?: boolean }) {
  const options = ["Design", "React", "TypeScript", "Research", "Mobile"];
  const [values, setValues] = useState(["Design", "React"]);
  const [open, setOpen] = useState(false);
  const toggle = (value: string) =>
    setValues((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  return (
    <Frame detailed={detailed} className="items-start justify-center pt-10">
      <div className="relative mx-auto max-w-sm">
        <label className="mb-1.5 block text-xs font-semibold">Skills</label>
        <button type="button"
          onClick={() => setOpen((current) => !current)}
          className="flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-2.5 py-2 text-left"
        >
          {values.map((value) => (
            <span
              key={value}
              className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-soft)] px-2 py-1 text-[9px] font-semibold text-[var(--accent)]"
            >
              {value}
              <X
                className="h-2.5 w-2.5 cursor-pointer"
                onClick={(event) => {
                  event.stopPropagation();
                  toggle(value);
                }}
              />
            </span>
          ))}
          {values.length === 0 && (
            <span className="text-[11px] text-[var(--muted)]">
              Select skills...
            </span>
          )}
          <ChevronDown className="ml-auto h-3.5 w-3.5 text-[var(--muted)]" />
        </button>
        {open && (
          <div className="absolute inset-x-0 top-[68px] z-20 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-1.5 shadow-xl">
            {options.map((option) => (
              <button type="button"
                key={option}
                onClick={() => toggle(option)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[11px] hover:bg-[var(--surface-subtle)]"
              >
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded border",
                    values.includes(option)
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                      : "border-[var(--line)]",
                  )}
                >
                  {values.includes(option) && <Check className="h-3 w-3" />}
                </span>
                {option}
              </button>
            ))}
          </div>
        )}
        {detailed && (
          <p className="mt-2 text-[10px] text-[var(--muted)]">
            {values.length} skills selected · Select as many as you need
          </p>
        )}
      </div>
    </Frame>
  );
}

export function NumberInputPreview({ detailed }: { detailed?: boolean }) {
  const [value, setValue] = useState(2);
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-[220px]">
        <label className="mb-1.5 block text-xs font-semibold">Quantity</label>
        <div className="flex h-11 items-center rounded-xl border border-[var(--line)] bg-[var(--surface)]">
          <button type="button"
            onClick={() => setValue((current) => Math.max(1, current - 1))}
            className="flex h-full w-11 items-center justify-center text-[var(--muted)] hover:text-[var(--ink)]"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <input
            type="number"
            value={value}
            min={1}
            max={10}
            onChange={(event) =>
              setValue(
                Math.min(10, Math.max(1, Number(event.target.value) || 1)),
              )
            }
            className="h-full min-w-0 flex-1 border-x border-[var(--line)] bg-transparent text-center text-sm font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button type="button"
            onClick={() => setValue((current) => Math.min(10, current + 1))}
            className="flex h-full w-11 items-center justify-center text-[var(--muted)] hover:text-[var(--ink)]"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        {detailed && (
          <p className="mt-2 text-center text-[10px] text-[var(--muted)]">
            Minimum 1 · Maximum 10 items
          </p>
        )}
      </div>
    </Frame>
  );
}

export function OtpInputPreview({ detailed }: { detailed?: boolean }) {
  const [digits, setDigits] = useState(["4", "8", "", "", "", ""]);
  const update = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setDigits((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? digit : item)),
    );
    if (digit && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="text-center">
        <p className="text-xs font-semibold">Enter verification code</p>
        <div className="mt-4 flex justify-center gap-2">
          {digits.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              value={digit}
              inputMode="numeric"
              maxLength={1}
              aria-label={`Digit ${index + 1}`}
              onChange={(event) => update(index, event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !digit && index > 0) {
                  document.getElementById(`otp-${index - 1}`)?.focus();
                }
              }}
              className={cn(
                "h-11 w-9 rounded-xl border bg-[var(--surface)] text-center font-mono text-base font-bold outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]",
                digit ? "border-[var(--accent)]" : "border-[var(--line)]",
              )}
            />
          ))}
        </div>
        {detailed && (
          <p className="mt-4 text-[10px] text-[var(--muted)]">
            {digits.every(Boolean) ? (
              <span className="font-semibold text-[var(--success)]">
                Code complete · Ready to verify
              </span>
            ) : (
              "We sent a 6-digit code to your email."
            )}
          </p>
        )}
      </div>
    </Frame>
  );
}

export function FileUploadPreview({ detailed }: { detailed?: boolean }) {
  const [files, setFiles] = useState<string[]>(["brand-guidelines.pdf"]);
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-sm">
        <label
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            setFiles(
              Array.from(event.dataTransfer.files).map((file) => file.name),
            );
          }}
          className="flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-[var(--muted)] bg-[var(--surface)] px-4 py-6 text-center transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <CloudUpload className="h-4 w-4" />
          </span>
          <span className="mt-3 text-[11px] font-bold">
            Drop files here or{" "}
            <span className="text-[var(--accent)]">browse</span>
          </span>
          <span className="mt-1 text-[9px] text-[var(--muted)]">
            PNG, JPG or PDF · Max 5 MB
          </span>
          <input
            type="file"
            multiple
            className="hidden"
            onChange={(event) =>
              setFiles(
                Array.from(event.target.files ?? []).map((file) => file.name),
              )
            }
          />
        </label>
        <div className="mt-3 space-y-2">
          {files.slice(0, detailed ? 3 : 1).map((file) => (
            <div
              key={file}
              className="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2.5"
            >
              <File className="h-4 w-4 text-[var(--accent)]" />
              <span className="min-w-0 flex-1 truncate text-[10px] font-semibold">
                {file}
              </span>
              <button type="button"
                onClick={() =>
                  setFiles((current) => current.filter((item) => item !== file))
                }
                aria-label={`Remove ${file}`}
              >
                <X className="h-3.5 w-3.5 text-[var(--muted)]" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function DatePickerPreview({ detailed }: { detailed?: boolean }) {
  const [date, setDate] = useState(24);
  const [open, setOpen] = useState(false);
  return (
    <Frame detailed={detailed} className="items-start justify-center pt-12">
      <div className="relative mx-auto max-w-[260px]">
        <label className="mb-1.5 block text-xs font-semibold">Start date</label>
        <button type="button"
          onClick={() => setOpen((current) => !current)}
          className="flex h-10 w-full items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-xs"
        >
          {date} June 2026
          <CalendarDays className="h-4 w-4 text-[var(--muted)]" />
        </button>
        {open && (
          <div className="absolute inset-x-0 top-[68px] z-20 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-3 shadow-xl">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold">June 2026</p>
              <div className="flex gap-1">
                <button type="button" className="rounded-md p-1 hover:bg-[var(--surface-subtle)]">
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button type="button" className="rounded-md p-1 hover:bg-[var(--surface-subtle)]">
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[8px] font-semibold text-[var(--muted)]">
              {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                <span key={`${day}-${index}`}>{day}</span>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {Array.from({ length: 30 }, (_, index) => index + 1).map(
                (day) => (
                  <button type="button"
                    key={day}
                    onClick={() => {
                      setDate(day);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex h-7 items-center justify-center rounded-lg text-[9px] font-medium hover:bg-[var(--surface-subtle)]",
                      date === day &&
                        "bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent)]",
                    )}
                  >
                    {day}
                  </button>
                ),
              )}
            </div>
          </div>
        )}
        {detailed && !open && (
          <p className="mt-2 text-[10px] text-[var(--muted)]">
            Select a date from the calendar.
          </p>
        )}
      </div>
    </Frame>
  );
}

export function TimePickerPreview({ detailed }: { detailed?: boolean }) {
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(30);
  const [period, setPeriod] = useState("AM");
  const adjustMinute = (amount: number) =>
    setMinute((current) => (current + amount + 60) % 60);
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-[260px]">
        <label className="mb-1.5 block text-xs font-semibold">
          Meeting time
        </label>
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <div className="text-center">
            <button type="button"
              onClick={() => setHour((current) => (current % 12) + 1)}
              className="block w-full rounded-md px-3 py-1 text-[10px] text-[var(--muted)] hover:bg-[var(--surface-subtle)]"
            >
              <ChevronLeft className="mx-auto h-3.5 w-3.5 rotate-90" />
            </button>
            <span className="block py-1 font-mono text-2xl font-bold">
              {String(hour).padStart(2, "0")}
            </span>
            <button type="button"
              onClick={() => setHour((current) => ((current + 10) % 12) + 1)}
              className="block w-full rounded-md px-3 py-1 text-[10px] text-[var(--muted)] hover:bg-[var(--surface-subtle)]"
            >
              <ChevronLeft className="mx-auto h-3.5 w-3.5 -rotate-90" />
            </button>
          </div>
          <span className="font-mono text-2xl font-bold text-[var(--muted)]">
            :
          </span>
          <div className="text-center">
            <button type="button"
              onClick={() => adjustMinute(15)}
              className="block w-full rounded-md px-3 py-1 text-[10px] text-[var(--muted)] hover:bg-[var(--surface-subtle)]"
            >
              <ChevronLeft className="mx-auto h-3.5 w-3.5 rotate-90" />
            </button>
            <span className="block py-1 font-mono text-2xl font-bold">
              {String(minute).padStart(2, "0")}
            </span>
            <button type="button"
              onClick={() => adjustMinute(-15)}
              className="block w-full rounded-md px-3 py-1 text-[10px] text-[var(--muted)] hover:bg-[var(--surface-subtle)]"
            >
              <ChevronLeft className="mx-auto h-3.5 w-3.5 -rotate-90" />
            </button>
          </div>
          <button type="button"
            onClick={() =>
              setPeriod((current) => (current === "AM" ? "PM" : "AM"))
            }
            className="ml-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-2 font-mono text-[10px] font-bold text-[var(--accent)]"
          >
            {period}
          </button>
        </div>
        {detailed && (
          <p className="mt-2 text-center text-[10px] text-[var(--muted)]">
            15-minute intervals · Asia/Jakarta
          </p>
        )}
      </div>
    </Frame>
  );
}

export function FormPreview({ detailed }: { detailed?: boolean }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && !email.includes("@");
  return (
    <Frame detailed={detailed} className="items-center">
      <form
        className="mx-auto max-w-xs"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <label className="mb-1.5 block text-xs font-semibold">
          Email address <span className="text-[var(--danger)]">*</span>
        </label>
        <div
          className={cn(
            "flex h-10 items-center gap-2 rounded-xl border bg-[var(--surface)] px-3",
            error ? "border-[var(--danger)]" : "border-[var(--line)]",
          )}
        >
          <Mail className="h-4 w-4 text-[var(--muted)]" />
          <input
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubmitted(false);
            }}
            placeholder="you@example.com"
            className="min-w-0 flex-1 bg-transparent text-xs outline-none"
          />
        </div>
        {error && (
          <p className="mt-1.5 flex items-center gap-1 text-[10px] text-[var(--danger)]">
            <Info className="h-3 w-3" /> Please enter a valid email address.
          </p>
        )}
        {submitted && !error && (
          <p className="mt-1.5 flex items-center gap-1 text-[10px] text-[var(--success)]">
            <CheckCircle2 className="h-3 w-3" /> Form submitted successfully.
          </p>
        )}
        {detailed && !error && !submitted && (
          <p className="mt-1.5 text-[10px] text-[var(--muted)]">
            We’ll send a confirmation to this address.
          </p>
        )}
        <ActionButton className="mt-4 w-full bg-[var(--ink)] text-[var(--surface)]">
          <Send className="h-3.5 w-3.5" /> Create account
        </ActionButton>
      </form>
    </Frame>
  );
}


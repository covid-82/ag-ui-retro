import { Logo } from "./Header";

export function Footer({ navigate }: { navigate: (path: string) => void }) {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-2">
          <Logo onClick={() => navigate("/")} />
          <p className="text-xs text-[var(--muted)]">
            React · TypeScript · Tailwind CSS
          </p>
        </div>
        <nav
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[var(--muted)]"
          aria-label="Footer navigation"
        >
          <button
            type="button"
            onClick={() => navigate("/components/button")}
            className="hover:text-[var(--ink)]"
          >
            Components
          </button>
          <button
            type="button"
            onClick={() => navigate("/docs")}
            className="hover:text-[var(--ink)]"
          >
            Documentation
          </button>
          <button
            type="button"
            onClick={() => navigate("/audit")}
            className="hover:text-[var(--ink)]"
          >
            Coverage audit
          </button>
          <span className="text-[var(--muted)]">© 2026 AG UI Retro · Used on cv.adgzmn.biz.id</span>
        </nav>
      </div>
    </footer>
  );
}

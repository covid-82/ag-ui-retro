import { AmberBadge } from "@covid-82/ag-ui-retro";

export function Footer({ navigate }: { navigate: (path: string) => void }) {
  return (
    <footer className="retro-gloss-bar flex flex-col gap-4 border-t-2 border-[#075985] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div className="flex flex-wrap items-center gap-2.5 text-xs">
        <span className="font-display font-bold text-white">© 2026 AG UI Retro</span>
        <AmberBadge>MIT License</AmberBadge>
      </div>
      <nav
        className="flex flex-wrap items-center gap-4 text-xs font-bold text-white"
        aria-label="Footer navigation"
      >
        <button
          type="button"
          onClick={() => navigate("/components/button")}
          className="cursor-pointer underline hover:text-[#fde047]"
        >
          Components
        </button>
        <button
          type="button"
          onClick={() => navigate("/docs")}
          className="cursor-pointer underline hover:text-[#fde047]"
        >
          Docs
        </button>
        <button
          type="button"
          onClick={() => navigate("/audit")}
          className="cursor-pointer underline hover:text-[#fde047]"
        >
          Audit
        </button>
        <a
          href="https://github.com/covid-82/ag-ui-retro"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-[#fde047]"
        >
          GitHub
        </a>
        <a
          href="https://github.com/covid-82/ag-ui"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-[#fde047]"
        >
          ag-ui
        </a>
      </nav>
    </footer>
  );
}

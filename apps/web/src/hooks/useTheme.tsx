import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  accentStorageKey,
  defaultAccent,
  isAccent,
  type Accent,
} from "../theme/accents";
import { safeGetItem, safeSetItem } from "../utils/storage";

interface ThemeContextValue {
  dark: boolean;
  accent: Accent;
  toggleTheme: () => void;
  setAccent: (accent: Accent) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(() => {
    const saved = safeGetItem("ag-ui-theme");
    return saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [accent, setAccent] = useState<Accent>(() => {
    const saved = safeGetItem(accentStorageKey);
    return isAccent(saved) ? saved : defaultAccent;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#111310" : "#f7f8f5");
    safeSetItem("ag-ui-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    safeSetItem(accentStorageKey, accent);
  }, [accent]);

  const value = useMemo(
    () => ({
      dark,
      accent,
      toggleTheme: () => setDark((current) => !current),
      setAccent,
    }),
    [accent, dark],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}

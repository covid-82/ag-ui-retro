import { lazy, Suspense } from "react";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { SkipLink } from "./components/ui/SkipLink";
import { useAppRoute } from "./hooks/useAppRoute";
import { useTheme } from "./hooks/useTheme";
import { ShowcasePage } from "./pages/ShowcasePage";

const ComponentsPage = lazy(() =>
  import("./pages/ComponentsPage").then((m) => ({ default: m.ComponentsPage })),
);
const DocsPage = lazy(() =>
  import("./pages/DocsPage").then((m) => ({ default: m.DocsPage })),
);
const AuditPage = lazy(() =>
  import("./pages/AuditPage").then((m) => ({ default: m.AuditPage })),
);

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
    </div>
  );
}

export default function App() {
  const { route, navigate } = useAppRoute();
  const { dark, accent, toggleTheme, setAccent } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--ink)]">
      <SkipLink targetId="main-content" />
      <Header
        route={route}
        navigate={navigate}
        dark={dark}
        accent={accent}
        setAccent={setAccent}
        toggleTheme={toggleTheme}
      />
      {route.page === "showcase" && <ShowcasePage navigate={navigate} />}
      {route.page !== "showcase" && (
        <Suspense fallback={<PageFallback />}>
          {route.page === "components" && (
            <ComponentsPage id={route.id} navigate={navigate} />
          )}
          {route.page === "docs" && <DocsPage navigate={navigate} />}
          {route.page === "audit" && <AuditPage navigate={navigate} />}
        </Suspense>
      )}
      {route.page !== "components" && <Footer navigate={navigate} />}
    </div>
  );
}

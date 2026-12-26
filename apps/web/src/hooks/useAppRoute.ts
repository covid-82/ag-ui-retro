import { useCallback, useEffect, useState } from "react";

const SITE_URL = "https://retro.adgzmn.biz.id";

export type Route =
  | { page: "showcase" }
  | { page: "components"; id: string }
  | { page: "docs" }
  | { page: "audit" };

function parsePath(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const [, root, id] = clean.split("/");
  if (root === "components") return { page: "components", id: id || "button" };
  if (root === "docs") return { page: "docs" };
  if (root === "audit") return { page: "audit" };
  return { page: "showcase" };
}

function getInitialRoute(): Route {
  if (window.location.hash.startsWith("#/")) {
    const path = window.location.hash.slice(1);
    window.history.replaceState(null, "", path);
    return parsePath(path);
  }
  return parsePath(window.location.pathname);
}

function updateMeta(route: Route) {
  let title = "AG UI Retro — Accessible React UI components";
  let description =
    "61 modular React and TypeScript UI components driven by CSS tokens. Light and dark mode with WCAG AA/AAA contrast.";
  let path = "/";

  if (route.page === "components") {
    title = `${route.id} — AG UI Retro Components`;
    description = `Interactive preview, props, and usage example for the ${route.id} component in @covid-82/ag-ui-retro.`;
    path = `/components/${route.id}`;
  } else if (route.page === "docs") {
    title = "Documentation — AG UI Retro";
    description = "Installation, CSS tokens, theming, and accessibility guide for @covid-82/ag-ui-retro.";
    path = "/docs";
  } else if (route.page === "audit") {
    title = "Coverage Audit — AG UI Retro";
    description = "Component coverage matrix and intentional gaps across common web and mobile products.";
    path = "/audit";
  }

  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", `${SITE_URL}${path}`);
}

export function useAppRoute() {
  const [route, setRoute] = useState<Route>(getInitialRoute);

  useEffect(() => {
    updateMeta(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath(window.location.pathname));
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const next = path.startsWith("/") ? path : `/${path}`;
    if (window.location.pathname === next) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.history.pushState(null, "", next);
    setRoute(parsePath(next));
    window.scrollTo(0, 0);
  }, []);

  return { route, navigate };
}

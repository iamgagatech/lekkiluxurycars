import { useEffect, useState } from "react";

/**
 * Hash-based routing.
 *
 * The site is a single static file served from a GitHub Pages project path, so a
 * hash router gives us real, shareable URLs and working back/forward buttons
 * without a server or a router dependency.
 */

export type Page = "home" | "inventory" | "car" | "sell" | "contact";

export interface Route {
  page: Page;
  carId: number | null;
}

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);

  if (parts[0] === "inventory") return { page: "inventory", carId: null };
  if (parts[0] === "sell") return { page: "sell", carId: null };
  if (parts[0] === "contact") return { page: "contact", carId: null };
  if (parts[0] === "car" && parts[1]) {
    const id = Number(parts[1]);
    return { page: "car", carId: Number.isFinite(id) && id > 0 ? id : null };
  }
  return { page: "home", carId: null };
}

export function routeToHash(route: Route): string {
  switch (route.page) {
    case "inventory":
      return "#/inventory";
    case "sell":
      return "#/sell";
    case "contact":
      return "#/contact";
    case "car":
      return `#/car/${route.carId ?? 1}`;
    default:
      return "#/";
  }
}

/** Navigate to a route. Sets the hash, which drives `useRoute`. */
export function navigate(page: Page, carId?: number): void {
  const hash = routeToHash({ page, carId: carId ?? null });
  if (window.location.hash === hash) {
    window.scrollTo(0, 0);
    return;
  }
  window.location.hash = hash;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}

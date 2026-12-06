import { useEffect, useState } from "react";

/** Hub is the home screen; every other route is an inner page reached from a hub bubble. */
export type Route = "hub" | "today" | "journal" | "growth" | "health" | "tricks" | "vet" | "out";
export const ROUTES: Route[] = ["hub", "today", "journal", "growth", "health", "tricks", "vet", "out"];

const VALID = new Set<string>(ROUTES);
export const readRoute = (): Route => {
  const h = location.hash.slice(1);
  return (VALID.has(h) ? h : "hub") as Route;
};

export function go(r: Route) {
  if (r === readRoute()) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (r === "hub") history.replaceState(null, "", location.pathname + location.search);
  else location.hash = r;
  window.dispatchEvent(new HashChangeEvent("hashchange"));
  window.scrollTo(0, 0);
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(readRoute);
  useEffect(() => {
    const on = () => setRoute(readRoute());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

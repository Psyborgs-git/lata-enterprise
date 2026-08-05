import { useEffect, useState } from "react";

/**
 * Subscribes to a media query. Used where a layout has to change in JS rather
 * than in CSS — a pinned scroll scene cannot simply be restyled at a
 * breakpoint, it has to not be built at all.
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

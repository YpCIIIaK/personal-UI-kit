"use client";

import * as React from "react";

/** Match a CSS media query, SSR-safe (returns false on first server render). */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(false);
  React.useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/** Persisted state backed by localStorage. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = React.useState<T>(initial);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw != null) setValue(JSON.parse(raw) as T);
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, [key]);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  }, [key, value, hydrated]);

  return [value, setValue] as const;
}

/** Debounce a fast-changing value. */
export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = React.useState(value);
  React.useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

/** Copy text to the clipboard and expose a transient `copied` flag. */
export function useCopyToClipboard(timeout = 1500) {
  const [copied, setCopied] = React.useState(false);
  const copy = React.useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), timeout);
        return true;
      } catch {
        return false;
      }
    },
    [timeout]
  );
  return { copied, copy };
}

/**
 * Register keyboard shortcuts. Keys are described like "mod+k", "shift+/", "Escape".
 * `mod` maps to ⌘ on macOS and Ctrl elsewhere.
 */
export function useHotkeys(
  map: Record<string, (e: KeyboardEvent) => void>,
  deps: React.DependencyList = []
) {
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const combo: string[] = [];
      if (e.ctrlKey || e.metaKey) combo.push("mod");
      if (e.shiftKey) combo.push("shift");
      if (e.altKey) combo.push("alt");
      combo.push(e.key.toLowerCase());
      const pressed = combo.join("+");
      for (const key in map) {
        const norm = key.toLowerCase().replace(/\s/g, "");
        if (norm === pressed || norm === e.key.toLowerCase()) {
          map[key](e);
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Track whether a value is the first render (useful to skip effects on mount). */
export function useIsFirstRender() {
  const ref = React.useRef(true);
  React.useEffect(() => {
    ref.current = false;
  }, []);
  return ref.current;
}

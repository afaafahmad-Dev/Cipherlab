import { useCallback, useEffect, useState } from "react";

// Light / dark theme.
// The choice is saved in the browser (localStorage). The first time, we follow
// the theme of the device. index.html sets the class before the page paints,
// so there is no white flash when a dark page loads.

const STORAGE_KEY = "cipherlab-theme";
const META_COLORS = { light: "#F2F8F8", dark: "#08171C" }; // colour of the phone's address bar

function readSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : null;
  } catch {
    return null; // storage can be blocked (private mode); the site still works
  }
}

function systemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function paint(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", META_COLORS[theme]);
}

export default function useTheme() {
  const [theme, setTheme] = useState(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));

  // Keep the meta colour right on first load
  useEffect(() => {
    paint(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // If the person never chose a theme, follow the device when it changes
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    function onChange() {
      if (readSaved()) return;
      const next = systemTheme();
      paint(next);
      setTheme(next);
    }
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    // Switch on the smooth colour fade for a moment, then switch it off again
    root.classList.add("theme-transition");
    paint(next);
    setTheme(next);
    window.setTimeout(() => root.classList.remove("theme-transition"), 500);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // not saved, but the theme still changed for this visit
    }
  }, [theme]);

  return { theme, toggle };
}

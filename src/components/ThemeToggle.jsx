import useTheme from "../lib/theme.js";

// Round button with a sun and a moon. The two icons turn and fade into each other.
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  const label = dark ? "Switch to light theme" : "Switch to dark theme";

  // Shared look of both icons (they sit on top of each other)
  const icon = "no-theme-fade absolute inset-0 h-5 w-5 transition-all duration-500 ease-out";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-deep/80 transition-colors hover:bg-seafoam/50 hover:text-deep active:translate-y-px"
    >
      <span className="relative block h-5 w-5">
        {/* Sun: shown in the dark theme (press it to go back to light) */}
        <svg
          viewBox="0 0 24 24"
          className={`${icon} ${dark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        {/* Moon: shown in the light theme (press it to go dark) */}
        <svg
          viewBox="0 0 24 24"
          className={`${icon} ${dark ? "-rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
        </svg>
      </span>
    </button>
  );
}

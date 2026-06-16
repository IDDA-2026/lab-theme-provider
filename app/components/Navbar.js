"use client";

import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/85 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Logo/Title */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-accent to-indigo-500 bg-clip-text text-transparent">
            Aurora Notes
          </span>
        </div>

        {/* Action Button */}
        <button
          onClick={toggleTheme}
          type="button"
          aria-label="Toggle theme"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background hover:bg-surface/50 transition-all active:scale-95 duration-200 shadow-sm"
        >
          {mounted ? (
            theme === "dark" ? (
              // Sun Icon for Dark mode (toggles to light)
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5 text-amber-400 transition-transform duration-300 hover:rotate-95"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v2.25m0 13.5V21M9.75 12h.008v.008H9.75V12h.008V12zm0 2.25h.008v.008H9.75v-.008zm0 2.25h.008v.008H9.75V16.5zm4.5-9h.008v.008H14.25V7.5zm0 2.25h.008v.008H14.25V9.75zm0 2.25h.008v.008H14.25V12zm0 2.25h.008v.008H14.25v-.008zm0 2.25h.008v.008H14.25V16.5zm-2.25-9h.008v.008H12V7.5zm0 2.25h.008v.008H12V9.75zm0 2.25h.008v.008H12V12zM3.75 12h2.25m12 0h2.25M6.31 6.31l1.59 1.59m8.18 8.18l1.59 1.59M6.31 17.69l1.59-1.59m8.18-8.18l1.59-1.59"
                />
                <circle cx="12" cy="12" r="4" stroke="currentColor" fill="none" />
              </svg>
            ) : (
              // Moon Icon for Light mode (toggles to dark)
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5 text-slate-700 transition-transform duration-300 hover:-rotate-12"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                />
              </svg>
            )
          ) : (
            // Spinner or placeholder during hydration/load
            <div className="h-5 w-5 animate-pulse rounded-full bg-muted/30" />
          )}
        </button>
      </div>
    </header>
  );
}

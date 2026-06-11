"use client";

import { useTheme } from "../context/ThemeContext";
import { MoonIcon, SunIcon } from "./ThemeIcons";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          Aurora Notes
        </span>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-opacity hover:opacity-90"
        >
          {theme === "light" ? (
            <SunIcon className="h-4 w-4" />
          ) : (
            <MoonIcon className="h-4 w-4" />
          )}
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </div>
    </header>
  );
}

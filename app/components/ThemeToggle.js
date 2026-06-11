"use client";

import { useContext } from "react";
import ThemeContext from "../context/Themecontext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
    >
      {theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    </button>
  );
}

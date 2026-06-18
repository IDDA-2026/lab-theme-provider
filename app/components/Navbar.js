"use client";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="border-b border-border bg-surface">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          Aurora Notes
        </span>
        <ThemeToggle />
      </nav>
    </header>
  );
}

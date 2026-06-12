'use client';

import { useTheme } from './context/ThemeContext';

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-foreground transition-colors">
      <main className="flex w-full max-w-md flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">
            Aurora Notes
          </h1>
          <p className="text-base text-muted">
            A tiny app that works great in daylight. Now it needs a night side.
          </p>
        </div>

        <div className="w-full rounded-2xl border border-border bg-surface p-6 text-left transition-colors">
          <h2 className="text-lg font-medium">Today</h2>
          <p className="mt-2 text-sm text-muted">
            Pick up where you left off. Your notes, your timeline, your calm.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        </button>
      </main>
    </div>
  );
}

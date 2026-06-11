'use client';

import { useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <line x1="12" y1="2" x2="12" y2="6"/>
    <line x1="12" y1="18" x2="12" y2="22"/>
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
    <line x1="2" y1="12" x2="6" y2="12"/>
    <line x1="18" y1="12" x2="22" y2="12"/>
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

export default function Home() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 text-center">
        <div className="flex flex-col items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">Aurora Notes</h1>
          <p className="text-base text-muted">
            A tiny app that works great in daylight. Now it needs a night side.
          </p>
        </div>

        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-left">
          <h2 className="text-lg font-medium">Today</h2>
          <p className="mt-2 text-sm text-muted">
            Pick up where you left off. Your notes, your timeline, your calm.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          {!mounted
            ? <div style={{ width: 16, height: 16 }} />
            : theme === 'dark' ? <SunIcon /> : <MoonIcon />
          }
          {!mounted
            ? 'Switch theme'
            : theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
          }
        </button>
      </main>
    </div>
  );
}
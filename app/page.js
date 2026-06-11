'use client';

import { useTheme } from './context/ThemeContext';

export default function Page() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Aurora Notes</h1>

        <div className="bg-surface border border-border rounded-xl p-6 mb-6">
          <p className="text-muted">Your notes live here.</p>
        </div>

        <button
          onClick={toggleTheme}
          className="bg-accent text-accent-foreground px-4 py-2 rounded-lg"
        >
          {theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        </button>
      </div>
    </main>
  );
}
"use client";

import { useTheme } from "./context/ThemeContext";

export default function Home() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 text-foreground transition-colors duration-300 min-h-[calc(100vh-4rem)]">
      <main className="flex w-full max-w-md flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">
            Aurora Notes
          </h1>
          <p className="text-base text-muted transition-colors duration-300">
            A tiny app that works great in daylight. Now it needs a night side.
          </p>
        </div>

        <div className="w-full rounded-2xl border border-border bg-surface p-6 text-left transition-colors duration-300 shadow-sm">
          <h2 className="text-lg font-medium">Today</h2>
          <p className="mt-2 text-sm text-muted transition-colors duration-300">
            Pick up where you left off. Your notes, your timeline, your calm.
          </p>
        </div>

        {/* This button toggles the theme globally via React Context */}
        <button
          onClick={toggleTheme}
          type="button"
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-all duration-300 hover:opacity-90 active:scale-95 shadow-md flex items-center gap-2 cursor-pointer"
        >
          {mounted ? (
            theme === "dark" ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m0 13.5V21M9.75 12h.008v.008H9.75V12h.008V12zm0 2.25h.008v.008H9.75v-.008zm0 2.25h.008v.008H9.75V16.5zm4.5-9h.008v.008H14.25V7.5zm0 2.25h.008v.008H14.25V9.75zm0 2.25h.008v.008H14.25V12zm0 2.25h.008v.008H14.25v-.008zm0 2.25h.008v.008H14.25V16.5zm-2.25-9h.008v.008H12V7.5zm0 2.25h.008v.008H12V9.75zm0 2.25h.008v.008H12V12zM3.75 12h2.25m12 0h2.25M6.31 6.31l1.59 1.59m8.18 8.18l1.59 1.59M6.31 17.69l1.59-1.59m8.18-8.18l1.59-1.59"
                  />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" fill="none" />
                </svg>
                Switch to light mode
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                  />
                </svg>
                Switch to dark mode
              </>
            )
          ) : (
            "Switch theme"
          )}
        </button>
      </main>
    </div>
  );
}

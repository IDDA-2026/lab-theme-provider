'use client';

import { useState } from 'react';
import { useTheme } from './context/ThemeContext';

export default function Home() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [search, setSearch] = useState('');
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Weekly Sync Agenda",
      category: "Work",
      content: "Review Q2 roadmap deliverables, discuss resource allocation for design system v2, and align on timeline.",
      date: "10 mins ago",
    },
    {
      id: 2,
      title: "Design System Guidelines",
      category: "Creative",
      content: "Use HSL tailored colors for premium aesthetics. Smooth transitions for dark mode toggles. Focus on micro-interactions.",
      date: "2 hours ago",
    },
    {
      id: 3,
      title: "Weekend Grocery List",
      category: "Personal",
      content: "Organic spinach, oat milk, avocados, fresh pasta ingredients, sourdough bread, and coffee beans.",
      date: "Yesterday",
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('Personal');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newNote = {
      id: Date.now(),
      title: newTitle.trim(),
      category: newCategory,
      content: newContent.trim(),
      date: "Just now"
    };

    setNotes([newNote, ...notes]);
    setNewTitle('');
    setNewContent('');
    setNewCategory('Personal');
    setIsAdding(false);
  };

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase()) ||
    note.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Top Glassmorphic Navigation Bar */}
      <header className="sticky top-0 z-10 border-b border-border bg-surface/80 backdrop-blur-md transition-colors duration-300">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            {/* Elegant SVG Aurora Logo */}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-md shadow-accent/20">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-accent to-indigo-500 bg-clip-text text-transparent">
              Aurora Notes
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Input in Navbar */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-48 rounded-full border border-border bg-background px-4 py-1.5 pl-9 text-xs transition-all focus:w-64 focus:border-accent focus:outline-none text-foreground"
              />
              <svg className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Premium Theme Switcher Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold shadow-sm hover:bg-background transition-all cursor-pointer text-foreground"
            >
              {mounted ? (
                <>
                  {theme === 'dark' ? (
                    <>
                      <svg className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464a1 1 0 10-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" clipRule="evenodd" />
                      </svg>
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                      </svg>
                      <span>Dark Mode</span>
                    </>
                  )}
                </>
              ) : (
                <div className="h-4 w-12 animate-pulse rounded bg-border" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Workspace */}
      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Dashboard Title & Quick Summary */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Dashboard</h1>
            <p className="mt-1 text-sm text-muted">
              {mounted && theme === 'dark' 
                ? "Aurora is glowing in dark mode. Cozy, visual comfort for night writing." 
                : "Aurora is bright in light mode. Clear, structured focus for daylight thoughts."}
            </p>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-md shadow-accent/10 hover:opacity-95 transition-all cursor-pointer"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>New Note</span>
          </button>
        </div>

        {/* Dynamic Note Creation Form */}
        {isAdding && (
          <div className="mb-8 rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300">
            <h3 className="text-md font-semibold mb-4 text-foreground">Create a New Note</h3>
            <form onSubmit={handleAddNote} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">Title</label>
                  <input
                    type="text"
                    required
                    placeholder="Note title..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors text-foreground"
                  >
                    <option value="Personal">Personal</option>
                    <option value="Work">Work</option>
                    <option value="Creative">Creative</option>
                    <option value="Study">Study</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">Content</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Start typing your note here..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors resize-none text-foreground"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-background transition-colors cursor-pointer text-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Grid Layout of Notes */}
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/50 p-12 text-center">
            <svg className="h-10 w-10 text-muted mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <h3 className="text-md font-semibold text-foreground">No notes found</h3>
            <p className="mt-1 text-sm text-muted">Try adjustment of search string or create a new note card.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Category and Date Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
                      {note.category}
                    </span>
                    <span className="text-xs text-muted">{note.date}</span>
                  </div>

                  {/* Note Title & Content */}
                  <h3 className="text-md font-bold group-hover:text-accent transition-colors text-foreground">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
                    {note.content}
                  </p>
                </div>

                {/* Footer action detail */}
                <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted">
                  <span>Aurora Notes System</span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => setNotes(notes.filter(n => n.id !== note.id))}
                      className="rounded p-1 hover:bg-background hover:text-red-500 transition-colors cursor-pointer"
                      title="Delete note"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Global theme description toggle area at the bottom */}
        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-8 text-center transition-all duration-300">
          <h2 className="text-lg font-semibold text-foreground">Ready for Lights Out?</h2>
          <p className="max-w-md text-sm text-muted">
            Flip between daylight focus and soothing dark aesthetics globally. The current theme configures layout variables instantly.
          </p>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground shadow-md shadow-accent/20 transition-all hover:opacity-95 active:scale-95 cursor-pointer"
          >
            {mounted && theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
          </button>
        </div>
      </main>
    </div>
  );
}

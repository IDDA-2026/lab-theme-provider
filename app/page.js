'use client';

import { useState, useMemo } from 'react';
import { useTheme } from './context/ThemeContext';

// --- Premium SVG Icons ---
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 transition-transform duration-300 rotate-0 scale-100 dark:-rotate-90 dark:scale-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M4.22 4.22l1.59 1.59m12.38 12.38l1.59 1.59M3 12h2.25m13.5 0H21M5.81 18.19l-1.59 1.59m12.38-12.38l1.59-1.59M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 absolute transition-transform duration-300 rotate-90 scale-0 dark:rotate-0 dark:scale-100 text-indigo-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-muted">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 9m-4.78 0L9 9m12 4.363V19.5A2.25 2.25 0 0 1 18.75 21.75H5.25A2.25 2.25 0 0 1 3 19.5V7.337m1.5 0h16.5m-16.5 0a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25m-7.5 0h7.5m-5.456-1.59 1.59-1.59a2.25 2.25 0 0 1 3.182 0l1.59 1.59" />
  </svg>
);

const PenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.83 20.013a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-accent animate-pulse">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21l-.813-5.096L3 15l5.096-.813L9 9l.813 5.096L15 15l-5.096.813zM19.071 4.929l-.353 2.214-.354-2.214-2.214-.353 2.214-.354.354-2.214.353 2.214 2.214.354-2.214.353zM15.904 9.813L15 12l-.813-2.188L12 9l2.188-.813L15 6l.813 2.188L18 9l-2.188.813z" />
  </svg>
);

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  // Mock initial notes
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Midnight Inspiration',
      content: 'Aurora Notes now has a dark mode context! React context makes it incredibly easy to share the theme state across the header, the note detail views, and other components without prop drilling.',
      date: 'June 12, 2026',
    },
    {
      id: 2,
      title: 'Grocery List',
      content: 'Organic blueberries, spinach, whole milk, coffee beans (dark roast to match the theme!), and dark chocolate.',
      date: 'June 11, 2026',
    },
    {
      id: 3,
      title: 'Project Ideas',
      content: '1. Create a workspace analyzer subagent\n2. Add smooth theme animations using CSS transitions\n3. Port Aurora Notes to Next.js App Router (done!)',
      date: 'June 08, 2026',
    },
  ]);

  const [activeNoteId, setActiveNoteId] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Note formulation states
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  // Filtering notes by search query
  const filteredNotes = useMemo(() => {
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notes, searchQuery]);

  // Selected note details
  const activeNote = useMemo(() => {
    return notes.find((note) => note.id === activeNoteId) || notes[0] || null;
  }, [notes, activeNoteId]);

  // Handle note deletion
  const handleDeleteNote = (id, e) => {
    e.stopPropagation();
    const updatedNotes = notes.filter((n) => n.id !== id);
    setNotes(updatedNotes);
    if (activeNoteId === id && updatedNotes.length > 0) {
      setActiveNoteId(updatedNotes[0].id);
    }
  };

  // Handle new note creation
  const handleSaveNewNote = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newNote = {
      id: Date.now(),
      title: newTitle,
      content: newContent,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
    };

    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setIsCreating(false);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
      
      {/* --- PREMIUM HEADER / NAVBAR --- */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-accent/10 text-accent transition-colors duration-300">
              <SparklesIcon />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-accent to-indigo-500 bg-clip-text text-transparent">
              Aurora Notes
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Info Indicator */}
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-muted px-2.5 py-1 rounded-full bg-surface border border-border">
              {theme} mode active
            </span>

            {/* Toggle Switch Button */}
            <button
              onClick={toggleTheme}
              type="button"
              className="relative flex items-center justify-center p-2 rounded-full border border-border bg-surface hover:bg-accent/10 hover:border-accent text-foreground transition-all duration-300 shadow-sm cursor-pointer"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              aria-label="Toggle Theme"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <SunIcon />
                <MoonIcon />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* --- MAIN APP CONTAINER --- */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-6">
        
        {/* --- SIDEBAR: NOTES LIST & SEARCH --- */}
        <section className="w-full md:w-80 flex flex-col gap-4 shrink-0">
          
          {/* Action Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold tracking-wide uppercase text-muted">Notes</h2>
            <button
              onClick={() => {
                setIsCreating(true);
                setNewTitle('');
                setNewContent('');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-accent text-accent-foreground hover:opacity-90 rounded-lg transition-opacity duration-150 cursor-pointer shadow-sm"
            >
              <PlusIcon />
              New Note
            </button>
          </div>

          {/* Search Input */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-surface border border-border rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 placeholder-muted text-foreground"
            />
          </div>

          {/* Notes List */}
          <div className="flex flex-col gap-2 max-h-[400px] md:max-h-[600px] overflow-y-auto pr-1">
            {filteredNotes.length === 0 ? (
              <div className="text-center py-8 px-4 border border-dashed border-border rounded-xl text-muted text-sm">
                No notes found.
              </div>
            ) : (
              filteredNotes.map((note) => (
                <div
                  role="button"
                  tabIndex={0}
                  key={note.id}
                  onClick={() => {
                    setActiveNoteId(note.id);
                    setIsCreating(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveNoteId(note.id);
                      setIsCreating(false);
                    }
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 relative group cursor-pointer ${
                    activeNoteId === note.id && !isCreating
                      ? 'border-accent bg-accent/5 shadow-sm'
                      : 'border-border bg-surface hover:border-accent/40'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-sm font-semibold truncate text-foreground group-hover:text-accent transition-colors duration-150">
                      {note.title || 'Untitled Note'}
                    </h3>
                    <button
                      onClick={(e) => handleDeleteNote(note.id, e)}
                      className="opacity-0 group-hover:opacity-100 hover:text-red-500 text-muted p-1 rounded transition-all duration-150 cursor-pointer"
                      title="Delete Note"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-muted line-clamp-2">
                    {note.content || 'No additional content.'}
                  </p>
                  <span className="block mt-2.5 text-[10px] font-medium text-muted uppercase tracking-wider">
                    {note.date}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* --- DETAILS PANE / EDITOR --- */}
        <section className="flex-1 flex flex-col">
          {isCreating ? (
            /* Note Formulation Form */
            <form onSubmit={handleSaveNewNote} className="flex-1 flex flex-col gap-4 p-6 bg-surface border border-border rounded-2xl shadow-sm transition-colors duration-300">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                  <PenIcon />
                  Creating New Note
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-muted bg-transparent border border-border hover:bg-border rounded-lg transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 text-xs font-semibold bg-accent text-accent-foreground hover:opacity-90 rounded-lg transition-opacity cursor-pointer shadow-sm"
                  >
                    Save Note
                  </button>
                </div>
              </div>

              <input
                type="text"
                placeholder="Note Title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
                className="w-full text-lg font-semibold bg-transparent border-0 border-b border-transparent focus:border-accent focus:ring-0 focus:outline-none placeholder-muted text-foreground py-1"
                autoFocus
              />

              <textarea
                placeholder="Start writing..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full flex-1 min-h-[300px] resize-none bg-transparent border-0 focus:ring-0 focus:outline-none placeholder-muted text-foreground text-sm leading-relaxed"
              />
            </form>
          ) : activeNote ? (
            /* Selected Note Details View */
            <div className="flex-1 flex flex-col p-6 bg-surface border border-border rounded-2xl shadow-sm transition-colors duration-300">
              <div className="flex justify-between items-start gap-4 border-b border-border pb-4 mb-4">
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground">
                    {activeNote.title}
                  </h1>
                  <span className="block mt-1.5 text-xs font-semibold text-muted uppercase tracking-wider">
                    Written on {activeNote.date}
                  </span>
                </div>
              </div>

              <div className="flex-1 text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {activeNote.content || <span className="italic text-muted">No content in this note.</span>}
              </div>

              {/* Shared Theme Proof Area */}
              <div className="mt-8 pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-muted">
                  Theme Context is shared dynamically. You can toggle the theme from the note card as well!
                </div>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="px-4 py-2 text-xs font-medium rounded-lg border border-border bg-background hover:bg-accent/5 hover:border-accent transition-all cursor-pointer shadow-sm whitespace-nowrap self-end sm:self-auto"
                >
                  Toggle Theme ({theme === 'light' ? 'Dark' : 'Light'})
                </button>
              </div>
            </div>
          ) : (
            /* No Note Selected Placeholder */
            <div className="flex-1 flex flex-col items-center justify-center p-8 bg-surface border border-border rounded-2xl border-dashed text-center text-muted min-h-[400px]">
              <p className="text-sm">Select a note from the list, or create a new one to begin.</p>
            </div>
          )}
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-border py-4 transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center text-xs text-muted">
          &copy; 2026 Aurora Notes &bull; Lights Out React Context Lab
        </div>
      </footer>
    </div>
  );
}

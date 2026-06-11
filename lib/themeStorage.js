export const STORAGE_KEY = "aurora-notes-theme";

const listeners = new Set();

function getPreferredTheme() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function saveTheme(theme) {
  localStorage.setItem(STORAGE_KEY, theme);
}

function applyThemeClass(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener) {
  listeners.add(listener);

  const onStorage = (event) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getServerSnapshot() {
  return "light";
}

export function getSnapshot() {
  return getPreferredTheme();
}

export function setTheme(theme) {
  saveTheme(theme);
  applyThemeClass(theme);
  notify();
}

export function getThemeInitScript() {
  return `
(function () {
  var key = ${JSON.stringify(STORAGE_KEY)};
  var stored = localStorage.getItem(key);
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (stored === "dark" || (!stored && prefersDark)) {
    document.documentElement.classList.add("dark");
  }
})();
`;
}

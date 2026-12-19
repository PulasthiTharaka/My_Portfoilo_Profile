import { useCallback, useEffect, useState } from 'react';
import { themes, DEFAULT_THEME } from '../data/themes';

const STORAGE_KEY = 'pg-theme';
const isTheme = (id) => themes.some((t) => t.id === id);

// The inline script in index.html has already put the right theme on <html>.
function readInitialTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  return isTheme(current) ? current : DEFAULT_THEME;
}

/** Current theme id plus a setter that saves it and keeps other open tabs in sync. */
export default function useTheme() {
  const [theme, setThemeState] = useState(readInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
    if (meta && bg) meta.setAttribute('content', bg);
  }, [theme]);

  // Another tab changed the theme: follow it.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === STORAGE_KEY && isTheme(event.newValue)) setThemeState(event.newValue);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setTheme = useCallback((id) => {
    if (!isTheme(id)) return;
    setThemeState(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Storage blocked (private mode): the theme still applies for this visit.
    }
  }, []);

  return [theme, setTheme];
}

import { create } from 'zustand';

const KEY = 'theme';

function initial() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* التخزين غير متاح */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function apply(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#050a07' : '#0c1a12');
}

export const useThemeStore = create((set, get) => ({
  theme: initial(),
  setTheme: (theme) => {
    try { localStorage.setItem(KEY, theme); } catch { /* تجاهل */ }
    apply(theme);
    set({ theme });
  },
  toggle: () => get().setTheme(get().theme === 'dark' ? 'light' : 'dark'),
}));

apply(useThemeStore.getState().theme);

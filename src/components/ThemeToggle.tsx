import { useEffect, useState } from 'react';

const read = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(read);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* private mode */
    }
  }, [theme]);
  const dark = theme === 'dark';
  return (
    <button
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
      className="group relative flex h-8 w-14 items-center rounded-full border border-rule bg-paper-2 px-1 transition-colors hover:border-ink"
    >
      <span
        className="grid size-6 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 [transition-timing-function:cubic-bezier(.6,-0.3,.3,1.4)]"
        style={{ transform: `translateX(${dark ? 22 : 0}px)` }}
      >
        {dark ? (
          <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        )}
      </span>
    </button>
  );
}

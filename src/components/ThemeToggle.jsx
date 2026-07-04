import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { Icon } from './Icon.jsx';
import './ThemeToggle.css';

export function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('elite_theme', 'light');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="w-9 h-9 rounded-full bg-[#ece3d7] dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:bg-[#e1d3c5] transition"
      aria-label="theme"
    >
      {theme === 'light'
        ? <Icon d="M12 3v2M17.66 6.34l-1.41 1.41M21 12h-2M17.66 17.66l-1.41-1.41M12 19v2M6.34 17.66l1.41-1.41M3 12h2M6.34 6.34l1.41 1.41M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
        : <Icon d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
      }
    </button>
  );
}

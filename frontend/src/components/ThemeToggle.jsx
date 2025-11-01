import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group overflow-hidden"
      aria-label="Toggle theme"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
      <div className="relative transform transition-all duration-500 rotate-0 dark:rotate-180">
        {theme === 'light' ? (
          <FiSun className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        ) : (
          <FiMoon className="w-5 h-5 text-slate-300" />
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;


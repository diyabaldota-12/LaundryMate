import React, { useEffect, useState } from 'react';

export default function ThemeToggle({ className }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('darkMode') === 'true';
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'false');
    }
    // notify other components
    window.dispatchEvent(new Event('themeChange'));
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark((v) => !v)}
      className={`${className || ''} px-3 py-2 rounded-md font-semibold transition-colors`}
      aria-pressed={isDark}
      aria-label="Toggle dark mode"
    >
      {isDark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}

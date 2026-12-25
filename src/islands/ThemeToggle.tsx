/**
 * @file src/islands/ThemeToggle.tsx
 * @description 主题切换交互 Island；同步明暗主题并持久化用户偏好。
 */
import { useEffect, useState } from 'preact/hooks';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

    const syncTheme = () => {
      setIsDark(
        root.dataset.theme
          ? root.dataset.theme === 'dark'
          : systemTheme.matches,
      );
    };

    syncTheme();
    systemTheme.addEventListener('change', syncTheme);
    return () => systemTheme.removeEventListener('change', syncTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem('daniers-theme', nextTheme);
    } catch (error) {
      console.error('Unable to save the theme preference.', error);
    }

    setIsDark(nextTheme === 'dark');
  };

  const nextTheme = isDark ? 'light' : 'dark';

  return (
    <button
      class="theme-toggle"
      type="button"
      data-theme-toggle
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      <span class="theme-toggle-icon" data-theme-icon aria-hidden="true">
        {isDark ? '☾' : '☼'}
      </span>
      <span data-theme-label>{isDark ? 'Dark' : 'Light'}</span>
    </button>
  );
}

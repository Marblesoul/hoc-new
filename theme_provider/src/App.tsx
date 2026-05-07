import { useMemo, useRef, useState } from 'react';
import { ThemedButton } from './components/ThemedButton';
import { withTheme } from './hoc/withTheme';
import type { ThemeType } from './types';
import './styles.css';

const ThemedButtonWithTheme = withTheme<HTMLButtonElement, React.ComponentProps<typeof ThemedButton>>(ThemedButton);

const themeLabels: Record<ThemeType, string> = {
  light: 'Светлую',
  dark: 'Тёмную'
};

export function App() {
  const [theme, setTheme] = useState<ThemeType>('light');
  const [clicks, setClicks] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const nextTheme = useMemo<ThemeType>(() => (theme === 'light' ? 'dark' : 'light'), [theme]);

  return (
    <main className="page-shell" data-theme={theme}>
      <section className="theme-panel" aria-labelledby="theme-title">
        <div>
          <p className="eyebrow">withTheme HOC</p>
          <h1 id="theme-title">Управление темой через пропсы</h1>
          <p className="lead">
            Родитель хранит состояние темы, HOC сохраняет типы и передаёт актуальный prop в обёрнутую кнопку.
          </p>
        </div>

        <div className="theme-switcher" role="group" aria-label="Выбор темы">
          <button
            className={theme === 'light' ? 'switch active' : 'switch'}
            onClick={() => setTheme('light')}
            type="button"
          >
            Светлая
          </button>
          <button
            className={theme === 'dark' ? 'switch active' : 'switch'}
            onClick={() => setTheme('dark')}
            type="button"
          >
            Тёмная
          </button>
        </div>

        <div className="preview" data-theme={theme}>
          <span className="status">Текущая тема: {themeLabels[theme]}</span>
          <ThemedButtonWithTheme
            label={`Переключить на ${themeLabels[nextTheme].toLowerCase()}`}
            onClick={() => {
              setTheme(nextTheme);
              setClicks((count) => count + 1);
            }}
            ref={buttonRef}
            theme={theme}
          />
          <p className="counter">Переключений через HOC-кнопку: {clicks}</p>
        </div>
      </section>
    </main>
  );
}

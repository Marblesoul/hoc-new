import { useMemo, useRef, useState, type FocusEvent } from 'react';
import { TrackedInput } from './components/TrackedInput';
import { withFocusTracker } from './hoc/withFocusTracker';
import './styles.css';

const InputWithFocusTracker = withFocusTracker(TrackedInput);

export function App() {
  const [value, setValue] = useState('');
  const [lastFocused, setLastFocused] = useState(false);
  const [focusCount, setFocusCount] = useState(0);
  const [blurCount, setBlurCount] = useState(0);
  const trackerRef = useRef<HTMLElement>(null);
  const status = useMemo(() => (lastFocused ? 'В фокусе' : 'Без фокуса'), [lastFocused]);

  const handleFocus = (_event: FocusEvent<HTMLElement>) => {
    setFocusCount((count) => count + 1);
  };

  const handleBlur = (_event: FocusEvent<HTMLElement>) => {
    setBlurCount((count) => count + 1);
  };

  return (
    <main className="page-shell">
      <section className="focus-layout" aria-labelledby="focus-title">
        <div>
          <p className="eyebrow">withFocusTracker HOC</p>
          <h1 id="focus-title">Отслеживание фокуса DOM-области</h1>
          <p className="lead">
            HOC добавляет состояние фокуса, вызывает callbacks и отдаёт ref на wrapper, где отслеживаются события.
          </p>
        </div>

        <InputWithFocusTracker
          label="Название проекта"
          onBlur={handleBlur}
          onChange={(event) => setValue(event.target.value)}
          onFocus={handleFocus}
          onFocusChange={setLastFocused}
          ref={trackerRef}
          value={value}
        />

        <div className="metrics" aria-live="polite">
          <span>Статус: {status}</span>
          <span>Focus: {focusCount}</span>
          <span>Blur: {blurCount}</span>
          <span>Ref: {trackerRef.current ? 'wrapper подключён' : 'ожидает mount'}</span>
        </div>
      </section>
    </main>
  );
}

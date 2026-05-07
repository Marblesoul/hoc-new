import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { withFocusTracker } from './withFocusTracker';
import type { FocusTrackerInjectedProps } from '../types';

interface FieldProps extends FocusTrackerInjectedProps {
  label: string;
}

function Field({ isFocused, label }: FieldProps) {
  return (
    <div>
      <label>
        {label}
        <input aria-label={label} />
      </label>
      <button type="button">Внутренняя кнопка</button>
      <span>{isFocused ? 'В фокусе' : 'Без фокуса'}</span>
    </div>
  );
}

describe('withFocusTracker', () => {
  it('sets isFocused to true on focus and false on blur outside', async () => {
    const user = userEvent.setup();
    const TrackedField = withFocusTracker(Field);

    render(
      <>
        <TrackedField label="Имя" />
        <button type="button">Внешняя кнопка</button>
      </>
    );

    await user.click(screen.getByLabelText('Имя'));
    expect(screen.getByText('В фокусе')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Внешняя кнопка' }));
    expect(screen.getByText('Без фокуса')).toBeInTheDocument();
  });

  it('does not report blur when focus moves inside the tracker wrapper', async () => {
    const user = userEvent.setup();
    const onFocusChange = vi.fn();
    const TrackedField = withFocusTracker(Field);

    render(<TrackedField label="Имя" onFocusChange={onFocusChange} />);

    await user.click(screen.getByLabelText('Имя'));
    await user.click(screen.getByRole('button', { name: 'Внутренняя кнопка' }));

    expect(screen.getByText('В фокусе')).toBeInTheDocument();
    expect(onFocusChange).toHaveBeenCalledTimes(1);
    expect(onFocusChange).toHaveBeenCalledWith(true);
  });

  it('calls focus callbacks only when the focus state changes', async () => {
    const user = userEvent.setup();
    const onFocusChange = vi.fn();
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    const TrackedField = withFocusTracker(Field);

    render(
      <>
        <TrackedField label="Имя" onFocusChange={onFocusChange} onFocus={onFocus} onBlur={onBlur} />
        <button type="button">Внешняя кнопка</button>
      </>
    );

    await user.click(screen.getByLabelText('Имя'));
    await user.click(screen.getByRole('button', { name: 'Внутренняя кнопка' }));
    await user.click(screen.getByRole('button', { name: 'Внешняя кнопка' }));

    expect(onFocusChange).toHaveBeenNthCalledWith(1, true);
    expect(onFocusChange).toHaveBeenNthCalledWith(2, false);
    expect(onFocusChange).toHaveBeenCalledTimes(2);
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it('forwards ref to the tracker wrapper element', () => {
    const TrackedField = withFocusTracker(Field);
    const ref = createRef<HTMLElement>();

    render(<TrackedField ref={ref} label="Имя" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('data-focus-tracker', 'true');
  });
});

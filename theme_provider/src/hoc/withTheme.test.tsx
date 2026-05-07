import { render, screen } from '@testing-library/react';
import { createRef, forwardRef } from 'react';
import { describe, expect, it } from 'vitest';
import { withTheme } from './withTheme';
import type { ThemeProps } from '../types';

interface ButtonProps extends ThemeProps {
  label: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ theme, label }, ref) => (
  <button data-theme={theme} ref={ref}>
    {label}
  </button>
));

Button.displayName = 'Button';

describe('withTheme', () => {
  it('passes theme and the rest of props to the wrapped component', () => {
    const ThemedButton = withTheme(Button);

    render(<ThemedButton theme="light" label="Сохранить" />);

    const button = screen.getByRole('button', { name: 'Сохранить' });
    expect(button).toHaveAttribute('data-theme', 'light');
  });

  it('passes a changed theme value after rerender', () => {
    const ThemedButton = withTheme(Button);
    const { rerender } = render(<ThemedButton theme="light" label="Сохранить" />);

    rerender(<ThemedButton theme="dark" label="Сохранить" />);

    expect(screen.getByRole('button', { name: 'Сохранить' })).toHaveAttribute('data-theme', 'dark');
  });

  it('preserves a readable displayName', () => {
    const ThemedButton = withTheme(Button);

    expect(ThemedButton.displayName).toBe('withTheme(Button)');
  });

  it('forwards ref to a wrapped DOM element', () => {
    const ThemedButton = withTheme(Button);
    const ref = createRef<HTMLButtonElement>();

    render(<ThemedButton ref={ref} theme="dark" label="Войти" />);

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current).toHaveTextContent('Войти');
  });
});

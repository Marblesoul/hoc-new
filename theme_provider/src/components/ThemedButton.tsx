import { forwardRef } from 'react';
import type { ThemeProps } from '../types';

interface ThemedButtonProps extends ThemeProps {
  label: string;
  onClick: () => void;
}

export const ThemedButton = forwardRef<HTMLButtonElement, ThemedButtonProps>(
  ({ label, onClick, theme }, ref) => (
    <button className="themed-button" data-theme={theme} onClick={onClick} ref={ref} type="button">
      {label}
    </button>
  )
);

ThemedButton.displayName = 'ThemedButton';

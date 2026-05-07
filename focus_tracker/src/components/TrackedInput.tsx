import type { ChangeEvent } from 'react';
import type { FocusTrackerInjectedProps } from '../types';

interface TrackedInputProps extends FocusTrackerInjectedProps {
  label: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function TrackedInput({ isFocused, label, onChange, value }: TrackedInputProps) {
  return (
    <label className={isFocused ? 'input-shell focused' : 'input-shell'}>
      <span>{label}</span>
      <input onChange={onChange} type="text" value={value} />
      <small>{isFocused ? 'Поле активно' : 'Поле не в фокусе'}</small>
    </label>
  );
}

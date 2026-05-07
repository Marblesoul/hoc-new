import type { SyntheticEvent } from 'react';

type EventHandler<TEvent extends SyntheticEvent> = (event: TEvent) => void;

export function composeEventHandlers<TEvent extends SyntheticEvent>(
  firstHandler?: EventHandler<TEvent>,
  secondHandler?: EventHandler<TEvent>
) {
  return (event: TEvent) => {
    firstHandler?.(event);
    secondHandler?.(event);
  };
}

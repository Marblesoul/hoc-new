import {
  forwardRef,
  memo,
  useCallback,
  useState,
  type ComponentType,
  type FocusEvent,
  type ForwardRefExoticComponent,
  type PropsWithoutRef,
  type Ref,
  type RefAttributes
} from 'react';
import type { FocusTrackerInjectedProps } from '../types';
import { composeEventHandlers } from '../utils/composeEventHandlers';

type ExternalFocusProps = Omit<FocusTrackerInjectedProps, 'isFocused'>;

export function withFocusTracker<P extends FocusTrackerInjectedProps>(
  WrappedComponent: ComponentType<P>
): ForwardRefExoticComponent<PropsWithoutRef<Omit<P, keyof FocusTrackerInjectedProps> & ExternalFocusProps> & RefAttributes<HTMLElement>> {
  type OwnProps = Omit<P, keyof FocusTrackerInjectedProps> & ExternalFocusProps;
  const componentName = WrappedComponent.displayName || WrappedComponent.name || 'Component';

  const WithFocusTracker = forwardRef<HTMLElement, OwnProps>((props, ref) => {
    const { onBlur, onFocus, onFocusChange, ...restProps } = props as OwnProps;
    const [isFocused, setIsFocused] = useState(false);

    const updateFocus = useCallback(
      (nextFocused: boolean) => {
        if (isFocused !== nextFocused) {
          setIsFocused(nextFocused);
          onFocusChange?.(nextFocused);
        }
      },
      [isFocused, onFocusChange]
    );

    const handleFocus = useCallback(
      (event: FocusEvent<HTMLElement>) => {
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
          return;
        }

        composeEventHandlers<FocusEvent<HTMLElement>>(() => updateFocus(true), onFocus)(event);
      },
      [onFocus, updateFocus]
    );

    const handleBlur = useCallback(
      (event: FocusEvent<HTMLElement>) => {
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
          return;
        }

        composeEventHandlers<FocusEvent<HTMLElement>>(() => updateFocus(false), onBlur)(event);
      },
      [onBlur, updateFocus]
    );

    const wrappedProps = {
      ...(restProps as Omit<P, keyof FocusTrackerInjectedProps>),
      isFocused
    } as P;

    return (
      <div
        className="focus-tracker-root"
        data-focus-tracker="true"
        onBlur={handleBlur}
        onFocus={handleFocus}
        ref={ref as Ref<HTMLDivElement>}
        tabIndex={-1}
      >
        <WrappedComponent {...wrappedProps} />
      </div>
    );
  });

  WithFocusTracker.displayName = `withFocusTracker(${componentName})`;

  const MemoizedWithFocusTracker = memo(WithFocusTracker);
  MemoizedWithFocusTracker.displayName = WithFocusTracker.displayName;

  return MemoizedWithFocusTracker;
}

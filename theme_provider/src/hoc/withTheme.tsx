import {
  createElement,
  forwardRef,
  memo,
  type ComponentType,
  type ForwardRefExoticComponent,
  type PropsWithoutRef,
  type RefAttributes
} from 'react';
import type { ThemeProps } from '../types';

type RefComponent<TElement extends HTMLElement, P extends ThemeProps> =
  | ComponentType<P & RefAttributes<TElement>>
  | ForwardRefExoticComponent<PropsWithoutRef<P> & RefAttributes<TElement>>;

export function withTheme<TElement extends HTMLElement, P extends ThemeProps>(
  WrappedComponent: RefComponent<TElement, P>
) {
  const componentName =
    typeof WrappedComponent === 'string'
      ? WrappedComponent
      : WrappedComponent.displayName || WrappedComponent.name || 'Component';
  const Component = WrappedComponent as ComponentType<P & RefAttributes<TElement>>;

  const WithTheme = forwardRef<TElement, P>((props, ref) => {
    const componentProps = { ...props, ref } as P & RefAttributes<TElement>;

    return createElement(Component, componentProps);
  });
  WithTheme.displayName = `withTheme(${componentName})`;

  const MemoizedWithTheme = memo(WithTheme);
  MemoizedWithTheme.displayName = WithTheme.displayName;

  return MemoizedWithTheme;
}

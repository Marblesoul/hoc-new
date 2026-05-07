import { memo, type ComponentType } from 'react';
import { AccessDenied } from '../components/AccessDenied';
import type { AuthorizationProps, Role } from '../types';

export function withAuthorization<P extends AuthorizationProps>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: readonly Role[]
) {
  const allowedRoleSet = new Set<Role>(allowedRoles);
  const componentName = WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithAuthorization(props: P) {
    const roles = props.currentUser?.roles ?? [];
    const hasAccess = roles.some((role) => allowedRoleSet.has(role));

    if (!hasAccess) {
      return <AccessDenied />;
    }

    return <WrappedComponent {...props} />;
  }

  WithAuthorization.displayName = `withAuthorization(${componentName})`;

  const MemoizedWithAuthorization = memo(WithAuthorization);
  MemoizedWithAuthorization.displayName = WithAuthorization.displayName;

  return MemoizedWithAuthorization;
}

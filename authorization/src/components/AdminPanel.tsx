import type { AuthorizationProps } from '../types';

interface AdminPanelProps extends AuthorizationProps {
  title: string;
}

export function AdminPanel({ currentUser, title }: AdminPanelProps) {
  return (
    <section className="protected-card">
      <h2>{title}</h2>
      <p>Роли пользователя: {currentUser?.roles.join(', ')}</p>
      <strong>Доступ к административным настройкам открыт.</strong>
    </section>
  );
}

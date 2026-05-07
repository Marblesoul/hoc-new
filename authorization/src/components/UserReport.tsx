import type { AuthorizationProps } from '../types';

interface UserReportProps extends AuthorizationProps {
  title: string;
}

export function UserReport({ currentUser, title }: UserReportProps) {
  return (
    <section className="protected-card">
      <h2>{title}</h2>
      <p>Роли пользователя: {currentUser?.roles.join(', ')}</p>
      <strong>Пользовательский отчёт доступен для просмотра.</strong>
    </section>
  );
}

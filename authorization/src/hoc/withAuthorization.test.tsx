import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withAuthorization } from './withAuthorization';
import type { AuthorizationProps } from '../types';

interface SectionProps extends AuthorizationProps {
  sectionTitle: string;
}

function Section({ currentUser, sectionTitle }: SectionProps) {
  return (
    <section>
      <h2>{sectionTitle}</h2>
      <span>{currentUser?.roles.join(', ')}</span>
    </section>
  );
}

describe('withAuthorization', () => {
  it('renders wrapped component when the user has an allowed role', () => {
    const ProtectedSection = withAuthorization(Section, ['admin']);

    render(<ProtectedSection currentUser={{ roles: ['user', 'admin'] }} sectionTitle="Админская панель" />);

    expect(screen.getByRole('heading', { name: 'Админская панель' })).toBeInTheDocument();
    expect(screen.queryByText('У вас нет прав для просмотра этого раздела.')).not.toBeInTheDocument();
  });

  it('renders AccessDenied when the user has no allowed role', () => {
    const ProtectedSection = withAuthorization(Section, ['admin']);

    render(<ProtectedSection currentUser={{ roles: ['user'] }} sectionTitle="Админская панель" />);

    expect(screen.getByText('У вас нет прав для просмотра этого раздела.')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Админская панель' })).not.toBeInTheDocument();
  });

  it('renders AccessDenied when currentUser is null or omitted', () => {
    const ProtectedSection = withAuthorization(Section, ['admin']);
    const { rerender } = render(<ProtectedSection currentUser={null} sectionTitle="Админская панель" />);

    expect(screen.getByText('У вас нет прав для просмотра этого раздела.')).toBeInTheDocument();

    rerender(<ProtectedSection sectionTitle="Админская панель" />);
    expect(screen.getByText('У вас нет прав для просмотра этого раздела.')).toBeInTheDocument();
  });

  it('passes original props to the wrapped component without changes', () => {
    const ProtectedSection = withAuthorization(Section, ['editor']);

    render(<ProtectedSection currentUser={{ roles: ['editor'] }} sectionTitle="Редакторский раздел" />);

    expect(screen.getByRole('heading', { name: 'Редакторский раздел' })).toBeInTheDocument();
    expect(screen.getByText('editor')).toBeInTheDocument();
  });

  it('matches any user role against multiple allowed roles', () => {
    const ProtectedSection = withAuthorization(Section, ['moderator', 'manager']);

    render(<ProtectedSection currentUser={{ roles: ['user', 'manager'] }} sectionTitle="Отчёты" />);

    expect(screen.getByRole('heading', { name: 'Отчёты' })).toBeInTheDocument();
  });
});

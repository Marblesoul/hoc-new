import { useMemo, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { UserReport } from './components/UserReport';
import { withAuthorization } from './hoc/withAuthorization';
import type { CurrentUser } from './types';
import './styles.css';

const ProtectedAdminPanel = withAuthorization(AdminPanel, ['admin']);
const ProtectedUserReport = withAuthorization(UserReport, ['admin', 'user']);

type ProfileKey = 'admin' | 'user' | 'guest';

const profiles: Record<ProfileKey, { label: string; currentUser: CurrentUser | null }> = {
  admin: { label: 'Admin', currentUser: { roles: ['admin', 'user'] } },
  user: { label: 'User', currentUser: { roles: ['user'] } },
  guest: { label: 'Guest', currentUser: null }
};

export function App() {
  const [profile, setProfile] = useState<ProfileKey>('user');
  const currentUser = profiles[profile].currentUser;
  const activeRoles = useMemo(() => currentUser?.roles.join(', ') ?? 'нет ролей', [currentUser]);

  return (
    <main className="page-shell">
      <section className="access-layout" aria-labelledby="access-title">
        <div>
          <p className="eyebrow">withAuthorization HOC</p>
          <h1 id="access-title">Контроль доступа по ролям</h1>
          <p className="lead">
            Данные пользователя приходят через props, а HOC решает, показать защищённый раздел или заглушку.
          </p>
        </div>

        <div className="profile-switcher" role="group" aria-label="Выбор пользователя">
          {Object.entries(profiles).map(([key, value]) => (
            <button
              className={profile === key ? 'profile active' : 'profile'}
              key={key}
              onClick={() => setProfile(key as ProfileKey)}
              type="button"
            >
              {value.label}
            </button>
          ))}
        </div>

        <p className="roles">Активные роли: {activeRoles}</p>

        <div className="sections-grid">
          <ProtectedAdminPanel currentUser={currentUser} title="Админская панель" />
          <ProtectedUserReport currentUser={currentUser} title="Пользовательский отчёт" />
        </div>
      </section>
    </main>
  );
}

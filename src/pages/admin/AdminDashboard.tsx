import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/AuthContext';
import { ProjectsAdmin } from './ProjectsAdmin';
import { SkillsAdmin } from './SkillsAdmin';
import { ProfileAdmin } from './ProfileAdmin';
import { MessagesAdmin } from './MessagesAdmin';

const TABS = [
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'profile', label: 'PROFILE' },
  { id: 'messages', label: 'MESSAGES' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function AdminDashboard() {
  const { signOut, user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabId>('projects');

  const onSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  return (
    <main className="page min-h-screen pt-[150px]">
      <div className="wrap">
        <div className="page-head mb-[50px]">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            05 // CONTROL
          </div>
          <h2 className="text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">ADMIN_DASHBOARD</h2>
          <p className="font-mono text-[.65rem] text-muted">SIGNED IN: {user?.email}</p>
        </div>
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {TABS.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={
                tab === item.id
                  ? 'border border-cyan bg-cyan px-3 py-2 font-mono text-[.65rem] font-bold text-[#001014]'
                  : 'border border-line px-3 py-2 font-mono text-[.65rem] font-bold text-muted hover:text-cyan'
              }
            >
              {item.label}
            </button>
          ))}
          <button onClick={() => void onSignOut()} className="ml-auto btn-danger">
            SIGN OUT
          </button>
        </div>
        {tab === 'projects' && <ProjectsAdmin />}
        {tab === 'skills' && <SkillsAdmin />}
        {tab === 'profile' && <ProfileAdmin />}
        {tab === 'messages' && <MessagesAdmin />}
      </div>
    </main>
  );
}

import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { label: 'Dashboard', path: '/' },
  { label: 'Employees', path: '/employees' },
  { label: 'Add Employee', path: '/employees/new' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'AI Recommendations', path: '/recommendations' },
];

export default function Sidebar() {
  const { user } = useAuth();
  return (
    <aside className="hidden w-72 flex-col border-r border-slate-800/80 bg-slate-950 px-6 py-8 text-slate-200 shadow-soft md:flex">
      <div className="mb-10">
        <span className="text-2xl font-semibold tracking-tight text-white">HR Analytics</span>
        <p className="mt-2 text-sm text-slate-400">AI-based employee performance system</p>
      </div>
      <div className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm transition-colors ${
                isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900/90 hover:text-white'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
      <div className="mt-auto rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300">
        <p className="font-medium text-white">Signed in as</p>
        <p>{user?.name || 'Admin'}</p>
        <p className="mt-1 text-xs text-slate-500">{user?.email}</p>
      </div>
    </aside>
  );
}

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [theme, setTheme] = useState('dark');
  const { logout } = useAuth();

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.body.classList.toggle('light', nextTheme === 'light');
  };

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-slate-800/70 bg-slate-950/80 p-5 shadow-soft backdrop-blur-xl text-slate-100 md:flex-row md:items-center md:justify-between md:gap-0 md:p-6 body light:bg-white/80 light:border-slate-200/80 light:text-slate-950">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Admin Dashboard</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Employee Performance Overview</h1>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="rounded-2xl border border-slate-700/60 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:border-slate-500 hover:bg-slate-800/90 body light:border-slate-300 light:bg-slate-100 light:text-slate-900"
        >
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
          onClick={logout}
          className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-400"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

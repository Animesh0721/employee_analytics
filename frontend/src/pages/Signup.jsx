import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { signup, loading } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError('');
      await signup({ name, email, password });
      navigate('/');
    } catch (err) {
      setError(err.message || 'Unable to sign up.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8 body light:bg-slate-100 light:text-slate-950">
      <div className="mx-auto max-w-md rounded-[2rem] border border-slate-800/70 bg-slate-900/80 p-8 shadow-soft backdrop-blur-xl body light:border-slate-200 light:bg-white/90">
        <h1 className="text-3xl font-semibold">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Register to manage team analytics and generate AI recommendations.</p>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm text-slate-300">Full Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              required
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              minLength={6}
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
          {error && <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-3xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account? <Link to="/login" className="font-medium text-sky-400 hover:text-sky-300">Log in</Link>
        </p>
      </div>
    </div>
  );
}

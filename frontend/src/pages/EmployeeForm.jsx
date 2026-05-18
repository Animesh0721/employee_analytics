import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Toast from '../components/Toast';

const initialState = {
  name: '',
  email: '',
  department: '',
  skills: '',
  performanceScore: 80,
  experience: 1,
};

export default function EmployeeForm() {
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError('');
      setMessage('');
      await api.post('/employees', {
        ...form,
        skills: form.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        performanceScore: Number(form.performanceScore),
        experience: Number(form.experience),
      });
      setMessage('Employee added successfully.');
      setForm(initialState);
      setTimeout(() => navigate('/employees'), 1000);
    } catch (err) {
      setError(err.message || 'Unable to add employee.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-2xl font-semibold">Add Employee</h2>
        <p className="mt-2 text-sm text-slate-400">Create a new employee record with performance and skill details.</p>
      </div>
      {error && <Toast message={error} type="error" />}
      {message && <Toast message={message} />}
      <form className="grid gap-6 rounded-3xl border border-slate-800/70 bg-slate-950/80 p-6 shadow-soft body light:border-slate-200 light:bg-white/90" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm text-slate-300">Full name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Email address</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Department</span>
            <input
              type="text"
              name="department"
              value={form.department}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Skills</span>
            <input
              type="text"
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
              required
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Performance score</span>
            <input
              type="number"
              name="performanceScore"
              value={form.performanceScore}
              onChange={handleChange}
              min="0"
              max="100"
              required
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Experience (years)</span>
            <input
              type="number"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              min="0"
              required
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Saving employee...' : 'Save Employee'}
        </button>
      </form>
    </div>
  );
}

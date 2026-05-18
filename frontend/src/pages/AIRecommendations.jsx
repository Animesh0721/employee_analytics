import { useEffect, useState } from 'react';
import api from '../services/api';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';

const types = [
  { value: 'promotion', label: 'Promotion recommendation' },
  { value: 'training', label: 'Training suggestions' },
  { value: 'feedback', label: 'AI feedback generation' },
  { value: 'ranking', label: 'Employee ranking' },
];

export default function AIRecommendations() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [prompt, setPrompt] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [type, setType] = useState('promotion');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        setLoading(true);
        const response = await api.get('/employees');
        setEmployees(response.data);
      } catch (err) {
        setError(err.message || 'Could not load employees.');
      } finally {
        setLoading(false);
      }
    };
    loadEmployees();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError('');
      setBusy(true);
      setOutput('');
      const response = await api.post('/ai/recommend', { type, employeeId: employeeId || undefined, prompt });
      setOutput(response.data.analysis);
    } catch (err) {
      setError(err.message || 'AI request failed.');
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="space-y-6">
      {error && <Toast message={error} type="error" />}
      <div className="card">
        <h2 className="text-2xl font-semibold">AI Recommendation Engine</h2>
        <p className="mt-2 text-sm text-slate-400">Generate promotion suggestions, training feedback, and ranking analysis powered by AI.</p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-5 rounded-3xl border border-slate-800/70 bg-slate-950/80 p-6 shadow-soft body light:border-slate-200 light:bg-white/90">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm text-slate-300">Recommendation type</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            >
              {types.map((item) => (
                <option key={item.value} value={item.value}>{item.label}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Target employee (optional)</span>
            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            >
              <option value="">All employees</option>
              {employees.map((employee) => (
                <option key={employee._id} value={employee._id}>{employee.name}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="block">
          <span className="text-sm text-slate-300">Custom prompt (optional)</span>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows="5"
            placeholder="Ask AI to analyze career growth, training plans, or education gaps for the team."
            className="mt-2 w-full rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-4 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {busy ? 'Getting insights...' : 'Generate recommendation'}
        </button>
      </form>
      {output && (
        <div className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-6 text-sm leading-7 text-slate-100 body light:border-slate-200 light:bg-white/90 light:text-slate-950">
          <h3 className="text-xl font-semibold">AI Output</h3>
          <pre className="whitespace-pre-wrap break-words text-sm text-slate-200 body light:text-slate-950">{output}</pre>
        </div>
      )}
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { Bar, Pie, ResponsiveContainer, BarChart, PieChart, Pie as RePie, Cell, Tooltip } from 'recharts';
import Spinner from '../components/Spinner';

const colors = ['#38bdf8', '#60a5fa', '#f97316', '#a855f7', '#22c55e'];

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const response = await api.get('/employees');
        setEmployees(response.data);
      } catch (err) {
        setError(err.message || 'Unable to load employees');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const summary = useMemo(() => {
    const total = employees.length;
    const avgScore = total ? Math.round(employees.reduce((sum, emp) => sum + emp.performanceScore, 0) / total) : 0;
    const averageExperience = total ? (employees.reduce((sum, emp) => sum + emp.experience, 0) / total).toFixed(1) : 0;
    return { total, avgScore, averageExperience };
  }, [employees]);

  const departments = useMemo(() => {
    const count = employees.reduce((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(count).map(([department, value]) => ({ department, value }));
  }, [employees]);

  const topPerformers = useMemo(() => {
    return employees
      .slice()
      .sort((a, b) => b.performanceScore - a.performanceScore)
      .slice(0, 4);
  }, [employees]);

  if (loading) return <Spinner />;

  return (
    <div className="space-y-6">
      {error && <p className="rounded-3xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</p>}
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="card">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Total employees</p>
          <h2 className="mt-4 text-4xl font-semibold">{summary.total}</h2>
          <p className="mt-2 text-sm text-slate-400">Active employee records in your HR system.</p>
        </div>
        <div className="card">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Avg performance</p>
          <h2 className="mt-4 text-4xl font-semibold">{summary.avgScore}%</h2>
          <p className="mt-2 text-sm text-slate-400">Average score across all departments.</p>
        </div>
        <div className="card">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Avg experience</p>
          <h2 className="mt-4 text-4xl font-semibold">{summary.averageExperience} yrs</h2>
          <p className="mt-2 text-sm text-slate-400">Average team experience in years.</p>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <div className="card">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Department distribution</h3>
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <RePie data={departments} dataKey="value" nameKey="department" outerRadius={100} fill="#38bdf8" label>
                  {departments.map((entry, index) => (
                    <Cell key={entry.department} fill={colors[index % colors.length]} />
                  ))}
                </RePie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold">Performance by employee</h3>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topPerformers} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <Tooltip />
                <Bar dataKey="performanceScore" fill="#38bdf8" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold">Top performers</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {topPerformers.map((employee) => (
            <div key={employee._id} className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-4 body light:border-slate-200 light:bg-white/90">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400">{employee.department}</p>
                  <h4 className="mt-1 text-xl font-semibold">{employee.name}</h4>
                </div>
                <span className="rounded-2xl bg-sky-500/10 px-3 py-1 text-sm text-sky-300">{employee.performanceScore}%</span>
              </div>
              <p className="mt-3 text-sm text-slate-400">Skills: {employee.skills.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

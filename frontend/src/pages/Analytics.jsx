import { useEffect, useMemo, useState } from 'react';
import { BarChart, Bar, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import api from '../services/api';
import Spinner from '../components/Spinner';

const palette = ['#38bdf8', '#60a5fa', '#f97316', '#a855f7', '#22c55e', '#f59e0b'];

export default function Analytics() {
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
        setError(err.message || 'Unable to load analytics.');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const scoreChartData = useMemo(() => {
    return employees.map((employee) => ({ name: employee.name, score: employee.performanceScore }));
  }, [employees]);

  const departmentData = useMemo(() => {
    const totals = employees.reduce((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(totals).map(([department, value]) => ({ department, value }));
  }, [employees]);

  const experienceData = useMemo(() => {
    const buckets = employees.reduce((acc, emp) => {
      const range = emp.experience < 2 ? '0-1 yrs' : emp.experience < 5 ? '2-4 yrs' : '5+ yrs';
      acc[range] = (acc[range] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(buckets).map(([range, value]) => ({ range, value }));
  }, [employees]);

  if (loading) return <Spinner />;

  return (
    <div className="space-y-6">
      {error && <div className="rounded-3xl bg-rose-500/10 p-5 text-sm text-rose-200">{error}</div>}
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="card">
          <h3 className="text-lg font-semibold">Performance breakdown</h3>
          <p className="mt-2 text-sm text-slate-400">Key score details for the team.</p>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreChartData.slice(0, 6)}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="score" fill="#38bdf8" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold">Department analytics</h3>
          <p className="mt-2 text-sm text-slate-400">Team size by department.</p>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={departmentData} dataKey="value" nameKey="department" outerRadius={90} label>
                  {departmentData.map((entry, index) => (
                    <Cell key={entry.department} fill={palette[index % palette.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold">Experience distribution</h3>
          <p className="mt-2 text-sm text-slate-400">Experience levels across your workforce.</p>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={experienceData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="card">
        <h3 className="text-lg font-semibold">Top contributors</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {employees
            .slice()
            .sort((a, b) => b.performanceScore - a.performanceScore)
            .slice(0, 4)
            .map((employee) => (
              <div key={employee._id} className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-4 body light:border-slate-200 light:bg-white/90">
                <p className="text-sm text-slate-400">{employee.department}</p>
                <h4 className="mt-2 text-xl font-semibold">{employee.name}</h4>
                <p className="mt-2 text-sm text-slate-300">Score: {employee.performanceScore}%</p>
                <p className="mt-1 text-sm text-slate-400">Exp: {employee.experience} yrs</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

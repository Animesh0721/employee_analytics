import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';

const filterInitial = { department: '', name: '', skill: '', minScore: '', maxScore: '' };

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [filters, setFilters] = useState(filterInitial);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', department: '', skills: '', performanceScore: 0, experience: 0 });

  const fetchEmployees = async (query = {}) => {
    try {
      setLoading(true);
      const response = await api.get('/employees/search', { params: query });
      setEmployees(response.data);
    } catch (err) {
      setError(err.message || 'Unable to fetch employees.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const applyFilters = (event) => {
    event.preventDefault();
    fetchEmployees(filters);
  };

  const handleDelete = async (id) => {
    try {
      setMessage('');
      await api.delete(`/employees/${id}`);
      setMessage('Employee deleted successfully.');
      fetchEmployees(filters);
    } catch (err) {
      setError(err.message || 'Could not delete employee.');
    }
  };

  const handleEdit = (employee) => {
    setEditing(employee);
    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      skills: employee.skills.join(', '),
      performanceScore: employee.performanceScore,
      experience: employee.experience,
    });
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitEdit = async (event) => {
    event.preventDefault();
    try {
      setError('');
      setMessage('');
      const payload = {
        ...form,
        skills: form.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        performanceScore: Number(form.performanceScore),
        experience: Number(form.experience),
      };
      await api.put(`/employees/${editing._id}`, payload);
      setMessage('Employee updated successfully.');
      setEditing(null);
      fetchEmployees(filters);
    } catch (err) {
      setError(err.message || 'Unable to update employee.');
    }
  };

  const departmentOptions = useMemo(
    () => [...new Set(employees.map((employee) => employee.department))],
    [employees]
  );

  if (loading) return <Spinner />;

  return (
    <div className="space-y-6">
      {error && <Toast message={error} type="error" />}
      {message && <Toast message={message} />}
      <div className="card">
        <h2 className="text-2xl font-semibold">Employee List</h2>
        <p className="mt-2 text-sm text-slate-400">Search, filter, update, and manage employee records.</p>
      </div>
      <form onSubmit={applyFilters} className="grid gap-4 rounded-3xl border border-slate-800/70 bg-slate-950/80 p-5 shadow-soft body light:border-slate-200 light:bg-white/90 sm:grid-cols-2 xl:grid-cols-4">
        <input
          type="text"
          name="name"
          value={filters.name}
          onChange={(e) => setFilters((prev) => ({ ...prev, name: e.target.value }))}
          placeholder="Search by name"
          className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
        />
        <input
          type="text"
          name="department"
          value={filters.department}
          onChange={(e) => setFilters((prev) => ({ ...prev, department: e.target.value }))}
          placeholder="Department"
          className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
        />
        <input
          type="text"
          name="skill"
          value={filters.skill}
          onChange={(e) => setFilters((prev) => ({ ...prev, skill: e.target.value }))}
          placeholder="Skill"
          className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="number"
            name="minScore"
            value={filters.minScore}
            onChange={(e) => setFilters((prev) => ({ ...prev, minScore: e.target.value }))}
            placeholder="Min score"
            className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
          />
          <input
            type="number"
            name="maxScore"
            value={filters.maxScore}
            onChange={(e) => setFilters((prev) => ({ ...prev, maxScore: e.target.value }))}
            placeholder="Max score"
            className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
          />
        </div>
        <div className="flex items-center gap-3 sm:col-span-2 xl:col-span-4">
          <button type="submit" className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
            Apply filters
          </button>
          <button
            type="button"
            onClick={() => {
              setFilters(filterInitial);
              fetchEmployees();
            }}
            className="rounded-3xl border border-slate-700/60 bg-slate-900/80 px-5 py-3 text-sm text-slate-100 transition hover:border-slate-500 hover:bg-slate-800/90 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
          >
            Reset
          </button>
        </div>
      </form>

      {editing && (
        <form onSubmit={submitEdit} className="card">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold">Update employee</h3>
              <p className="mt-1 text-sm text-slate-400">Edit employee details and save changes.</p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-3xl border border-slate-700/60 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:bg-slate-800/90 body light:border-slate-300 light:bg-slate-50 light:text-slate-950"
            >
              Cancel
            </button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <input name="name" value={form.name} onChange={handleFormChange} placeholder="Name" className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950" required />
            <input name="email" value={form.email} onChange={handleFormChange} placeholder="Email" className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950" required />
            <input name="department" value={form.department} onChange={handleFormChange} placeholder="Department" className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950" required />
            <input name="skills" value={form.skills} onChange={handleFormChange} placeholder="Skills" className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950" required />
            <input type="number" name="performanceScore" value={form.performanceScore} onChange={handleFormChange} placeholder="Performance score" min="0" max="100" className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950" required />
            <input type="number" name="experience" value={form.experience} onChange={handleFormChange} placeholder="Experience" min="0" className="rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 body light:border-slate-300 light:bg-slate-50 light:text-slate-950" required />
          </div>
          <button className="mt-5 rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
            Save changes
          </button>
        </form>
      )}

      <div className="overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-950/80 shadow-soft body light:border-slate-200 light:bg-white/90">
        <table className="min-w-full divide-y divide-slate-800 text-sm">
          <thead className="bg-slate-900 text-slate-400 body light:bg-slate-50 light:text-slate-500">
            <tr>
              <th className="px-5 py-4 text-left">Name</th>
              <th className="px-5 py-4 text-left">Department</th>
              <th className="px-5 py-4 text-left">Skills</th>
              <th className="px-5 py-4 text-left">Score</th>
              <th className="px-5 py-4 text-left">Exp</th>
              <th className="px-5 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-950 body light:bg-white">
            {employees.map((employee) => (
              <tr key={employee._id} className="hover:bg-slate-900/70 body light:hover:bg-slate-100">
                <td className="px-5 py-4">{employee.name}</td>
                <td className="px-5 py-4">{employee.department}</td>
                <td className="px-5 py-4">{employee.skills.join(', ')}</td>
                <td className="px-5 py-4">{employee.performanceScore}%</td>
                <td className="px-5 py-4">{employee.experience}</td>
                <td className="px-5 py-4 space-x-2">
                  <button onClick={() => handleEdit(employee)} className="rounded-2xl bg-sky-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-400">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(employee._id)} className="rounded-2xl bg-rose-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-400">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

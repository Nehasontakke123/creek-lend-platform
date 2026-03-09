"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, ShieldCheck } from 'lucide-react';

export default function AdminDashboard() {
  const [apps, setApps] = useState([]);
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem('adminToken');
    if (savedToken) {
      setToken(savedToken);
      fetchApps(savedToken);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/admin/login', { email, password });
      setToken(res.data.token);
      localStorage.setItem('adminToken', res.data.token);
      fetchApps(res.data.token);
    } catch (err) {
      alert('Login failed');
    }
  };

  const fetchApps = async (authToken, queryParams = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams(queryParams).toString();
      const res = await axios.get(`http://localhost:5000/api/admin/applications?${params}`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      setApps(res.data);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        setToken(null);
        localStorage.removeItem('adminToken');
      }
    }
    setLoading(false);
  };

  const handleFilter = () => {
    fetchApps(token, { status: statusFilter, country: countryFilter, search });
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/admin/applications/${id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchApps(token, { status: statusFilter, country: countryFilter, search });
    } catch (error) {
      alert('Update failed');
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="glass-card p-10 max-w-sm w-full space-y-6">
          <div className="flex justify-center mb-6">
             <ShieldCheck size={48} className="text-blue-500" />
          </div>
          <h2 className="text-2xl font-bold text-center">Admin Login</h2>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required className="glass-input w-full" />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required className="glass-input w-full" />
          <button type="submit" className="btn-primary w-full">Access Secure Panel</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-extrabold flex items-center gap-3">
          <ShieldCheck className="text-blue-500" /> Admin Dashboard
        </h1>
        <button onClick={() => { setToken(null); localStorage.removeItem('adminToken'); }} className="btn-secondary text-sm px-4 py-2">
          Logout
        </button>
      </div>

      <div className="glass-card p-6 mb-8 flex flex-wrap gap-4 items-end">
        <div className="flex-grow">
          <label className="block text-xs font-semibold mb-2">Search Name/Email</label>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} className="glass-input w-full pl-10" placeholder="Search borrowers..." />
          </div>
        </div>
        
        <div>
          <label className="block text-xs font-semibold mb-2">Country</label>
          <select value={countryFilter} onChange={e => setCountryFilter(e.target.value)} className="glass-input bg-[var(--card)] text-black dark:text-white">
            <option value="">All Countries</option>
            <option value="US">US</option>
            <option value="CA">Canada</option>
            <option value="IN">India</option>
          </select>
        </div>

        <div>
           <label className="block text-xs font-semibold mb-2">Status</label>
           <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="glass-input bg-[var(--card)] text-black dark:text-white">
             <option value="">All Statuses</option>
             <option value="Pending">Pending</option>
             <option value="Under Review">Under Review</option>
             <option value="Approved">Approved</option>
             <option value="Rejected">Rejected</option>
           </select>
        </div>

        <button onClick={handleFilter} className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-2 h-[42px] flex items-center gap-2 font-medium transition-all">
          <Filter size={16} /> Filter
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? <p className="p-8 text-center text-gray-500">Loading applications...</p> : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] bg-gray-50 dark:bg-slate-800/50">
                <th className="p-4 font-semibold text-sm">ID</th>
                <th className="p-4 font-semibold text-sm">Applicant</th>
                <th className="p-4 font-semibold text-sm">Country</th>
                <th className="p-4 font-semibold text-sm">Date</th>
                <th className="p-4 font-semibold text-sm">Status</th>
                <th className="p-4 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {apps.length === 0 ? (
                <tr><td colSpan="6" className="p-8 text-center text-gray-500">No applications found.</td></tr>
              ) : apps.map(app => (
                <tr key={app.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 text-sm font-medium">#{app.id}</td>
                  <td className="p-4">
                    <p className="font-semibold">{app.first_name} {app.last_name}</p>
                    <p className="text-xs text-gray-500">{app.email}</p>
                  </td>
                  <td className="p-4 text-sm font-medium text-gray-500">{app.country}</td>
                  <td className="p-4 text-sm text-gray-500">{new Date(app.created_at).toLocaleDateString()}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      app.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                      app.status === 'Under Review' ? 'bg-blue-100 text-blue-800' :
                      app.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                      'bg-red-100 text-red-800'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <select 
                      value={app.status} 
                      onChange={(e) => handleStatusUpdate(app.id, e.target.value)}
                      className="text-sm bg-[var(--card)] border border-[var(--border)] rounded px-2 py-1 outline-none text-black dark:text-white"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

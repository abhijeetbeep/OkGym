import { useState } from 'react';
import { motion } from 'framer-motion';
import { expenses } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { DollarSign, Plus, Download, Filter, Search, Check, Clock, RefreshCw, Briefcase } from 'lucide-react';

const catColors = { Rent: '#8B5CF6', Salary: '#3B82F6', Utilities: '#F59E0B', Maintenance: '#EF4444', Marketing: '#EC4899', Supplies: '#22C55E', Insurance: '#14B8A6' };

export default function ExpenseManagement() {
  const [search, setSearch] = useState('');

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const paid = expenses.filter(e => e.status === 'Paid').reduce((s, e) => s + e.amount, 0);
  const pending = expenses.filter(e => e.status === 'Pending').reduce((s, e) => s + e.amount, 0);
  const recurring = expenses.filter(e => e.recurring).reduce((s, e) => s + e.amount, 0);

  const byCategory = Object.entries(
    expenses.reduce((acc, e) => { acc[e.category] = (acc[e.category] || 0) + e.amount; return acc; }, {})
  ).map(([name, value]) => ({ name, value, color: catColors[name] || '#6B7280' }));

  const filtered = expenses.filter(e =>
    !search || e.description.toLowerCase().includes(search.toLowerCase()) || e.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Expense Management</h1>
          <p className="admin-page-subtitle">Track and manage all expenses</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <button className="btn btn-outline"><Download size={16} /> Export</button>
          <button className="btn btn-primary"><Plus size={16} /> Add Expense</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Total Expenses', value: formatCurrency(total), icon: DollarSign, color: '#EF4444' },
          { label: 'Paid', value: formatCurrency(paid), icon: Check, color: '#22C55E' },
          { label: 'Pending', value: formatCurrency(pending), icon: Clock, color: '#F59E0B' },
          { label: 'Recurring', value: formatCurrency(recurring), icon: RefreshCw, color: '#8B5CF6' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
              <div className="stat-label">{s.label}</div>
              <s.icon size={16} style={{ color: s.color }} />
            </div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Chart + Table Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>
        {/* Pie Chart */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card" style={{ padding: 'var(--space-lg)' }}>
          <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-md)' }}>By Category</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={byCategory} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {byCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', color: 'var(--text)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)', marginTop: 'var(--space-md)' }}>
            {byCategory.map(cat => (
              <div key={cat.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: cat.color }} />
                  {cat.name}
                </div>
                <span style={{ fontWeight: 600 }}>{formatCurrency(cat.value)}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Table */}
        <div>
          <div className="search-bar" style={{ marginBottom: 'var(--space-md)' }}>
            <Search size={16} className="search-icon" />
            <input className="input" placeholder="Search expenses..." value={search}
              onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>Category</th><th>Description</th><th>Vendor</th><th>Amount</th><th>Date</th><th>Type</th><th>Status</th></tr>
              </thead>
              <tbody>
                {filtered.map((exp, i) => (
                  <motion.tr key={exp.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: catColors[exp.category] || '#6B7280' }} />
                        {exp.category}
                      </span>
                    </td>
                    <td>{exp.description}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{exp.vendor}</td>
                    <td><strong>{formatCurrency(exp.amount)}</strong></td>
                    <td>{formatDate(exp.date)}</td>
                    <td>{exp.recurring ? <span className="badge badge-info"><RefreshCw size={9} /> Recurring</span> : <span className="badge badge-neutral">One-time</span>}</td>
                    <td><span className={`badge ${exp.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>{exp.status}</span></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

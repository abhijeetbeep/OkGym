import { useState } from 'react';
import { motion } from 'framer-motion';
import { staff } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';
import { Search, Plus, Download, Phone, Clock, MapPin, User, Calendar, Shield, MoreVertical } from 'lucide-react';

const roleColors = { 'Front Desk': '#3B82F6', 'Housekeeping': '#22C55E', 'Branch Manager': '#8B5CF6', 'Sales Executive': '#EC4899', 'Maintenance': '#F59E0B' };

export default function StaffManagement() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const roles = ['All', ...new Set(staff.map(s => s.role))];

  const filtered = staff.filter(s =>
    (!search || s.name.toLowerCase().includes(search.toLowerCase())) &&
    (roleFilter === 'All' || s.role === roleFilter)
  );

  const totalSalary = staff.reduce((s, st) => s + st.salary, 0);
  const activeCount = staff.filter(s => s.status === 'Active').length;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Staff Management</h1>
          <p className="admin-page-subtitle">{staff.length} staff members — Monthly payroll: {formatCurrency(totalSalary)}</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Add Staff</button>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Total Staff', value: staff.length, color: '#8B5CF6' },
          { label: 'Active', value: activeCount, color: '#22C55E' },
          { label: 'On Leave', value: staff.length - activeCount, color: '#F59E0B' },
          { label: 'Monthly Payroll', value: formatCurrency(totalSalary), color: '#3B82F6' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)', flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 250 }}>
          <Search size={16} className="search-icon" />
          <input className="input" placeholder="Search staff..." value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="card-scroll" style={{ gap: 'var(--space-xs)' }}>
          {roles.map(r => (
            <button key={r} className={`chip ${roleFilter === r ? 'active' : ''}`}
              onClick={() => setRoleFilter(r)}>{r}</button>
          ))}
        </div>
      </div>

      {/* Staff Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-md)' }}>
        {filtered.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="card" style={{ padding: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                <div className="avatar">
                  <div className="avatar-fallback">{s.name.split(' ').map(n => n[0]).join('')}</div>
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>{s.name}</div>
                  <span className="badge" style={{ background: `${roleColors[s.role] || '#6B7280'}15`, color: roleColors[s.role] || '#6B7280' }}>{s.role}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                <span className={`badge ${s.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>{s.status}</span>
                <button className="btn btn-icon-sm btn-ghost"><MoreVertical size={16} /></button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-sm)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}><MapPin size={12} /> {s.branch}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}><Phone size={12} /> {s.phone}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}><Clock size={12} /> {s.shift}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}><Calendar size={12} /> Since {s.joinDate}</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-md)', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Salary</div>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{formatCurrency(s.salary)}</div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Attendance</div>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', color: s.attendance >= 90 ? 'var(--success)' : 'var(--warning)' }}>{s.attendance}%</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

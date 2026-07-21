import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { membersList } from '../../data/mockData';
import { getInitials, formatDate } from '../../utils/formatters';
import { Search, X, Filter, Plus, ChevronRight, Download } from 'lucide-react';

export default function MemberManagement() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const statuses = ['All', 'Active', 'Expiring', 'Expired', 'Frozen'];
  const filtered = membersList.filter(m =>
    (!search || m.name.toLowerCase().includes(search.toLowerCase())) &&
    (statusFilter === 'All' || m.status === statusFilter)
  );

  const statusColors = { Active: 'badge-success', Expiring: 'badge-warning', Expired: 'badge-danger', Frozen: 'badge-info' };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Members</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>
            {membersList.length} total members
          </p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <button className="btn btn-secondary"><Download size={16} /> Export</button>
          <button className="btn btn-primary"><Plus size={16} /> Add Member</button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)', alignItems: 'center' }}>
        <div className="search-bar" style={{ maxWidth: 320 }}>
          <Search size={18} className="search-icon" />
          <input className="input" placeholder="Search members..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
          {search && <button className="search-clear" onClick={() => setSearch('')}><X size={14} /></button>}
        </div>
        <div className="tab-bar" style={{ padding: 3 }}>
          {statuses.map(s => (
            <button key={s} className={`tab-item ${statusFilter === s ? 'active' : ''}`}
              onClick={() => setStatusFilter(s)} style={{ padding: '8px 16px' }}>{s}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Expiry</th>
              <th>Attendance</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => (
              <motion.tr key={m.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }} style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/admin/members/${m.id}`)}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                    <div className="avatar avatar-sm"><div className="avatar-fallback" style={{ fontSize: '11px' }}>{getInitials(m.name)}</div></div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{m.name}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{m.phone}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-primary">{m.plan}</span></td>
                <td><span className={`badge ${statusColors[m.status] || 'badge-neutral'}`}>{m.status}</span></td>
                <td style={{ fontSize: 'var(--text-sm)' }}>{formatDate(m.joinDate)}</td>
                <td style={{ fontSize: 'var(--text-sm)' }}>{formatDate(m.expiry)}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <div className="progress-bar" style={{ width: 60, height: 4 }}>
                      <div className="progress-bar-fill" style={{
                        width: `${m.attendance}%`,
                        background: m.attendance >= 80 ? 'var(--success)' : m.attendance >= 60 ? 'var(--warning)' : 'var(--danger)'
                      }} />
                    </div>
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)' }}>{m.attendance}%</span>
                  </div>
                </td>
                <td><ChevronRight size={16} style={{ color: 'var(--text-muted)' }} /></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

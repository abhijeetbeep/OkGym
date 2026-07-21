import { motion } from 'framer-motion';
import { auditLog } from '../../data/mockData';
import { Search, Filter, Download, User, Clock, Shield, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const actionColors = {
  'Member Created': '#22C55E', 'Payment Recorded': '#3B82F6', 'Plan Frozen': '#F59E0B',
  'Trainer Schedule Updated': '#8B5CF6', 'Expense Approved': '#14B8A6', 'Refund Processed': '#EF4444',
  'Role Updated': '#EC4899', 'Equipment Added': '#F59E0B',
};

export default function AuditLog() {
  const [search, setSearch] = useState('');
  const filtered = auditLog.filter(log =>
    !search ||
    log.action.toLowerCase().includes(search.toLowerCase()) ||
    log.user.toLowerCase().includes(search.toLowerCase()) ||
    log.target.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Audit Log</h1>
          <p className="admin-page-subtitle">Complete activity trail — {auditLog.length} entries</p>
        </div>
        <button className="btn btn-outline"><Download size={16} /> Export Log</button>
      </div>

      <div className="search-bar" style={{ marginBottom: 'var(--space-xl)', maxWidth: 400 }}>
        <Search size={16} className="search-icon" />
        <input className="input" placeholder="Search actions, users, targets..." value={search}
          onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.map((log, i) => (
          <motion.div key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: i * 0.03 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base) var(--space-lg)',
              borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none'
            }}>
            {/* Timeline dot */}
            <div style={{
              width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
              background: actionColors[log.action] || '#6B7280',
              boxShadow: `0 0 8px ${actionColors[log.action] || '#6B7280'}40`
            }} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', flexWrap: 'wrap', marginBottom: 2 }}>
                <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: actionColors[log.action] || 'var(--text)' }}>
                  {log.action}
                </span>
                <ArrowRight size={12} style={{ color: 'var(--text-muted)' }} />
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{log.target}</span>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginBottom: 4 }}>{log.details}</p>
              <div style={{ display: 'flex', gap: 'var(--space-lg)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><User size={10} /> {log.user}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Shield size={10} /> {log.role}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} /> {log.timestamp}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { incidents } from '../../data/mockData';
import { formatDate } from '../../utils/formatters';
import { AlertTriangle, ShieldAlert, Wrench, MessageSquare, Plus, Clock, MapPin, User, Check, AlertCircle } from 'lucide-react';

const typeConfig = { Injury: { icon: ShieldAlert, color: '#EF4444' }, Equipment: { icon: Wrench, color: '#F59E0B' }, Complaint: { icon: MessageSquare, color: '#3B82F6' } };
const severityColors = { High: '#EF4444', Medium: '#F59E0B', Low: '#3B82F6' };
const statusConfig = { Resolved: { badge: 'badge-success', icon: Check }, 'In Progress': { badge: 'badge-warning', icon: Clock }, Open: { badge: 'badge-danger', icon: AlertCircle } };

export default function IncidentManagement() {
  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Incident Management</h1>
          <p className="admin-page-subtitle">{incidents.length} incidents recorded</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Report Incident</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Total Incidents', value: incidents.length, color: '#8B5CF6' },
          { label: 'Resolved', value: incidents.filter(i => i.status === 'Resolved').length, color: '#22C55E' },
          { label: 'In Progress', value: incidents.filter(i => i.status === 'In Progress').length, color: '#F59E0B' },
          { label: 'Injuries', value: incidents.filter(i => i.type === 'Injury').length, color: '#EF4444' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        {incidents.map((inc, i) => {
          const tc = typeConfig[inc.type] || typeConfig.Complaint;
          const sc = statusConfig[inc.status] || statusConfig.Open;
          const TypeIcon = tc.icon;
          const StIcon = sc.icon;
          return (
            <motion.div key={inc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card" style={{ padding: 'var(--space-lg)', borderLeft: `3px solid ${tc.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: `${tc.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <TypeIcon size={18} style={{ color: tc.color }} />
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 700, marginBottom: 4 }}>{inc.title}</h3>
                    <div style={{ display: 'flex', gap: 'var(--space-md)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                      <span className="badge" style={{ background: `${tc.color}15`, color: tc.color, fontSize: 9 }}>{inc.type}</span>
                      <span className="badge" style={{ background: `${severityColors[inc.severity]}15`, color: severityColors[inc.severity], fontSize: 9 }}>{inc.severity}</span>
                    </div>
                  </div>
                </div>
                <span className={`badge ${sc.badge}`}><StIcon size={10} /> {inc.status}</span>
              </div>

              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-md)' }}>
                {inc.description}
              </p>

              {inc.resolution && (
                <div style={{ background: 'rgba(34,197,94,0.05)', borderRadius: 'var(--radius-md)', padding: 'var(--space-sm) var(--space-base)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
                  <strong style={{ color: 'var(--success)' }}>Resolution:</strong>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>{inc.resolution}</span>
                </div>
              )}

              <div style={{ display: 'flex', gap: 'var(--space-xl)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><User size={10} /> {inc.reportedBy}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={10} /> {inc.location}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} /> {formatDate(inc.date)} {inc.time}</span>
                {inc.memberInvolved && <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><AlertTriangle size={10} /> {inc.memberInvolved}</span>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

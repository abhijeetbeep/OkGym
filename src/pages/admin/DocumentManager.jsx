import { motion } from 'framer-motion';
import { complianceDocs } from '../../data/mockData';
import { formatDate } from '../../utils/formatters';
import { FileText, Upload, AlertTriangle, Check, Clock, Shield, Calendar, MapPin, Download, Eye } from 'lucide-react';

const statusConfig = { Valid: { color: '#22C55E', badge: 'badge-success' }, Expired: { color: '#EF4444', badge: 'badge-danger' }, 'Expiring Soon': { color: '#F59E0B', badge: 'badge-warning' } };
const typeIcons = { License: '📋', Certificate: '📜', Insurance: '🛡️', Registration: '📝' };

export default function DocumentManager() {
  const valid = complianceDocs.filter(d => d.status === 'Valid').length;
  const expired = complianceDocs.filter(d => d.status === 'Expired').length;
  const expiring = complianceDocs.filter(d => d.status === 'Expiring Soon').length;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Compliance & Documents</h1>
          <p className="admin-page-subtitle">Licenses, certificates, and legal documents</p>
        </div>
        <button className="btn btn-primary"><Upload size={16} /> Upload Document</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Total Documents', value: complianceDocs.length, color: '#8B5CF6' },
          { label: 'Valid', value: valid, color: '#22C55E' },
          { label: 'Expiring Soon', value: expiring, color: '#F59E0B' },
          { label: 'Expired', value: expired, color: '#EF4444' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Alerts */}
      {(expired > 0 || expiring > 0) && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base) var(--space-lg)',
            background: expired > 0 ? 'rgba(239,68,68,0.08)' : 'rgba(245,158,11,0.08)',
            borderRadius: 'var(--radius-lg)', border: `1px solid ${expired > 0 ? 'rgba(239,68,68,0.2)' : 'rgba(245,158,11,0.2)'}`,
            marginBottom: 'var(--space-xl)'
          }}>
          <AlertTriangle size={20} style={{ color: expired > 0 ? 'var(--danger)' : 'var(--warning)' }} />
          <span style={{ fontSize: 'var(--text-sm)' }}>
            {expired > 0 && <strong style={{ color: 'var(--danger)' }}>{expired} expired document(s).</strong>}
            {expiring > 0 && <> <strong style={{ color: 'var(--warning)' }}>{expiring} document(s) expiring soon.</strong></>}
            {' '}Please renew immediately.
          </span>
        </motion.div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-md)' }}>
        {complianceDocs.map((doc, i) => {
          const sc = statusConfig[doc.status] || statusConfig.Valid;
          return (
            <motion.div key={doc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card" style={{ padding: 'var(--space-lg)', borderLeft: `3px solid ${sc.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <span style={{ fontSize: '28px' }}>{typeIcons[doc.type] || '📄'}</span>
                  <div>
                    <h3 style={{ fontWeight: 700, marginBottom: 2 }}>{doc.name}</h3>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{doc.type}</span>
                  </div>
                </div>
                <span className={`badge ${sc.badge}`}>{doc.status}</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-sm)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} /> {doc.branch}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={12} /> Issued: {formatDate(doc.issueDate)}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: sc.color }}><Clock size={12} /> Expires: {formatDate(doc.expiryDate)}</span>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                <button className="btn btn-outline btn-sm" style={{ flex: 1 }}><Eye size={14} /> View</button>
                <button className="btn btn-outline btn-sm" style={{ flex: 1 }}><Download size={14} /> Download</button>
                {doc.status === 'Expired' && <button className="btn btn-sm" style={{ background: 'var(--danger)', color: 'white', flex: 1 }}>Renew</button>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

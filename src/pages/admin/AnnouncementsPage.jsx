import { motion } from 'framer-motion';
import { announcements } from '../../data/mockData';
import { formatDate } from '../../utils/formatters';
import { Plus, Send, Clock, Eye, Edit2, Trash2, Megaphone } from 'lucide-react';

export default function AnnouncementsPage() {
  const statusColors = { Sent: 'badge-success', Scheduled: 'badge-warning', Draft: 'badge-neutral' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Announcements</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>Notify members & staff</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> New Announcement</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
        {announcements.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="card" style={{ padding: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 'var(--radius-lg)',
                  background: 'rgba(139,92,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--primary-light)', flexShrink: 0
                }}><Megaphone size={20} /></div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 'var(--text-base)', marginBottom: 4 }}>{a.title}</h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{a.message}</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-xs)', flexShrink: 0, marginLeft: 'var(--space-md)' }}>
                <button className="btn btn-icon-sm btn-ghost"><Edit2 size={14} /></button>
                <button className="btn btn-icon-sm btn-ghost"><Trash2 size={14} style={{ color: 'var(--danger)' }} /></button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', paddingTop: 'var(--space-md)',
              borderTop: '1px solid var(--border)' }}>
              <span className={`badge ${statusColors[a.status]}`}>
                {a.status === 'Sent' ? <Send size={10} /> : <Clock size={10} />} {a.status}
              </span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{formatDate(a.date)}</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Audience: {a.audience}</span>
              {a.reads > 0 && (
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Eye size={10} /> {a.reads} reads
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

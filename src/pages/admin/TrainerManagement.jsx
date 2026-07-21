import { motion } from 'framer-motion';
import { trainers } from '../../data/mockData';
import { getInitials, formatCurrency } from '../../utils/formatters';
import { Plus, Star, Users, ChevronRight, MoreVertical } from 'lucide-react';

export default function TrainerManagement() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Trainers</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>{trainers.length} trainers</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Add Trainer</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-lg)' }}>
        {trainers.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="card" style={{ padding: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div className="avatar avatar-xl">
                  <div className="avatar-fallback">{getInitials(t.name)}</div>
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <h3 style={{ fontWeight: 700 }}>{t.name}</h3>
                    {t.available && <div className="status-dot active" />}
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-light)' }}>{t.specialization}</p>
                </div>
              </div>
              <button className="btn btn-icon-sm btn-ghost"><MoreVertical size={16} /></button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-base)' }}>
              <div style={{ textAlign: 'center', padding: 'var(--space-sm)', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
                  <Star size={12} fill="#D9FF3F" color="#D9FF3F" />
                  <span style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{t.rating}</span>
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Rating</div>
              </div>
              <div style={{ textAlign: 'center', padding: 'var(--space-sm)', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{t.clients}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Clients</div>
              </div>
              <div style={{ textAlign: 'center', padding: 'var(--space-sm)', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{t.reviews}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Reviews</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
              <button className="btn btn-outline btn-sm" style={{ flex: 1 }}>View Profile</button>
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>Manage</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

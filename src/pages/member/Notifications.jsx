import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { notifications } from '../../data/mockData';
import { ArrowLeft, Dumbbell, CreditCard, Trophy, Megaphone, Users, Bell } from 'lucide-react';

const iconMap = { workout: Dumbbell, payment: CreditCard, achievement: Trophy, announcement: Megaphone, trainer: Users };
const colorMap = { workout: '#8B5CF6', payment: '#22C55E', achievement: '#F59E0B', announcement: '#3B82F6', trainer: '#EC4899' };

export default function Notifications() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)', flex: 1 }}>Notifications</h1>
          <button style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-light)', fontWeight: 500 }}>Mark all read</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {notifications.map((n, i) => {
            const Icon = iconMap[n.type] || Bell;
            const color = colorMap[n.type] || '#8B5CF6';
            return (
              <motion.div key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }} className="card"
                style={{
                  display: 'flex', gap: 'var(--space-md)', padding: 'var(--space-base)',
                  borderLeft: !n.read ? `3px solid ${color}` : 'none',
                  background: !n.read ? 'rgba(139,92,246,0.04)' : 'var(--bg-card)'
                }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 'var(--radius-md)', flexShrink: 0,
                  background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color
                }}>
                  <Icon size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{n.title}</span>
                    {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: 4 }} />}
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: 4 }}>{n.message}</p>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{n.time}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

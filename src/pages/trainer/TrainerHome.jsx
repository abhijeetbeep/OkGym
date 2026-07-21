import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockTrainer, trainerSchedule, trainerEarnings } from '../../data/mockData';
import { getGreeting, getInitials, formatCurrency } from '../../utils/formatters';
import { Bell, Users, Calendar, Wallet, Clock, ChevronRight, Star, TrendingUp } from 'lucide-react';

export default function TrainerHome() {
  const navigate = useNavigate();
  const t = mockTrainer;
  const e = trainerEarnings;

  return (
    <div className="page" style={{ paddingBottom: 'calc(var(--bottom-nav-height) + 24px)' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 280,
        background: 'linear-gradient(180deg, rgba(217,255,63,0.08) 0%, transparent 100%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: 'var(--space-lg)', paddingBottom: 'var(--space-base)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <div className="avatar-ring">
              <div className="avatar avatar-lg">
                <div className="avatar-fallback" style={{ fontSize: 'var(--text-base)' }}>{getInitials(t.name)}</div>
              </div>
            </div>
            <div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{getGreeting()} 👋</p>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                {t.name.split(' ')[0]}
              </h2>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 'var(--text-sm)', color: 'var(--accent)' }}>
              <Star size={14} fill="var(--accent)" /> {t.rating}
            </span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { icon: Users, label: 'Active Clients', value: t.activeClients, color: '#8B5CF6', change: '+3' },
            { icon: Calendar, label: 'Sessions Today', value: trainerSchedule.length, color: '#3B82F6', change: '' },
            { icon: Wallet, label: 'This Month', value: formatCurrency(e.thisMonth), color: '#22C55E', change: '+9%' },
            { icon: Clock, label: 'Total Sessions', value: e.sessionsThisMonth, color: '#F59E0B', change: '+12' },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.05 }} className="stat-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="stat-card-icon" style={{ background: `${s.color}18`, color: s.color }}>
                    <Icon size={20} />
                  </div>
                  {s.change && <span className="stat-card-change positive"><TrendingUp size={10} /> {s.change}</span>}
                </div>
                <div className="stat-card-value" style={{ fontSize: 'var(--text-xl)' }}>{s.value}</div>
                <div className="stat-card-label">{s.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Today's Schedule */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section">
          <div className="section-header">
            <h3 className="section-title">Today's Schedule</h3>
            <button className="section-link" onClick={() => navigate('/trainer/schedule')}>View All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {trainerSchedule.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.05 }}
                className="card card-interactive"
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 'var(--radius-lg)', flexShrink: 0,
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--primary-light)', fontWeight: 700, fontSize: 'var(--text-sm)',
                  fontFamily: 'var(--font-display)'
                }}>
                  {s.time.split(':')[0]}
                  <span style={{ fontSize: '9px', marginLeft: 1 }}>{s.time.includes('PM') ? 'PM' : 'AM'}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-base)', marginBottom: 2 }}>{s.client}</div>
                  <div style={{ display: 'flex', gap: 'var(--space-base)' }}>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Clock size={10} /> {s.duration}
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--primary-light)' }}>{s.type}</span>
                  </div>
                </div>
                <span className="badge badge-accent">{s.status}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

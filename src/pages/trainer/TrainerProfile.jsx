import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockTrainer } from '../../data/mockData';
import { getInitials } from '../../utils/formatters';
import { useAuth } from '../../context/AuthContext';
import { Star, Award, Users, Clock, ChevronRight, Settings, HelpCircle, LogOut, Edit2 } from 'lucide-react';

export default function TrainerProfile() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const t = mockTrainer;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Profile</h1>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)', position: 'relative' }}>
            <button className="btn btn-icon-sm btn-ghost" style={{ position: 'absolute', top: 'var(--space-base)', right: 'var(--space-base)' }}>
              <Edit2 size={16} />
            </button>
            <div className="avatar-ring" style={{ margin: '0 auto var(--space-md)', width: 'fit-content' }}>
              <div className="avatar avatar-2xl">
                <div className="avatar-fallback" style={{ fontSize: 'var(--text-xl)' }}>{getInitials(t.name)}</div>
              </div>
            </div>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 2 }}>{t.name}</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-light)', marginBottom: 'var(--space-sm)' }}>{t.specialization}</p>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
              <Star size={16} fill="var(--accent)" color="var(--accent)" />
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{t.rating}</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>• {t.experience}</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
              {t.certifications.map((c, i) => (
                <span key={i} className="badge badge-primary"><Award size={10} /> {c}</span>
              ))}
            </div>

            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{t.bio}</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { icon: Users, label: 'Clients', value: t.totalClients },
            { icon: Clock, label: 'Sessions', value: t.totalSessions },
            { icon: Star, label: 'Rating', value: t.rating },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ textAlign: 'center', padding: 'var(--space-base)' }}>
              <s.icon size={18} style={{ color: 'var(--primary-light)', margin: '0 auto var(--space-xs)' }} />
              <div className="stat-card-value" style={{ fontSize: 'var(--text-xl)' }}>{s.value}</div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <div className="card" style={{ padding: 'var(--space-sm)' }}>
            {[
              { icon: Settings, label: 'Settings', path: '/trainer/settings', color: '#6B7280' },
              { icon: HelpCircle, label: 'Help & Support', path: '/trainer/help', color: '#06B6D4' },
            ].map((item, i) => (
              <button key={i} className="list-item" onClick={() => navigate(item.path)} style={{ width: '100%' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--radius-md)',
                  background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color
                }}><item.icon size={18} /></div>
                <span style={{ flex: 1, textAlign: 'left', fontWeight: 500 }}>{item.label}</span>
                <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
              </button>
            ))}
          </div>
        </motion.div>

        <button className="btn btn-danger btn-block" onClick={() => { logout(); navigate('/'); }}
          style={{ marginTop: 'var(--space-xl)' }}>
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </div>
  );
}

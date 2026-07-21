import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { trainerClients } from '../../data/mockData';
import { getInitials } from '../../utils/formatters';
import { ArrowLeft, Dumbbell, Apple, TrendingUp, Calendar, ChevronRight } from 'lucide-react';

export default function ClientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const client = trainerClients.find(c => c.id === id) || trainerClients[0];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Client Detail</h1>
        </div>

        {/* Client Profile */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
            <div className="avatar-ring" style={{ margin: '0 auto var(--space-md)', width: 'fit-content' }}>
              <div className="avatar avatar-xl"><div className="avatar-fallback">{getInitials(client.name)}</div></div>
            </div>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 4 }}>{client.name}</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-base)' }}>
              <span className="badge badge-primary">{client.plan}</span>
              <span className="badge badge-accent">{client.goal}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-base)' }}>
              {[
                { label: 'Progress', value: `${client.progress}%` },
                { label: 'Attendance', value: `${client.attendance}%` },
                { label: 'Last Session', value: client.lastSession },
              ].map((s, i) => (
                <div key={i}>
                  <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{s.value}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Overall Progress</span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-light)', fontWeight: 700 }}>{client.progress}%</span>
            </div>
            <div className="progress-bar" style={{ height: 8 }}>
              <div className="progress-bar-fill" style={{ width: `${client.progress}%` }} />
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="section">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {[
              { icon: Dumbbell, label: 'Assign Workout', path: '/trainer/assign-workout', color: '#8B5CF6' },
              { icon: Apple, label: 'Assign Diet Plan', path: '/trainer/assign-diet', color: '#22C55E' },
              { icon: TrendingUp, label: 'View Progress', color: '#3B82F6' },
              { icon: Calendar, label: 'Schedule Session', path: '/trainer/schedule', color: '#F59E0B' },
            ].map((action, i) => {
              const Icon = action.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.04 }}
                  className="card card-interactive"
                  onClick={() => action.path && navigate(action.path)}
                  style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 'var(--radius-md)',
                    background: `${action.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: action.color
                  }}>
                    <Icon size={20} />
                  </div>
                  <span style={{ flex: 1, fontWeight: 500 }}>{action.label}</span>
                  <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

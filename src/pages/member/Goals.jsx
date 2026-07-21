import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Target, CheckCircle2, Clock, Flame, Dumbbell, Scale, Footprints, TrendingUp } from 'lucide-react';

const goals = [
  { id: 1, title: 'Lose 10 kg', category: 'Weight', icon: Scale, target: 10, current: 8.5, unit: 'kg', deadline: '2024-06-30', status: 'active', color: '#22C55E' },
  { id: 2, title: 'Bench Press 100 kg', category: 'Strength', icon: Dumbbell, target: 100, current: 85, unit: 'kg', deadline: '2024-08-15', status: 'active', color: '#8B5CF6' },
  { id: 3, title: 'Run 5K under 25 min', category: 'Cardio', icon: Footprints, target: 25, current: 27, unit: 'min', deadline: '2024-07-31', status: 'active', color: '#3B82F6' },
  { id: 4, title: 'Body Fat below 15%', category: 'Composition', icon: Flame, target: 15, current: 16.5, unit: '%', deadline: '2024-09-30', status: 'active', color: '#F59E0B' },
  { id: 5, title: '30-day Workout Streak', category: 'Consistency', icon: TrendingUp, target: 30, current: 30, unit: 'days', deadline: '2024-04-30', status: 'completed', color: '#22C55E' },
  { id: 6, title: '200 Workouts in 2024', category: 'Volume', icon: Dumbbell, target: 200, current: 132, unit: 'sessions', deadline: '2024-12-31', status: 'active', color: '#EC4899' },
];

export default function Goals() {
  const navigate = useNavigate();
  const active = goals.filter(g => g.status === 'active');
  const completed = goals.filter(g => g.status === 'completed');

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>My Goals</h1>
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> New Goal</button>
        </div>

        {/* Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { label: 'Active', value: active.length, color: 'var(--primary-light)' },
            { label: 'Completed', value: completed.length, color: 'var(--success)' },
            { label: 'Total', value: goals.length, color: 'var(--accent)' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card" style={{ padding: 'var(--space-base)', textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, fontFamily: 'var(--font-display)', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Active Goals */}
        <div className="section">
          <h3 className="section-title"><Target size={16} style={{ color: 'var(--primary)' }} /> Active Goals</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {active.map((goal, i) => {
              const pct = Math.min(100, (goal.current / goal.target) * 100);
              const Icon = goal.icon;
              const daysLeft = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));
              return (
                <motion.div key={goal.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="card" style={{ padding: 'var(--space-lg)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 'var(--radius-lg)',
                      background: `${goal.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <Icon size={20} style={{ color: goal.color }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, marginBottom: 2 }}>{goal.title}</div>
                      <div style={{ display: 'flex', gap: 'var(--space-md)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        <span className="badge" style={{ background: `${goal.color}15`, color: goal.color, fontSize: 9 }}>{goal.category}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} /> {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 900, fontFamily: 'var(--font-display)', color: goal.color }}>{pct.toFixed(0)}%</div>
                    </div>
                  </div>
                  <div className="progress-bar" style={{ height: 6, marginBottom: 'var(--space-xs)' }}>
                    <motion.div className="progress-bar-fill" initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.06 }}
                      style={{ background: goal.color }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    <span>{goal.current} {goal.unit}</span>
                    <span>{goal.target} {goal.unit}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Completed */}
        {completed.length > 0 && (
          <div className="section">
            <h3 className="section-title"><CheckCircle2 size={16} style={{ color: 'var(--success)' }} /> Completed</h3>
            {completed.map((goal, i) => {
              const Icon = goal.icon;
              return (
                <motion.div key={goal.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="card" style={{ padding: 'var(--space-base)', display: 'flex', alignItems: 'center', gap: 'var(--space-md)', opacity: 0.7 }}>
                  <CheckCircle2 size={20} style={{ color: 'var(--success)' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{goal.title}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{goal.target} {goal.unit} achieved</div>
                  </div>
                  <span className="badge badge-success" style={{ fontSize: 9 }}>Done</span>
                </motion.div>
              );
            })}
          </div>
        )}

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

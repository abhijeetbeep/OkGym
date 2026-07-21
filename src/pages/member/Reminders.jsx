import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Droplets, Dumbbell, Clock, Plus, Trash2, Check, Volume2 } from 'lucide-react';

const initialReminders = [
  { id: 1, type: 'water', label: 'Drink Water', time: '08:00', repeat: 'Every 2 hours', enabled: true, icon: Droplets, color: '#3B82F6' },
  { id: 2, type: 'water', label: 'Hydration Check', time: '12:00', repeat: 'Every 2 hours', enabled: true, icon: Droplets, color: '#3B82F6' },
  { id: 3, type: 'workout', label: 'Morning Workout', time: '06:30', repeat: 'Mon, Wed, Fri', enabled: true, icon: Dumbbell, color: '#8B5CF6' },
  { id: 4, type: 'workout', label: 'Evening Cardio', time: '18:00', repeat: 'Tue, Thu, Sat', enabled: false, icon: Dumbbell, color: '#8B5CF6' },
  { id: 5, type: 'water', label: 'Before Bed Water', time: '21:30', repeat: 'Daily', enabled: true, icon: Droplets, color: '#3B82F6' },
  { id: 6, type: 'workout', label: 'Stretch & Yoga', time: '07:00', repeat: 'Sunday', enabled: true, icon: Dumbbell, color: '#8B5CF6' },
];

export default function Reminders() {
  const navigate = useNavigate();
  const [reminders, setReminders] = useState(initialReminders);
  const [tab, setTab] = useState('all');

  const toggle = (id) => {
    setReminders(prev => prev.map(r =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ));
  };

  const filtered = tab === 'all' ? reminders :
    tab === 'water' ? reminders.filter(r => r.type === 'water') :
    reminders.filter(r => r.type === 'workout');

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Reminders</h1>
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Add</button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { label: 'Total', value: reminders.length, color: 'var(--text)' },
            { label: 'Water', value: reminders.filter(r => r.type === 'water').length, color: '#3B82F6' },
            { label: 'Workout', value: reminders.filter(r => r.type === 'workout').length, color: '#8B5CF6' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card" style={{ padding: 'var(--space-base)', textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 900, fontFamily: 'var(--font-display)', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tab-bar" style={{ marginBottom: 'var(--space-xl)' }}>
          {[
            { key: 'all', label: 'All' },
            { key: 'water', label: '💧 Water' },
            { key: 'workout', label: '🏋️ Workout' },
          ].map(t => (
            <button key={t.key} className={`tab-item ${tab === t.key ? 'active' : ''}`}
              onClick={() => setTab(t.key)}>{t.label}</button>
          ))}
        </div>

        {/* Reminder List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {filtered.map((rem, i) => {
            const Icon = rem.icon;
            return (
              <motion.div key={rem.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="card" style={{
                  padding: 'var(--space-base) var(--space-lg)',
                  display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                  opacity: rem.enabled ? 1 : 0.5,
                  borderLeft: `3px solid ${rem.color}`
                }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 'var(--radius-md)',
                  background: `${rem.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon size={18} style={{ color: rem.color }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 2 }}>{rem.label}</div>
                  <div style={{ display: 'flex', gap: 'var(--space-md)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} /> {rem.time}</span>
                    <span>{rem.repeat}</span>
                  </div>
                </div>
                {/* Toggle */}
                <button onClick={() => toggle(rem.id)}
                  style={{
                    width: 48, height: 26, borderRadius: 99, border: 'none', cursor: 'pointer',
                    background: rem.enabled ? rem.color : 'rgba(255,255,255,0.1)',
                    position: 'relative', transition: 'background 0.2s'
                  }}>
                  <motion.div animate={{ x: rem.enabled ? 22 : 2 }}
                    style={{
                      width: 22, height: 22, borderRadius: '50%', background: 'white',
                      position: 'absolute', top: 2,
                      boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
                    }} />
                </button>
              </motion.div>
            );
          })}
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

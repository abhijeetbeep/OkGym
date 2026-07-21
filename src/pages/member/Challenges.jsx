import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Users, Clock, Flame, Target, ChevronRight, Zap, Calendar } from 'lucide-react';

const challenges = [
  { id: 1, title: '30-Day Push-Up Challenge', desc: 'Complete 100 push-ups daily for 30 days', type: 'Individual', difficulty: 'Hard', duration: '30 Days', participants: 847, progress: 18, total: 30, reward: '500 XP + Gold Badge', status: 'active', color: '#EF4444', emoji: '💪' },
  { id: 2, title: 'January Cardio Blast', desc: 'Log 20 cardio sessions this month', type: 'Community', difficulty: 'Medium', duration: '1 Month', participants: 1250, progress: 14, total: 20, reward: '300 XP + Silver Badge', status: 'active', color: '#3B82F6', emoji: '🏃' },
  { id: 3, title: '10K Steps Daily', desc: 'Walk 10,000 steps every day for 2 weeks', type: 'Individual', difficulty: 'Easy', duration: '14 Days', participants: 2100, progress: 10, total: 14, reward: '200 XP + Bronze Badge', status: 'active', color: '#22C55E', emoji: '🚶' },
  { id: 4, title: 'Strength Warrior', desc: 'Complete 15 strength training sessions', type: 'Community', difficulty: 'Hard', duration: '1 Month', participants: 620, progress: 15, total: 15, reward: '600 XP + Platinum Badge', status: 'completed', color: '#8B5CF6', emoji: '🏋️' },
  { id: 5, title: 'Yoga Zen Master', desc: 'Attend 10 yoga classes', type: 'Individual', difficulty: 'Easy', duration: '2 Months', participants: 430, progress: 0, total: 10, reward: '250 XP + Badge', status: 'upcoming', color: '#14B8A6', emoji: '🧘' },
  { id: 6, title: 'Nutrition Challenge', desc: 'Log meals for 21 consecutive days', type: 'Community', difficulty: 'Medium', duration: '21 Days', participants: 980, progress: 0, total: 21, reward: '400 XP + Badge', status: 'upcoming', color: '#F59E0B', emoji: '🥗' },
];

const difficultyColors = { Easy: '#22C55E', Medium: '#F59E0B', Hard: '#EF4444' };

export default function Challenges() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('active');
  const filtered = challenges.filter(c => c.status === tab);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Challenges</h1>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { label: 'Active', value: challenges.filter(c => c.status === 'active').length, color: '#3B82F6' },
            { label: 'Completed', value: challenges.filter(c => c.status === 'completed').length, color: '#22C55E' },
            { label: 'Total XP', value: '1,600', color: '#F59E0B' },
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
          {['active', 'upcoming', 'completed'].map(t => (
            <button key={t} className={`tab-item ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)} style={{ textTransform: 'capitalize' }}>{t}</button>
          ))}
        </div>

        {/* Challenge Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          {filtered.map((ch, i) => {
            const pct = ch.total > 0 ? (ch.progress / ch.total) * 100 : 0;
            return (
              <motion.div key={ch.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="card" style={{ padding: 'var(--space-lg)', borderLeft: `3px solid ${ch.color}` }}>
                <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 'var(--radius-lg)',
                    background: `${ch.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '28px'
                  }}>{ch.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, marginBottom: 4 }}>{ch.title}</div>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.4, margin: 0 }}>{ch.desc}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap', marginBottom: 'var(--space-md)', fontSize: 'var(--text-xs)' }}>
                  <span className="badge" style={{ background: `${difficultyColors[ch.difficulty]}15`, color: difficultyColors[ch.difficulty] }}>{ch.difficulty}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--text-muted)' }}><Clock size={10} /> {ch.duration}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--text-muted)' }}><Users size={10} /> {ch.participants.toLocaleString()}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--text-muted)' }}><Zap size={10} /> {ch.type}</span>
                </div>

                {ch.status === 'active' && (
                  <>
                    <div className="progress-bar" style={{ height: 6, marginBottom: 'var(--space-xs)' }}>
                      <motion.div className="progress-bar-fill" initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.06 }}
                        style={{ background: ch.color }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
                      <span>{ch.progress}/{ch.total} completed</span>
                      <span>{pct.toFixed(0)}%</span>
                    </div>
                  </>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 600 }}>
                    <Trophy size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />{ch.reward}
                  </div>
                  {ch.status === 'upcoming' && <button className="btn btn-primary btn-sm">Join Challenge</button>}
                  {ch.status === 'completed' && <span className="badge badge-success">✓ Completed</span>}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

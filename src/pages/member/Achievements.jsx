import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { achievements, memberXP, challenges } from '../../data/mockData';
import { ArrowLeft, Trophy, Star, Zap, Lock, ChevronRight, Gift, Target, Users } from 'lucide-react';

export default function Achievements() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('badges');
  const earned = achievements.filter(a => a.earned);
  const locked = achievements.filter(a => !a.earned);
  const xpPct = (memberXP.current / memberXP.nextLevelXP) * 100;

  const levelColors = { Bronze: '#CD7F32', Silver: '#C0C0C0', Gold: '#FFD700', Platinum: '#E5E4E2' };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Achievements</h1>
        </div>

        {/* XP Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="card card-gradient" style={{ padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-md)' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%', position: 'relative',
              background: `conic-gradient(${levelColors[memberXP.level] || '#8B5CF6'} ${xpPct}%, rgba(255,255,255,0.06) ${xpPct}%)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <div style={{
                width: 68, height: 68, borderRadius: '50%', background: 'var(--bg-card)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'
              }}>
                <Zap size={18} style={{ color: levelColors[memberXP.level] }} />
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: levelColors[memberXP.level] }}>
                  {memberXP.level}
                </span>
              </div>
            </div>
          </div>
          <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 4 }}>
            {memberXP.current.toLocaleString()} XP
          </div>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>
            {memberXP.nextLevelXP - memberXP.current} XP to {memberXP.nextLevel}
          </p>
          <div className="progress-bar" style={{ height: 8 }}>
            <div className="progress-bar-fill" style={{ width: `${xpPct}%`, background: levelColors[memberXP.level] || 'var(--primary)' }} />
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="tab-bar" style={{ marginBottom: 'var(--space-xl)' }}>
          <button className={`tab-item ${tab === 'badges' ? 'active' : ''}`} onClick={() => setTab('badges')}>
            Badges ({achievements.length})
          </button>
          <button className={`tab-item ${tab === 'challenges' ? 'active' : ''}`} onClick={() => setTab('challenges')}>
            Challenges ({challenges.length})
          </button>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'badges' ? (
            <motion.div key="badges" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Earned */}
              <div className="section">
                <h3 className="section-title">Earned ({earned.length})</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
                  {earned.map((a, i) => (
                    <motion.div key={a.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="card" style={{ textAlign: 'center', padding: 'var(--space-base)' }}>
                      <div style={{ fontSize: '32px', marginBottom: 'var(--space-sm)' }}>{a.icon}</div>
                      <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, marginBottom: 2 }}>{a.name}</div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{a.description}</div>
                      <div style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 700, marginTop: 4 }}>+{a.xp} XP</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Locked */}
              <div className="section">
                <h3 className="section-title">In Progress ({locked.length})</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                  {locked.map((a, i) => {
                    const pct = a.target ? (a.progress / a.target) * 100 : 0;
                    return (
                      <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                        <div style={{ fontSize: '28px', opacity: 0.5, position: 'relative' }}>
                          {a.icon}
                          <Lock size={10} style={{ position: 'absolute', bottom: -2, right: -2, color: 'var(--text-muted)' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{a.name}</span>
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)' }}>+{a.xp} XP</span>
                          </div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 6 }}>{a.description}</div>
                          <div className="progress-bar" style={{ height: 4 }}>
                            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                          </div>
                          <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3 }}>
                            {typeof a.progress === 'number' && a.target ? `${a.progress} / ${a.target}` : ''}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="challenges" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {challenges.map((ch, i) => {
                  const pct = (ch.progress / ch.total) * 100;
                  return (
                    <motion.div key={ch.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="card" style={{ padding: 'var(--space-lg)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                        <div>
                          <h4 style={{ fontWeight: 700, marginBottom: 4 }}>{ch.name}</h4>
                          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{ch.description}</p>
                        </div>
                        {ch.joined ? (
                          <span className="badge badge-success">Joined</span>
                        ) : (
                          <button className="btn btn-primary btn-sm">Join</button>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: 'var(--space-lg)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Users size={11} /> {ch.participants}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Gift size={11} /> {ch.reward}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Target size={11} /> {ch.category}</span>
                      </div>

                      {ch.joined && (
                        <>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', marginBottom: 4 }}>
                            <span style={{ color: 'var(--text-secondary)' }}>Progress</span>
                            <span style={{ fontWeight: 600 }}>{ch.progress} / {ch.total}</span>
                          </div>
                          <div className="progress-bar" style={{ height: 6 }}>
                            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                          </div>
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

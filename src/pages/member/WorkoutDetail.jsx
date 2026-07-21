import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { exercises } from '../../data/mockData';
import { ArrowLeft, Clock, Dumbbell, Flame, Play, Pause, RotateCcw, Check, Info } from 'lucide-react';

export default function WorkoutDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const exercise = exercises.find(e => e.id === id) || exercises[0];
  const [timerRunning, setTimerRunning] = useState(false);
  const [currentSet, setCurrentSet] = useState(1);
  const [completed, setCompleted] = useState(false);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontFamily: 'var(--font-display)', flex: 1 }} className="truncate">
            {exercise.name}
          </h1>
        </div>

        {/* Exercise Image Placeholder */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="section">
          <div style={{
            height: 220, borderRadius: 'var(--radius-2xl)', overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.1))',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
            border: '1px solid var(--border)'
          }}>
            <Dumbbell size={64} style={{ color: 'var(--primary-light)', opacity: 0.4 }} />
            <div style={{ position: 'absolute', bottom: 'var(--space-base)', left: 'var(--space-base)', right: 'var(--space-base)',
              display: 'flex', gap: 'var(--space-sm)' }}>
              {exercise.muscleGroups.map((mg, i) => (
                <span key={i} className="badge badge-neutral" style={{ backdropFilter: 'blur(10px)', background: 'rgba(0,0,0,0.5)' }}>{mg}</span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { icon: Dumbbell, label: 'Sets', value: exercise.sets },
            { icon: Flame, label: 'Reps', value: exercise.reps },
            { icon: Clock, label: 'Rest', value: `${exercise.restTime}s` },
          ].map((s, i) => (
            <div key={i} className="card" style={{ textAlign: 'center', padding: 'var(--space-base)' }}>
              <s.icon size={18} style={{ color: 'var(--primary-light)', margin: '0 auto var(--space-xs)' }} />
              <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{s.value}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Set Tracker */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="section">
          <h3 className="section-title">Set Progress</h3>
          <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-base)' }}>
            {Array.from({ length: exercise.sets }).map((_, i) => (
              <motion.div key={i} whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentSet(i + 1)}
                style={{
                  flex: 1, height: 48, borderRadius: 'var(--radius-md)',
                  background: i + 1 < currentSet ? 'var(--success)' : i + 1 === currentSet ? 'var(--primary)' : 'var(--bg-card)',
                  border: `1px solid ${i + 1 === currentSet ? 'var(--primary)' : 'var(--border)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', fontWeight: 700, fontSize: 'var(--text-sm)',
                  color: i + 1 <= currentSet ? 'white' : 'var(--text-muted)'
                }}>
                {i + 1 < currentSet ? <Check size={16} /> : `Set ${i + 1}`}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timer */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section">
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-sm)' }}>Rest Timer</p>
            <div style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-lg)', color: timerRunning ? 'var(--accent)' : 'var(--text)' }}>
              {Math.floor(exercise.restTime / 60)}:{(exercise.restTime % 60).toString().padStart(2, '0')}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-md)' }}>
              <button className="btn btn-icon btn-secondary" onClick={() => {}}><RotateCcw size={20} /></button>
              <button className="btn btn-primary" style={{ width: 56, height: 56, borderRadius: '50%', padding: 0 }}
                onClick={() => setTimerRunning(!timerRunning)}>
                {timerRunning ? <Pause size={22} /> : <Play size={22} style={{ marginLeft: 2 }} />}
              </button>
              <button className="btn btn-icon btn-secondary"
                onClick={() => { if (currentSet < exercise.sets) setCurrentSet(currentSet + 1); else setCompleted(true); }}>
                <Check size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Instructions */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Instructions</h3>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{exercise.instructions}</p>
            <div className="divider" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
              <Info size={16} style={{ color: 'var(--primary-light)' }} />
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Pro Tips</span>
            </div>
            {exercise.tips.map((tip, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-sm)' }}>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                  background: 'rgba(139,92,246,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--primary-light)'
                }}>{i + 1}</div>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{tip}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {completed && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}>
            <Check size={40} style={{ color: 'var(--success)', margin: '0 auto var(--space-md)' }} />
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-sm)' }}>Exercise Complete! 🎉</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Great work! Move on to the next exercise.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

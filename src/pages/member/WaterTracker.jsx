import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { waterLog } from '../../data/mockData';
import { ArrowLeft, Droplets, Plus, Minus, TrendingUp } from 'lucide-react';

export default function WaterTracker() {
  const navigate = useNavigate();
  const [consumed, setConsumed] = useState(waterLog.consumed);
  const pct = Math.min(100, (consumed / waterLog.target) * 100);
  const remaining = Math.max(0, waterLog.target - consumed);
  const glasses = Math.round(consumed / 250);

  const addWater = (amount) => setConsumed(prev => Math.min(prev + amount, waterLog.target + 1000));

  // Wave SVG
  const waveHeight = 100 - pct;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Water Tracker</h1>
        </div>

        {/* Water Circle */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
          <div style={{
            width: 200, height: 200, borderRadius: '50%', margin: '0 auto var(--space-lg)',
            position: 'relative', overflow: 'hidden',
            border: '3px solid rgba(59,130,246,0.3)', background: 'rgba(59,130,246,0.05)'
          }}>
            {/* Water Fill */}
            <motion.div animate={{ height: `${pct}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'linear-gradient(180deg, rgba(59,130,246,0.6), rgba(59,130,246,0.3))',
                borderRadius: '0 0 50% 50%'
              }} />
            {/* Content */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
              <Droplets size={24} style={{ color: '#3B82F6', marginBottom: 4 }} />
              <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 900, fontFamily: 'var(--font-display)' }}>
                {consumed}
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--text-muted)' }}> ml</span>
              </div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>of {waterLog.target} ml</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-xl)' }}>
            <div>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#3B82F6' }}>{glasses}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Glasses</div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{Math.round(pct)}%</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Complete</div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)', color: pct >= 100 ? 'var(--success)' : 'var(--text)' }}>
                {remaining}
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>ml Left</div>
            </div>
          </div>
        </motion.div>

        {/* Quick Add */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="section">
          <h3 className="section-title">Quick Add</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-md)' }}>
            {[150, 250, 350, 500].map(amount => (
              <motion.button key={amount} whileTap={{ scale: 0.95 }}
                className="card card-interactive" style={{ padding: 'var(--space-base)', textAlign: 'center' }}
                onClick={() => addWater(amount)}>
                <Droplets size={18} style={{ color: '#3B82F6', margin: '0 auto var(--space-xs)' }} />
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)' }}>{amount} ml</div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Today's Log */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="section">
          <h3 className="section-title">Today's Log</h3>
          <div className="card" style={{ padding: 'var(--space-sm)' }}>
            {waterLog.entries.map((entry, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-sm) var(--space-base)',
                borderBottom: i < waterLog.entries.length - 1 ? '1px solid var(--border)' : 'none'
              }}>
                <Droplets size={14} style={{ color: '#3B82F6' }} />
                <span style={{ flex: 1, fontSize: 'var(--text-sm)' }}>{entry.time}</span>
                <span style={{ fontWeight: 600, fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)' }}>{entry.amount} ml</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

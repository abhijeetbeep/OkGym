import { motion } from 'framer-motion';
import { liveCapacity, hourlyCapacity } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Users, Activity, TrendingUp, AlertTriangle, Wifi } from 'lucide-react';

const branchData = [
  { key: 'koramangala', name: 'Koramangala', ...liveCapacity.koramangala },
  { key: 'indiranagar', name: 'Indiranagar', ...liveCapacity.indiranagar },
  { key: 'hsrLayout', name: 'HSR Layout', ...liveCapacity.hsrLayout },
];

export default function CapacityMonitor() {
  const totalCurrent = branchData.reduce((s, b) => s + b.current, 0);
  const totalMax = branchData.reduce((s, b) => s + b.max, 0);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Live Capacity Monitor</h1>
          <p className="admin-page-subtitle" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', animation: 'pulse 2s infinite' }} />
            Real-time occupancy tracking
          </p>
        </div>
      </div>

      {/* Total */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="card card-gradient" style={{ padding: 'var(--space-2xl)', marginBottom: 'var(--space-xl)', textAlign: 'center' }}>
        <div style={{ fontSize: 'var(--text-5xl)', fontWeight: 900, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-sm)' }}>
          {totalCurrent}
          <span style={{ fontSize: 'var(--text-xl)', color: 'var(--text-muted)', fontWeight: 500 }}> / {totalMax}</span>
        </div>
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Total members across all branches right now</div>
        <div className="progress-bar" style={{ height: 8, marginTop: 'var(--space-lg)', maxWidth: 400, margin: 'var(--space-lg) auto 0' }}>
          <div className="progress-bar-fill" style={{
            width: `${(totalCurrent / totalMax) * 100}%`,
            background: (totalCurrent / totalMax) > 0.8 ? 'var(--danger)' : (totalCurrent / totalMax) > 0.6 ? 'var(--warning)' : 'var(--success)'
          }} />
        </div>
      </motion.div>

      {/* Branch Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        {branchData.map((branch, i) => (
          <motion.div key={branch.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card" style={{ padding: 'var(--space-xl)', position: 'relative', overflow: 'hidden' }}>
            {/* Background fill */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: `${branch.percentage}%`,
              background: branch.percentage > 80 ? 'rgba(239,68,68,0.06)' : branch.percentage > 60 ? 'rgba(245,158,11,0.06)' : 'rgba(34,197,94,0.06)',
              transition: 'height 0.8s ease'
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-lg)' }}>
                <h3 style={{ fontWeight: 700 }}>{branch.name}</h3>
                {branch.percentage > 75 && <AlertTriangle size={16} style={{ color: 'var(--warning)' }} />}
              </div>

              <div style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>
                <div style={{
                  width: 100, height: 100, borderRadius: '50%', margin: '0 auto',
                  background: `conic-gradient(${branch.percentage > 80 ? '#EF4444' : branch.percentage > 60 ? '#F59E0B' : '#22C55E'} ${branch.percentage}%, rgba(255,255,255,0.06) ${branch.percentage}%)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <div style={{
                    width: 84, height: 84, borderRadius: '50%', background: 'var(--bg-card)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, fontFamily: 'var(--font-display)' }}>{branch.percentage}%</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                <span><strong style={{ color: 'var(--text)' }}>{branch.current}</strong> inside</span>
                <span><strong style={{ color: 'var(--text)' }}>{branch.max}</strong> capacity</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Hourly Chart */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="card" style={{ padding: 'var(--space-xl)' }}>
        <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Today's Hourly Traffic — Koramangala</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={hourlyCapacity}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="hour" tick={{ fill: '#BFBFBF', fontSize: 11 }} />
            <YAxis tick={{ fill: '#BFBFBF', fontSize: 11 }} />
            <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', color: 'var(--text)' }} />
            <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}

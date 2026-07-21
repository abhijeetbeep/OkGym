import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import { ArrowLeft, Plus, TrendingDown, Target, Scale, Calendar } from 'lucide-react';

const weightHistory = [
  { date: 'Jan 1', weight: 82 }, { date: 'Jan 15', weight: 81.2 }, { date: 'Feb 1', weight: 80 },
  { date: 'Feb 15', weight: 79.5 }, { date: 'Mar 1', weight: 78.8 }, { date: 'Mar 15', weight: 77.5 },
  { date: 'Apr 1', weight: 76.8 }, { date: 'Apr 15', weight: 76 }, { date: 'May 1', weight: 75.2 },
  { date: 'May 15', weight: 74.5 }, { date: 'Jun 1', weight: 74 }, { date: 'Jun 15', weight: 73.5 },
];
const goalWeight = 72;

export default function WeightTracking() {
  const navigate = useNavigate();
  const current = weightHistory[weightHistory.length - 1].weight;
  const start = weightHistory[0].weight;
  const lost = start - current;
  const remaining = current - goalWeight;
  const pct = ((lost / (start - goalWeight)) * 100).toFixed(0);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Weight Tracking</h1>
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Log Weight</button>
        </div>

        {/* Current Weight */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="card card-gradient" style={{ padding: 'var(--space-2xl)', textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <Scale size={28} style={{ color: 'var(--accent)', margin: '0 auto var(--space-sm)' }} />
          <div style={{ fontSize: 'var(--text-5xl)', fontWeight: 900, fontFamily: 'var(--font-display)' }}>
            {current}<span style={{ fontSize: 'var(--text-lg)', fontWeight: 500, color: 'var(--text-muted)' }}> kg</span>
          </div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--success)', fontWeight: 600, marginTop: 4 }}>
            <TrendingDown size={14} style={{ verticalAlign: 'middle' }} /> {lost.toFixed(1)} kg lost
          </div>
        </motion.div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { label: 'Starting', value: `${start} kg`, color: 'var(--text-muted)' },
            { label: 'Goal', value: `${goalWeight} kg`, color: 'var(--accent)' },
            { label: 'Remaining', value: `${remaining.toFixed(1)} kg`, color: 'var(--primary-light)' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="card" style={{ padding: 'var(--space-base)', textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)', color: s.color }}>{s.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)', fontSize: 'var(--text-sm)' }}>
            <span style={{ color: 'var(--text-muted)' }}>Goal Progress</span>
            <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{pct}%</span>
          </div>
          <div className="progress-bar" style={{ height: 10 }}>
            <motion.div className="progress-bar-fill" initial={{ width: 0 }} animate={{ width: `${pct}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>
            <span>{start} kg</span><span>{goalWeight} kg</span>
          </div>
        </motion.div>

        {/* Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="card" style={{ padding: 'var(--space-lg)' }}>
          <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Weight Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weightHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: '#BFBFBF', fontSize: 10 }} />
              <YAxis domain={['dataMin - 2', 'dataMax + 2']} tick={{ fill: '#BFBFBF', fontSize: 10 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', color: 'var(--text)' }} />
              <ReferenceLine y={goalWeight} stroke="var(--accent)" strokeDasharray="5 5" label={{ value: 'Goal', fill: 'var(--accent)', fontSize: 10 }} />
              <Line type="monotone" dataKey="weight" stroke="var(--primary)" strokeWidth={3} dot={{ fill: 'var(--primary)', r: 4 }} activeDot={{ r: 6, fill: 'var(--accent)' }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

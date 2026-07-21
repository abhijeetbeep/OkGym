import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { progressData, mockUser } from '../../data/mockData';
import { TrendingDown, TrendingUp, Weight, Percent, Dumbbell, Target } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: 'var(--space-md)', fontSize: 'var(--text-sm)'
    }}>
      <p style={{ fontWeight: 600, marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontSize: 'var(--text-xs)' }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

export default function ProgressTracker() {
  const u = mockUser;

  const stats = [
    { icon: Weight, label: 'Weight', value: `${u.weight} kg`, change: '-6 kg', positive: true, color: '#8B5CF6' },
    { icon: Percent, label: 'Body Fat', value: `${u.bodyFat}%`, change: '-4%', positive: true, color: '#EF4444' },
    { icon: Dumbbell, label: 'Muscle', value: '41 kg', change: '+3 kg', positive: true, color: '#22C55E' },
    { icon: Target, label: 'BMI', value: `${u.bmi}`, change: '-1.8', positive: true, color: '#3B82F6' },
  ];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Progress</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>Track your fitness journey</p>
        </div>

        {/* Stats Grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }} className="stat-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="stat-card-icon" style={{ background: `${s.color}18`, color: s.color }}>
                    <Icon size={20} />
                  </div>
                  <span className="stat-card-change positive">
                    {s.positive ? <TrendingDown size={10} /> : <TrendingUp size={10} />} {s.change}
                  </span>
                </div>
                <div className="stat-card-value">{s.value}</div>
                <div className="stat-card-label">{s.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Weight Progress Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Weight Progress</h3>
          <div className="card" style={{ padding: 'var(--space-base) var(--space-sm)' }}>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="weight" stroke="#8B5CF6" strokeWidth={2.5} fill="url(#weightGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Body Composition */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Body Composition</h3>
          <div className="card" style={{ padding: 'var(--space-base) var(--space-sm)' }}>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="bodyFat" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} name="Body Fat %" />
                <Line type="monotone" dataKey="muscle" stroke="#22C55E" strokeWidth={2} dot={{ r: 3 }} name="Muscle Mass" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Goal */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="section">
          <div className="card card-accent" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
            <Target size={24} style={{ color: 'var(--accent)', margin: '0 auto var(--space-md)' }} />
            <h4 style={{ fontWeight: 700, marginBottom: 4 }}>Goal: {u.goalWeight} kg</h4>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-base)' }}>
              {u.weight - u.goalWeight} kg to go — You're {Math.round(((82 - u.weight) / (82 - u.goalWeight)) * 100)}% there!
            </p>
            <div className="progress-bar progress-bar-accent" style={{ height: 8 }}>
              <div className="progress-bar-fill" style={{ width: `${Math.round(((82 - u.weight) / (82 - u.goalWeight)) * 100)}%` }} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

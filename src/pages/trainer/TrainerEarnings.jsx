import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { trainerEarnings } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';
import { Wallet, TrendingUp, Clock, Users, CreditCard } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
      <p style={{ fontWeight: 600 }}>{label}</p>
      <p style={{ color: '#8B5CF6' }}>{formatCurrency(payload[0]?.value)}</p>
    </div>
  );
};

export default function TrainerEarnings() {
  const e = trainerEarnings;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Earnings</h1>
        </div>

        {/* Total Earnings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div className="card card-gradient" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
            <Wallet size={24} style={{ color: 'var(--primary-light)', margin: '0 auto var(--space-md)' }} />
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 4 }}>This Month</p>
            <div style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-sm)' }}>
              {formatCurrency(e.thisMonth)}
            </div>
            <span className="stat-card-change positive"><TrendingUp size={12} /> +9% from last month</span>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { icon: CreditCard, label: 'Pending', value: formatCurrency(e.pending), color: '#F59E0B' },
            { icon: Users, label: 'Clients', value: e.totalClients, color: '#3B82F6' },
            { icon: Clock, label: 'Sessions', value: e.sessionsThisMonth, color: '#22C55E' },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ textAlign: 'center', padding: 'var(--space-base)' }}>
              <s.icon size={18} style={{ color: s.color, margin: '0 auto var(--space-xs)' }} />
              <div className="stat-card-value" style={{ fontSize: 'var(--text-lg)' }}>{s.value}</div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Monthly Trend</h3>
          <div className="card" style={{ padding: 'var(--space-base) var(--space-sm)' }}>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={e.monthlyData}>
                <defs>
                  <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#808080', fontSize: 11 }} axisLine={false} tickLine={false}
                  tickFormatter={v => `${v/1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="earnings" fill="url(#earningsGrad)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

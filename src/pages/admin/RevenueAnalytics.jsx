import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { revenueData } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';
import { TrendingUp, TrendingDown, DollarSign, Users, CreditCard, ArrowUpRight } from 'lucide-react';

const pieData = [
  { name: 'Memberships', value: 520000, color: '#8B5CF6' },
  { name: 'Personal Training', value: 95000, color: '#D9FF3F' },
  { name: 'Supplements', value: 45000, color: '#3B82F6' },
  { name: 'Other', value: 25000, color: '#F59E0B' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
      <p style={{ fontWeight: 600, marginBottom: 4 }}>{label || payload[0]?.name}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.payload?.color, fontSize: 'var(--text-xs)' }}>
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function RevenueAnalytics() {
  const total = pieData.reduce((s, p) => s + p.value, 0);

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-2xl)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Revenue Analytics</h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>Financial performance overview</p>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        {[
          { label: 'Total Revenue', value: formatCurrency(4250000), change: '+15.2%', positive: true, icon: DollarSign, color: '#22C55E' },
          { label: 'MRR', value: formatCurrency(685000), change: '+9.1%', positive: true, icon: TrendingUp, color: '#8B5CF6' },
          { label: 'Avg Per Member', value: formatCurrency(3406), change: '+5.3%', positive: true, icon: Users, color: '#3B82F6' },
          { label: 'Churn Rate', value: '2.8%', change: '-0.5%', positive: true, icon: TrendingDown, color: '#F59E0B' },
        ].map((k, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="stat-card-icon" style={{ background: `${k.color}18`, color: k.color }}><k.icon size={20} /></div>
              <span className={`stat-card-change ${k.positive ? 'positive' : 'negative'}`}>
                <ArrowUpRight size={10} /> {k.change}
              </span>
            </div>
            <div className="stat-card-value">{k.value}</div>
            <div className="stat-card-label">{k.label}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-xl)' }}>
        {/* Revenue Trend */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="card" style={{ padding: 'var(--space-lg)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGradFull" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#808080', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={3} fill="url(#revGradFull)" name="Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue Breakdown */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="card" style={{ padding: 'var(--space-lg)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Revenue Sources</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginTop: 'var(--space-base)' }}>
            {pieData.map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: 'var(--text-sm)' }}>{p.name}</span>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, fontFamily: 'var(--font-display)' }}>
                  {Math.round((p.value / total) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

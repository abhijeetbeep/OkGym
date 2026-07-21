import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { adminStats, revenueData, attendanceData } from '../../data/mockData';
import { formatCurrency, formatNumber } from '../../utils/formatters';
import { Users, TrendingUp, Wallet, CalendarCheck, Dumbbell, Building2, CreditCard, Bell } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
      <p style={{ fontWeight: 600, marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontSize: 'var(--text-xs)' }}>{p.name}: {typeof p.value === 'number' && p.value > 1000 ? formatCurrency(p.value) : p.value}</p>
      ))}
    </div>
  );
};

export default function AdminDashboard() {
  const s = adminStats;

  const kpis = [
    { icon: Users, label: 'Total Members', value: formatNumber(s.totalMembers), change: `+${s.memberGrowth}%`, color: '#8B5CF6' },
    { icon: Wallet, label: 'Monthly Revenue', value: formatCurrency(s.monthlyRevenue), change: `+${s.revenueGrowth}%`, color: '#22C55E' },
    { icon: CalendarCheck, label: 'Avg Attendance', value: `${s.avgAttendance}%`, change: '+5%', color: '#3B82F6' },
    { icon: CreditCard, label: 'Pending Payments', value: s.pendingPayments, change: '-3', color: '#F59E0B' },
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-2xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Dashboard</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>
            Welcome back! Here's your gym overview.
          </p>
        </div>
        <button className="btn btn-secondary notification-badge"><Bell size={18} /><span className="notification-count">5</span></button>
      </motion.div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }} className="stat-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="stat-card-icon" style={{ background: `${kpi.color}18`, color: kpi.color }}>
                  <Icon size={22} />
                </div>
                <span className="stat-card-change positive"><TrendingUp size={10} /> {kpi.change}</span>
              </div>
              <div className="stat-card-value">{kpi.value}</div>
              <div className="stat-card-label">{kpi.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        {/* Revenue Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="card" style={{ padding: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-lg)' }}>Revenue Overview</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Monthly revenue vs expenses</p>
            </div>
            <span className="badge badge-success"><TrendingUp size={10} /> +15.2%</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#808080', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fill="url(#expGrad)" name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick Stats */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="card" style={{ padding: 'var(--space-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-lg)' }}>Quick Stats</h3>
          {[
            { label: 'Active Members', value: formatNumber(s.activeMembers), total: s.totalMembers, color: '#8B5CF6' },
            { label: 'New This Month', value: s.newMembersThisMonth, total: s.totalMembers, color: '#22C55E' },
            { label: 'Total Trainers', value: s.totalTrainers, total: 25, color: '#3B82F6' },
            { label: 'Equipment', value: s.equipmentCount, total: 200, color: '#F59E0B' },
          ].map((stat, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-xs)' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{stat.label}</span>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{stat.value}</span>
              </div>
              <div className="progress-bar" style={{ height: 6 }}>
                <div className="progress-bar-fill" style={{
                  width: `${(typeof stat.value === 'number' ? stat.value : parseInt(stat.value)) / stat.total * 100}%`,
                  background: stat.color
                }} />
              </div>
            </div>
          ))}
          <div style={{ marginTop: 'auto', display: 'flex', gap: 'var(--space-sm)' }}>
            <div style={{ flex: 1, padding: 'var(--space-base)', background: 'rgba(139,92,246,0.08)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{s.activeBranches}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Branches</div>
            </div>
            <div style={{ flex: 1, padding: 'var(--space-base)', background: 'rgba(217,255,63,0.06)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{formatCurrency(s.totalRevenue)}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Total Revenue</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Attendance Chart */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        <div style={{ marginBottom: 'var(--space-lg)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-lg)' }}>Weekly Attendance</h3>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Morning, afternoon & evening distribution</p>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="day" tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#808080', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="morning" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Morning" />
            <Bar dataKey="afternoon" fill="#D9FF3F" radius={[4, 4, 0, 0]} name="Afternoon" />
            <Bar dataKey="evening" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Evening" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}

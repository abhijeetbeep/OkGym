import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { attendanceData } from '../../data/mockData';
import { CalendarCheck, Clock, Users, TrendingUp } from 'lucide-react';

const heatmapData = Array.from({ length: 7 }, (_, day) =>
  Array.from({ length: 14 }, (_, hour) => ({
    day, hour: hour + 6,
    value: Math.floor(Math.random() * 100) + (hour >= 5 && hour <= 8 ? 60 : hour >= 11 && hour <= 14 ? 50 : 20)
  }))
).flat();

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function AttendanceReports() {
  return (
    <div>
      <div style={{ marginBottom: 'var(--space-2xl)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Attendance Reports</h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>Daily and weekly attendance trends</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        {[
          { icon: Users, label: 'Today', value: '234', color: '#8B5CF6' },
          { icon: CalendarCheck, label: 'This Week', value: '1,456', color: '#22C55E' },
          { icon: Clock, label: 'Peak Hour', value: '6-7 PM', color: '#F59E0B' },
          { icon: TrendingUp, label: 'Avg Daily', value: '208', color: '#3B82F6' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div className="stat-card-icon" style={{ background: `${s.color}18`, color: s.color }}><s.icon size={20} /></div>
            <div className="stat-card-value">{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Weekly Chart */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Weekly Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="day" tick={{ fill: '#808080', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#808080', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="morning" stackId="a" fill="#8B5CF6" radius={[0, 0, 0, 0]} name="Morning" />
            <Bar dataKey="afternoon" stackId="a" fill="#D9FF3F" name="Afternoon" />
            <Bar dataKey="evening" stackId="a" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Evening" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Heatmap */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="card" style={{ padding: 'var(--space-lg)' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Attendance Heatmap</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '40px repeat(14, 1fr)', gap: 3 }}>
          <div />
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i} style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', padding: '2px 0' }}>
              {i + 6}:00
            </div>
          ))}
          {DAYS.map((day, di) => (
            <>
              <div key={`label-${di}`} style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                {day}
              </div>
              {Array.from({ length: 14 }, (_, hi) => {
                const val = heatmapData.find(h => h.day === di && h.hour === hi + 6)?.value || 0;
                const opacity = Math.min(1, val / 120);
                return (
                  <div key={`${di}-${hi}`} style={{
                    aspectRatio: '1', borderRadius: 4,
                    background: `rgba(139, 92, 246, ${opacity})`,
                    border: '1px solid rgba(255,255,255,0.02)',
                    cursor: 'pointer', transition: 'all 0.2s'
                  }} title={`${DAYS[di]} ${hi + 6}:00 — ${val} check-ins`} />
                );
              })}
            </>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginTop: 'var(--space-base)', justifyContent: 'flex-end' }}>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Less</span>
          {[0.1, 0.3, 0.5, 0.7, 0.9].map(o => (
            <div key={o} style={{ width: 14, height: 14, borderRadius: 3, background: `rgba(139, 92, 246, ${o})` }} />
          ))}
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>More</span>
        </div>
      </motion.div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { attendanceHistory } from '../../data/mockData';
import { ArrowLeft, Flame, CalendarCheck, Clock, ChevronLeft, ChevronRight, Check, X } from 'lucide-react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function Attendance() {
  const navigate = useNavigate();
  const [month, setMonth] = useState(6); // July
  const [year] = useState(2026);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const attendanceMap = {};
  attendanceHistory.forEach(a => { attendanceMap[a.date] = a; });

  const streak = attendanceHistory.filter(a => a.checkedIn).length;
  const totalDays = attendanceHistory.length;
  const percentage = Math.round((streak / totalDays) * 100);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Attendance</h1>
        </div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { icon: Flame, label: 'Streak', value: '14 days', color: '#F59E0B' },
            { icon: CalendarCheck, label: 'This Month', value: `${streak}/${totalDays}`, color: '#22C55E' },
            { icon: Clock, label: 'Rate', value: `${percentage}%`, color: '#8B5CF6' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }} className="stat-card" style={{ padding: 'var(--space-base)' }}>
              <s.icon size={18} style={{ color: s.color }} />
              <div className="stat-card-value" style={{ fontSize: 'var(--text-lg)' }}>{s.value}</div>
              <div className="stat-card-label">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Calendar */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <div className="card" style={{ padding: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-lg)' }}>
              <button className="btn btn-icon-sm btn-ghost" onClick={() => setMonth(Math.max(0, month - 1))}><ChevronLeft size={18} /></button>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{MONTHS[month]} {year}</span>
              <button className="btn btn-icon-sm btn-ghost" onClick={() => setMonth(Math.min(11, month + 1))}><ChevronRight size={18} /></button>
            </div>

            <div className="calendar-grid">
              {DAYS.map(d => (
                <div key={d} className="calendar-day-header">{d}</div>
              ))}
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} className="calendar-day inactive" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const att = attendanceMap[dateStr];
                const isToday = day === new Date().getDate() && month === new Date().getMonth();

                return (
                  <div key={day} className={`calendar-day ${isToday ? 'today' : att?.checkedIn ? 'checked' : ''}`}>
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Recent Check-ins */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Recent Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {attendanceHistory.slice(-7).reverse().map((a, i) => (
              <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md)' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--radius-md)', flexShrink: 0,
                  background: a.checkedIn ? 'var(--success-bg)' : 'var(--danger-bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: a.checkedIn ? 'var(--success)' : 'var(--danger)'
                }}>
                  {a.checkedIn ? <Check size={16} /> : <X size={16} />}
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>
                    {new Date(a.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                  </span>
                </div>
                {a.checkedIn && (
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{a.time}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{a.duration}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

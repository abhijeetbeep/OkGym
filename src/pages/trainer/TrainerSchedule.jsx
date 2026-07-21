import { useState } from 'react';
import { motion } from 'framer-motion';
import { trainerSchedule } from '../../data/mockData';
import { ChevronLeft, ChevronRight, Clock, Users, Plus } from 'lucide-react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const timeSlots = ['6:00 AM','7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM',
  '1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM'];

export default function TrainerSchedule() {
  const [selectedDay, setSelectedDay] = useState(3);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Schedule</h1>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Add Session</button>
        </div>

        {/* Week Selector */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-base)' }}>
            <button className="btn btn-icon-sm btn-ghost"><ChevronLeft size={18} /></button>
            <span style={{ fontWeight: 600, fontFamily: 'var(--font-display)' }}>July 14 - 20, 2026</span>
            <button className="btn btn-icon-sm btn-ghost"><ChevronRight size={18} /></button>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
            {DAYS.map((d, i) => (
              <motion.button key={d} whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedDay(i)}
                style={{
                  flex: 1, padding: 'var(--space-sm) 0', textAlign: 'center',
                  borderRadius: 'var(--radius-lg)', border: '1px solid',
                  borderColor: selectedDay === i ? 'var(--primary)' : 'var(--border)',
                  background: selectedDay === i ? 'var(--primary)' : 'var(--bg-card)',
                  color: selectedDay === i ? 'white' : 'var(--text-secondary)',
                  cursor: 'pointer', transition: 'all 0.2s'
                }}>
                <div style={{ fontSize: 'var(--text-xs)', fontWeight: 500 }}>{d}</div>
                <div style={{ fontSize: 'var(--text-base)', fontWeight: 700, marginTop: 2 }}>{14 + i}</div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Sessions */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>
            {trainerSchedule.length} Session{trainerSchedule.length !== 1 ? 's' : ''} Today
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {trainerSchedule.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="card" style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)',
                  borderLeft: '3px solid var(--primary)'
                }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                  background: 'rgba(139,92,246,0.1)', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--primary-light)' }}>
                    {s.time.split(' ')[0]}
                  </span>
                  <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>{s.time.split(' ')[1]}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-base)', marginBottom: 2 }}>{s.client}</div>
                  <div style={{ display: 'flex', gap: 'var(--space-base)' }}>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Clock size={10} /> {s.duration}
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--primary-light)' }}>{s.type}</span>
                  </div>
                </div>
                <span className="badge badge-accent">{s.status}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

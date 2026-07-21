import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { myBookings } from '../../data/mockData';
import { formatDate } from '../../utils/formatters';
import { ArrowLeft, Calendar, Clock, MapPin, User, X, Check, AlertCircle } from 'lucide-react';

export default function MyBookings() {
  const navigate = useNavigate();
  const statusConfig = {
    Confirmed: { color: 'badge-success', icon: Check },
    Waitlisted: { color: 'badge-warning', icon: AlertCircle },
    Completed: { color: 'badge-neutral', icon: Check },
    Cancelled: { color: 'badge-danger', icon: X },
  };

  const upcoming = myBookings.filter(b => b.status === 'Confirmed' || b.status === 'Waitlisted');
  const past = myBookings.filter(b => b.status === 'Completed' || b.status === 'Cancelled');

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>My Bookings</h1>
        </div>

        {/* Upcoming */}
        <div className="section">
          <h3 className="section-title">Upcoming ({upcoming.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {upcoming.map((b, i) => {
              const st = statusConfig[b.status];
              const StIcon = st.icon;
              return (
                <motion.div key={b.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="card" style={{ padding: 'var(--space-base)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                    <div>
                      <h4 style={{ fontWeight: 700, marginBottom: 4 }}>{b.className}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 'var(--text-sm)', color: 'var(--primary-light)' }}>
                        <User size={12} /> {b.instructor}
                      </div>
                    </div>
                    <span className={`badge ${st.color}`}><StIcon size={10} /> {b.status}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-lg)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={12} /> {formatDate(b.date)}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> {b.time}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} /> {b.branch}</span>
                  </div>
                  {b.status === 'Confirmed' && (
                    <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-md)' }}>
                      <button className="btn btn-outline btn-sm" style={{ flex: 1 }}>Reschedule</button>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }}>Cancel</button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Past */}
        <div className="section">
          <h3 className="section-title">Past ({past.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {past.map((b, i) => {
              const st = statusConfig[b.status];
              const StIcon = st.icon;
              return (
                <motion.div key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="card" style={{ padding: 'var(--space-base)', opacity: 0.7 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <h4 style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{b.className}</h4>
                    <span className={`badge ${st.color}`} style={{ fontSize: 9 }}>{b.status}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-lg)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    <span>{formatDate(b.date)}</span>
                    <span>{b.time}</span>
                    <span>{b.instructor}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

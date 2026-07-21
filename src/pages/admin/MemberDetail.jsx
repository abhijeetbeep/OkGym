import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { membersList } from '../../data/mockData';
import { getInitials, formatDate, formatCurrency } from '../../utils/formatters';
import { ArrowLeft, Crown, Calendar, Phone, Mail, Pause, RefreshCw, Ban, CreditCard } from 'lucide-react';

export default function MemberDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const member = membersList.find(m => m.id === id) || membersList[0];

  const statusColors = { Active: '#22C55E', Expiring: '#F59E0B', Expired: '#EF4444', Frozen: '#3B82F6' };

  return (
    <div>
      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
        style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-2xl)' }}>
        <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Member Detail</h1>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--space-xl)' }}>
        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)', height: 'fit-content' }}>
          <div className="avatar-ring" style={{ margin: '0 auto var(--space-md)', width: 'fit-content' }}>
            <div className="avatar avatar-3xl"><div className="avatar-fallback" style={{ fontSize: 'var(--text-2xl)' }}>{getInitials(member.name)}</div></div>
          </div>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 4 }}>{member.name}</h2>
          <span className="badge" style={{ background: `${statusColors[member.status]}18`, color: statusColors[member.status] }}>
            {member.status}
          </span>

          <div className="divider" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', textAlign: 'left' }}>
            {[
              { icon: Phone, label: 'Phone', value: member.phone },
              { icon: Crown, label: 'Plan', value: member.plan },
              { icon: Calendar, label: 'Joined', value: formatDate(member.joinDate) },
              { icon: Calendar, label: 'Expires', value: formatDate(member.expiry) },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                <item.icon size={16} style={{ color: 'var(--text-muted)' }} />
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{item.label}</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="divider" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            <button className="btn btn-secondary btn-block btn-sm"><Pause size={14} /> Freeze Membership</button>
            <button className="btn btn-secondary btn-block btn-sm"><RefreshCw size={14} /> Extend Plan</button>
            <button className="btn btn-secondary btn-block btn-sm"><CreditCard size={14} /> Process Refund</button>
            <button className="btn btn-danger btn-block btn-sm"><Ban size={14} /> Deactivate</button>
          </div>
        </motion.div>

        {/* Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
            {[
              { label: 'Attendance Rate', value: `${member.attendance}%`, color: '#22C55E' },
              { label: 'Total Paid', value: formatCurrency(10497), color: '#8B5CF6' },
              { label: 'Days Remaining', value: '120', color: '#3B82F6' },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <div className="stat-card-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-card-label">{s.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="card" style={{ padding: 'var(--space-lg)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Recent Activity</h3>
            {[
              { action: 'Checked in', time: 'Today, 6:30 AM', type: 'checkin' },
              { action: 'Completed Push Day workout', time: 'Today, 7:45 AM', type: 'workout' },
              { action: 'Payment received — ₹3,499', time: 'Jul 1, 2026', type: 'payment' },
              { action: 'Booked session with Vikram Singh', time: 'Jun 28, 2026', type: 'booking' },
            ].map((a, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md) 0',
                borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{a.action}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{a.time}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

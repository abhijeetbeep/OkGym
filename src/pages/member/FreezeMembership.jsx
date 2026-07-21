import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Pause, Play, Snowflake, Calendar, AlertTriangle, Info, Check } from 'lucide-react';

export default function FreezeMembership() {
  const navigate = useNavigate();
  const [freezeDays, setFreezeDays] = useState(7);
  const [reason, setReason] = useState('');
  const [startDate, setStartDate] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const reasons = ['Travel', 'Medical', 'Personal', 'Work', 'Other'];

  if (confirmed) {
    return (
      <div className="page">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}
            style={{
              width: 80, height: 80, borderRadius: '50%', background: 'rgba(34,197,94,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-xl)'
            }}>
            <Check size={40} style={{ color: 'var(--success)' }} />
          </motion.div>
          <h2 style={{ fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-md)' }}>
            Membership Frozen ❄️
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 360, marginBottom: 'var(--space-xl)' }}>
            Your membership has been frozen for {freezeDays} days. Your plan expiry will be extended accordingly.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/member')}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Freeze / Pause Membership</h1>
        </div>

        {/* Info */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', gap: 'var(--space-md)', padding: 'var(--space-base) var(--space-lg)',
            background: 'rgba(59,130,246,0.08)', borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(59,130,246,0.15)', marginBottom: 'var(--space-xl)'
          }}>
          <Info size={20} style={{ color: '#3B82F6', flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <strong style={{ color: '#3B82F6' }}>How it works:</strong> When you freeze your membership, your plan expiry date gets extended by the same number of days. You're allowed up to <strong>30 days</strong> of freeze per year.
          </div>
        </motion.div>

        {/* Freeze Options */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="card" style={{ padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>

          {/* Type */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <label style={{ fontWeight: 600, marginBottom: 'var(--space-md)', display: 'block' }}>Type</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
              {[
                { label: 'Freeze', desc: 'Extend plan expiry', icon: Snowflake, color: '#3B82F6' },
                { label: 'Pause', desc: 'Temporary hold', icon: Pause, color: '#F59E0B' },
              ].map((opt, i) => (
                <div key={i} className="card card-interactive" style={{
                  padding: 'var(--space-base)', textAlign: 'center',
                  border: `2px solid ${i === 0 ? opt.color : 'var(--border)'}`,
                  background: i === 0 ? `${opt.color}08` : 'transparent'
                }}>
                  <opt.icon size={24} style={{ color: opt.color, margin: '0 auto var(--space-xs)' }} />
                  <div style={{ fontWeight: 700 }}>{opt.label}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{opt.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
              <label style={{ fontWeight: 600 }}>Duration</label>
              <span style={{ fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--primary-light)' }}>{freezeDays} days</span>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
              {[3, 5, 7, 10, 14, 21, 30].map(d => (
                <button key={d} className={`chip ${freezeDays === d ? 'active' : ''}`}
                  onClick={() => setFreezeDays(d)}>{d} days</button>
              ))}
            </div>
          </div>

          {/* Start Date */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <label style={{ fontWeight: 600, marginBottom: 'var(--space-sm)', display: 'block' }}>Start Date</label>
            <div style={{ position: 'relative' }}>
              <Calendar size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input type="date" className="input" value={startDate} onChange={e => setStartDate(e.target.value)}
                style={{ paddingLeft: 40 }} />
            </div>
          </div>

          {/* Reason */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <label style={{ fontWeight: 600, marginBottom: 'var(--space-sm)', display: 'block' }}>Reason</label>
            <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
              {reasons.map(r => (
                <button key={r} className={`chip ${reason === r ? 'active' : ''}`}
                  onClick={() => setReason(r)}>{r}</button>
              ))}
            </div>
          </div>

          {/* Warning */}
          <div style={{
            display: 'flex', gap: 'var(--space-sm)', padding: 'var(--space-sm) var(--space-base)',
            background: 'rgba(245,158,11,0.08)', borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(245,158,11,0.15)', marginBottom: 'var(--space-xl)',
            fontSize: 'var(--text-xs)', color: 'var(--text-secondary)'
          }}>
            <AlertTriangle size={14} style={{ color: '#F59E0B', flexShrink: 0, marginTop: 2 }} />
            <span>Remaining freeze days this year: <strong style={{ color: 'var(--text)' }}>23 days</strong></span>
          </div>

          <button className="btn btn-primary btn-block btn-lg" onClick={() => setConfirmed(true)}>
            <Snowflake size={18} /> Freeze for {freezeDays} Days
          </button>
        </motion.div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

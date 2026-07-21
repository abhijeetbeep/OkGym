import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { referralData } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ArrowLeft, Copy, Share2, Gift, UserCheck, Clock, Check, Users } from 'lucide-react';

export default function ReferralPage() {
  const navigate = useNavigate();
  const r = referralData;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Refer & Earn</h1>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="card card-gradient" style={{ padding: 'var(--space-2xl)', textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <div style={{ fontSize: '48px', marginBottom: 'var(--space-md)' }}>🎁</div>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-sm)' }}>
            Give ₹500, Get ₹500
          </h2>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-xl)' }}>
            Share your referral code with friends. When they join, you both earn ₹500 in wallet credits!
          </p>

          {/* Code Box */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'var(--bg-input)', border: '2px dashed var(--primary)',
            borderRadius: 'var(--radius-lg)', padding: 'var(--space-base) var(--space-lg)', marginBottom: 'var(--space-lg)'
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', letterSpacing: '0.1em', color: 'var(--primary-light)' }}>
              {r.code}
            </span>
            <button className="btn btn-icon-sm btn-primary"><Copy size={16} /></button>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
            <button className="btn btn-primary" style={{ flex: 1 }}><Share2 size={16} /> Share via WhatsApp</button>
            <button className="btn btn-outline" style={{ flex: 1 }}><Copy size={16} /> Copy Link</button>
          </div>
        </motion.div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { icon: Users, label: 'Referred', value: r.totalReferred, color: '#3B82F6' },
            { icon: UserCheck, label: 'Joined', value: r.successfulJoins, color: '#22C55E' },
            { icon: Gift, label: 'Earned', value: formatCurrency(r.totalEarned), color: '#8B5CF6' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="card" style={{ textAlign: 'center', padding: 'var(--space-base)' }}>
              <s.icon size={20} style={{ color: s.color, margin: '0 auto var(--space-sm)' }} />
              <div style={{ fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>{s.value}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Referral List */}
        <div className="section">
          <h3 className="section-title">Your Referrals</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {r.referrals.map((ref, i) => (
              <motion.div key={ref.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.04 }}
                className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                <div className="avatar avatar-sm">
                  <div className="avatar-fallback" style={{ fontSize: 10 }}>
                    {ref.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{ref.name}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{formatDate(ref.date)}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`badge ${ref.status === 'Joined' ? 'badge-success' : 'badge-warning'}`}>
                    {ref.status === 'Joined' ? <Check size={10} /> : <Clock size={10} />}
                    {ref.status}
                  </span>
                  {ref.reward > 0 && (
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--success)', fontWeight: 600, marginTop: 2 }}>
                      +{formatCurrency(ref.reward)}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

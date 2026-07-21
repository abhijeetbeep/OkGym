import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Download, Share2, Shield, QrCode, Calendar, CreditCard, Sparkles } from 'lucide-react';

export default function DigitalCard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const memberData = {
    memberId: 'OKG-2024-0847',
    plan: 'Premium Pro',
    validFrom: '2024-01-15',
    validTill: '2025-01-15',
    branch: 'Koramangala',
    bloodGroup: 'O+',
    emergencyPhone: '+91 98765 00000',
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Digital Membership Card</h1>
        </div>

        {/* Card Front */}
        <motion.div initial={{ opacity: 0, y: 20, rotateX: 15 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 60%, #8B5CF6 100%)',
            borderRadius: 'var(--radius-2xl)', padding: 'var(--space-2xl)',
            position: 'relative', overflow: 'hidden', marginBottom: 'var(--space-xl)',
            boxShadow: '0 20px 60px rgba(139,92,246,0.25)',
            minHeight: 220
          }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'rgba(217,255,63,0.06)' }} />
          <div style={{ position: 'absolute', bottom: -30, left: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(139,92,246,0.15)' }} />
          <div style={{ position: 'absolute', top: 20, right: 20, width: 50, height: 50, borderRadius: '50%', background: 'rgba(217,255,63,0.08)' }} />

          {/* Holographic strip */}
          <div style={{
            position: 'absolute', top: 0, left: '30%', width: '40%', height: '100%',
            background: 'linear-gradient(180deg, transparent, rgba(217,255,63,0.03), rgba(139,92,246,0.05), transparent)',
            transform: 'skewX(-15deg)'
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-xl)' }}>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'rgba(217,255,63,0.8)', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>
                  OkGym
                </div>
                <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
                  {memberData.plan}
                </div>
              </div>
              <div style={{
                background: 'rgba(217,255,63,0.1)', border: '1px solid rgba(217,255,63,0.2)',
                borderRadius: 'var(--radius-md)', padding: '6px 12px',
                fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700
              }}>
                <Sparkles size={10} style={{ marginRight: 4 }} /> ACTIVE
              </div>
            </div>

            <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '0.08em', marginBottom: 'var(--space-lg)' }}>
              {user?.name || 'Arjun Mehta'}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div style={{ display: 'flex', gap: 'var(--space-xl)' }}>
                <div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Member ID</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, fontFamily: 'monospace', letterSpacing: '0.05em' }}>{memberData.memberId}</div>
                </div>
                <div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Valid Till</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Jan 2025</div>
                </div>
              </div>
              <div style={{
                width: 48, height: 48, borderRadius: 'var(--radius-md)',
                background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <QrCode size={28} style={{ color: 'rgba(255,255,255,0.8)' }} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card Details */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
          <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-md)', fontFamily: 'var(--font-display)' }}>Membership Details</h3>
          {[
            { label: 'Member ID', value: memberData.memberId },
            { label: 'Plan', value: memberData.plan },
            { label: 'Branch', value: memberData.branch },
            { label: 'Valid From', value: new Date(memberData.validFrom).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
            { label: 'Valid Till', value: new Date(memberData.validTill).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
            { label: 'Blood Group', value: memberData.bloodGroup },
            { label: 'Emergency', value: memberData.emergencyPhone },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', padding: 'var(--space-sm) 0',
              borderBottom: i < 6 ? '1px solid var(--border)' : 'none',
              fontSize: 'var(--text-sm)'
            }}>
              <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
              <span style={{ fontWeight: 600 }}>{item.value}</span>
            </div>
          ))}
        </motion.div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          <button className="btn btn-primary" style={{ flex: 1 }}><Download size={16} /> Download Card</button>
          <button className="btn btn-outline" style={{ flex: 1 }}><Share2 size={16} /> Share</button>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          style={{
            textAlign: 'center', padding: 'var(--space-lg)', background: 'rgba(139,92,246,0.05)',
            borderRadius: 'var(--radius-lg)', border: '1px solid rgba(139,92,246,0.1)'
          }}>
          <Shield size={24} style={{ color: 'var(--primary)', margin: '0 auto var(--space-sm)' }} />
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            This digital card is your official gym membership ID. Show it at the entrance for access.
          </p>
        </motion.div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

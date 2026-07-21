import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockUser } from '../../data/mockData';
import { getInitials } from '../../utils/formatters';
import { ArrowLeft, QrCode, RefreshCw, Crown } from 'lucide-react';

export default function QRCheckin() {
  const navigate = useNavigate();
  const u = mockUser;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>QR Check-in</h1>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          style={{ textAlign: 'center', paddingTop: 'var(--space-2xl)' }}>
          <div className="avatar-ring" style={{ margin: '0 auto var(--space-lg)', width: 'fit-content' }}>
            <div className="avatar avatar-xl">
              <div className="avatar-fallback">{getInitials(u.name)}</div>
            </div>
          </div>

          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 4 }}>{u.name}</h2>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2xl)', display: 'inline-flex' }}>
            <Crown size={10} /> {u.membershipPlan}
          </span>

          {/* QR Code */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="qr-container"
          >
            <div className="qr-code" style={{
              width: 220, height: 220, borderRadius: 'var(--radius-2xl)',
              boxShadow: '0 8px 40px rgba(139,92,246,0.3)'
            }}>
              {/* SVG QR Pattern */}
              <svg width="180" height="180" viewBox="0 0 180 180">
                <rect width="180" height="180" fill="white" rx="8" />
                {/* QR Pattern - simplified representation */}
                {[0,1,2,3,4,5,6].map(row => (
                  [0,1,2,3,4,5,6].map(col => {
                    const isCorner = (row < 3 && col < 3) || (row < 3 && col > 3) || (row > 3 && col < 3);
                    const size = 20;
                    const x = 12 + col * (size + 2);
                    const y = 12 + row * (size + 2);
                    return (
                      <rect key={`${row}-${col}`} x={x} y={y} width={size} height={size} rx={3}
                        fill={isCorner || Math.random() > 0.5 ? '#141414' : 'transparent'} />
                    );
                  })
                ))}
                {/* Center logo */}
                <rect x="72" y="72" width="36" height="36" rx="8" fill="#8B5CF6" />
                <text x="90" y="95" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">G</text>
              </svg>
            </div>
          </motion.div>

          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-lg)', marginBottom: 'var(--space-base)' }}>
            Show this QR code at the entrance to check in
          </p>

          <button className="btn btn-secondary" style={{ margin: '0 auto' }}>
            <RefreshCw size={16} /> Refresh QR
          </button>

          <div className="card" style={{ marginTop: 'var(--space-2xl)', textAlign: 'left', padding: 'var(--space-base)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Member ID</span>
              <span style={{ fontWeight: 600, fontFamily: 'var(--font-display)' }}>OKG-{u.id?.slice(-3) || '001'}</span>
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Valid Until</span>
              <span style={{ fontWeight: 600 }}>Nov 15, 2026</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

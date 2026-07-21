import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockUser } from '../../data/mockData';
import { getInitials } from '../../utils/formatters';
import {
  CreditCard, Bell, HelpCircle, Info, LogOut, ChevronRight,
  Settings, Shield, Moon, QrCode, Crown, Edit2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function MemberProfile() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const u = mockUser;

  const menuItems = [
    { icon: Crown, label: 'My Plan', path: '/member/plan', color: '#F59E0B' },
    { icon: CreditCard, label: 'Payment History', path: '/member/payments', color: '#3B82F6' },
    { icon: QrCode, label: 'QR Check-in', path: '/member/qr-checkin', color: '#8B5CF6' },
    { icon: Bell, label: 'Notifications', path: '/member/notifications', color: '#EF4444', badge: 3 },
    { divider: true },
    { icon: Settings, label: 'Settings', path: '/member/settings', color: '#6B7280' },
    { icon: Shield, label: 'Privacy & Security', path: '/member/settings', color: '#22C55E' },
    { icon: HelpCircle, label: 'Help & Support', path: '/member/help', color: '#06B6D4' },
    { icon: Info, label: 'About', path: '/member/about', color: '#A78BFA' },
  ];

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Profile</h1>
        </div>

        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)', position: 'relative' }}>
            <button className="btn btn-icon-sm btn-ghost" style={{ position: 'absolute', top: 'var(--space-base)', right: 'var(--space-base)' }}>
              <Edit2 size={16} />
            </button>
            <div className="avatar-ring" style={{ margin: '0 auto var(--space-base)', width: 'fit-content' }}>
              <div className="avatar avatar-2xl">
                <div className="avatar-fallback" style={{ fontSize: 'var(--text-xl)' }}>
                  {getInitials(u.name)}
                </div>
              </div>
            </div>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 2 }}>{u.name}</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>{u.email}</p>
            <span className="badge badge-primary"><Crown size={10} /> {u.membershipPlan}</span>

            <div className="divider" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-base)' }}>
              {[
                { label: 'Height', value: `${u.height} cm` },
                { label: 'Weight', value: `${u.weight} kg` },
                { label: 'Age', value: `${u.age} yrs` },
              ].map((s, i) => (
                <div key={i}>
                  <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{s.value}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Menu */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="card" style={{ padding: 'var(--space-sm)' }}>
            {menuItems.map((item, i) => {
              if (item.divider) return <div key={i} className="divider" style={{ margin: 'var(--space-sm) var(--space-base)' }} />;
              const Icon = item.icon;
              return (
                <button key={i} className="list-item" onClick={() => navigate(item.path)}
                  style={{ width: '100%' }} id={`menu-${item.label.toLowerCase().replace(/\s/g, '-')}`}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 'var(--radius-md)',
                    background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: item.color
                  }}>
                    <Icon size={18} />
                  </div>
                  <span style={{ flex: 1, textAlign: 'left', fontWeight: 500, fontSize: 'var(--text-base)' }}>{item.label}</span>
                  {item.badge && (
                    <span className="badge badge-danger" style={{ fontSize: '10px', padding: '2px 6px' }}>{item.badge}</span>
                  )}
                  <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Logout */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ marginTop: 'var(--space-xl)' }}>
          <button className="btn btn-danger btn-block" onClick={handleLogout} id="btn-logout">
            <LogOut size={18} /> Sign Out
          </button>
        </motion.div>
      </div>
    </div>
  );
}

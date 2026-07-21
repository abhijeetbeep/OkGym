import { motion } from 'framer-motion';
import { mockAdmin } from '../../data/mockData';
import { getInitials } from '../../utils/formatters';
import { Edit2, Shield, Key, Smartphone, Mail, Save } from 'lucide-react';

export default function AdminProfile() {
  const a = mockAdmin;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-2xl)' }}>
        Admin Profile
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--space-xl)' }}>
        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)', height: 'fit-content' }}>
          <div className="avatar-ring" style={{ margin: '0 auto var(--space-md)', width: 'fit-content' }}>
            <div className="avatar avatar-3xl">
              <div className="avatar-fallback" style={{ fontSize: 'var(--text-2xl)' }}>{getInitials(a.name)}</div>
            </div>
          </div>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 4 }}>{a.name}</h2>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-sm)' }}>{a.email}</p>
          <span className="badge badge-primary">Admin</span>
          <div className="divider" />
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
            <strong>{a.gymName}</strong><br />{a.gymBranch}
          </p>
          <button className="btn btn-outline btn-block" style={{ marginTop: 'var(--space-lg)' }}>
            <Edit2 size={14} /> Edit Profile
          </button>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          {/* Account Info */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            className="card" style={{ padding: 'var(--space-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>Account Information</h3>
              <button className="btn btn-primary btn-sm"><Save size={14} /> Save</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
              <div className="input-group"><label className="input-label">Full Name</label><input className="input" defaultValue={a.name} /></div>
              <div className="input-group"><label className="input-label">Email</label><input className="input" defaultValue={a.email} /></div>
              <div className="input-group"><label className="input-label">Phone</label><input className="input" defaultValue="+91 99887 76543" /></div>
              <div className="input-group"><label className="input-label">Role</label><input className="input" defaultValue="Super Admin" disabled /></div>
            </div>
          </motion.div>

          {/* Security */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="card" style={{ padding: 'var(--space-xl)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-xl)' }}>Security</h3>
            {[
              { icon: Key, label: 'Change Password', desc: 'Last changed 30 days ago' },
              { icon: Smartphone, label: 'Two-Factor Authentication', desc: 'Enabled via Authenticator app' },
              { icon: Shield, label: 'Active Sessions', desc: '2 active sessions' },
              { icon: Mail, label: 'Email Notifications', desc: 'Login alerts and security updates' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                padding: 'var(--space-md) 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 'var(--radius-md)',
                  background: 'rgba(139,92,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--primary-light)'
                }}><item.icon size={18} /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{item.desc}</div>
                </div>
                <button className="btn btn-ghost btn-sm">Manage</button>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

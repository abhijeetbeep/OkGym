import { motion } from 'framer-motion';
import { Settings, Clock, Phone, Mail, MapPin, Globe, Instagram, Save } from 'lucide-react';

export default function GymSettings() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Gym Settings</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>Manage gym profile & preferences</p>
        </div>
        <button className="btn btn-primary"><Save size={16} /> Save Changes</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-xl)' }}>
        {/* Basic Info */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: 'var(--space-xl)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-xl)' }}>Basic Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            <div className="input-group">
              <label className="input-label">Gym Name</label>
              <input className="input" defaultValue="OkGym Fitness Studio" />
            </div>
            <div className="input-group">
              <label className="input-label">Tagline</label>
              <input className="input" defaultValue="Where fitness meets lifestyle" />
            </div>
            <div className="input-group">
              <label className="input-label">Description</label>
              <textarea className="input" rows={3} defaultValue="Premium fitness studio with state-of-the-art equipment, expert trainers, and a welcoming community."
                style={{ resize: 'vertical', minHeight: 80 }} />
            </div>
          </div>
        </motion.div>

        {/* Contact */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="card" style={{ padding: 'var(--space-xl)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-xl)' }}>Contact Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            {[
              { icon: Phone, label: 'Phone', value: '+91 80 4567 8901' },
              { icon: Mail, label: 'Email', value: 'info@okgym.com' },
              { icon: MapPin, label: 'Address', value: '123 Koramangala, Bangalore 560034' },
              { icon: Globe, label: 'Website', value: 'www.okgym.com' },
              { icon: Instagram, label: 'Instagram', value: '@okgym_fitness' },
            ].map((item, i) => (
              <div key={i} className="input-group">
                <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                  <item.icon size={12} /> {item.label}
                </label>
                <input className="input" defaultValue={item.value} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Operating Hours */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="card" style={{ padding: 'var(--space-xl)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-xl)' }}>Operating Hours</h3>
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, i) => (
            <div key={day} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-sm) 0',
              borderBottom: i < 6 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ width: 100, fontSize: 'var(--text-sm)', fontWeight: 500 }}>{day}</span>
              <input className="input" defaultValue={day === 'Sunday' ? '7:00 AM' : '5:00 AM'} style={{ maxWidth: 100, padding: '8px 12px', textAlign: 'center' }} />
              <span style={{ color: 'var(--text-muted)' }}>—</span>
              <input className="input" defaultValue={day === 'Sunday' ? '1:00 PM' : '11:00 PM'} style={{ maxWidth: 100, padding: '8px 12px', textAlign: 'center' }} />
            </div>
          ))}
        </motion.div>

        {/* Preferences */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="card" style={{ padding: 'var(--space-xl)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 'var(--space-xl)' }}>Preferences</h3>
          {[
            { label: 'Auto-renewal reminders', description: 'Send reminders 7 days before expiry', active: true },
            { label: 'QR check-in', description: 'Enable QR code based check-in', active: true },
            { label: 'Guest passes', description: 'Allow members to bring guests', active: false },
            { label: 'Online payments', description: 'Accept online membership payments', active: true },
          ].map((pref, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: 'var(--space-md) 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
              <div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: 2 }}>{pref.label}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{pref.description}</div>
              </div>
              <div className={`toggle ${pref.active ? 'active' : ''}`}>
                <div className="toggle-knob" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

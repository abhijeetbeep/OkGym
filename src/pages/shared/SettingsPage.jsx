import { motion } from 'framer-motion';
import { Moon, Bell, Lock, Globe, Smartphone, Eye, Palette, ChevronRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SettingsPage() {
  const navigate = useNavigate();

  const sections = [
    {
      title: 'Preferences',
      items: [
        { icon: Moon, label: 'Dark Mode', desc: 'Always on', type: 'toggle', active: true, color: '#8B5CF6' },
        { icon: Bell, label: 'Push Notifications', desc: 'Workout reminders, offers', type: 'toggle', active: true, color: '#3B82F6' },
        { icon: Globe, label: 'Language', desc: 'English (India)', type: 'link', color: '#22C55E' },
        { icon: Palette, label: 'Theme Accent', desc: 'Purple', type: 'link', color: '#F59E0B' },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        { icon: Lock, label: 'Change Password', desc: 'Last updated 30 days ago', type: 'link', color: '#EF4444' },
        { icon: Smartphone, label: 'Two-Factor Auth', desc: 'Enabled', type: 'toggle', active: true, color: '#06B6D4' },
        { icon: Eye, label: 'Profile Visibility', desc: 'Members only', type: 'link', color: '#8B5CF6' },
      ],
    },
  ];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Settings</h1>
        </div>

        {sections.map((section, si) => (
          <motion.div key={si} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: si * 0.1 }} className="section">
            <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>{section.title}</h3>
            <div className="card" style={{ padding: 'var(--space-sm)' }}>
              {section.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="list-item" style={{
                    borderBottom: i < section.items.length - 1 ? '1px solid var(--border)' : 'none'
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 'var(--radius-md)',
                      background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: item.color
                    }}>
                      <Icon size={18} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{item.label}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{item.desc}</div>
                    </div>
                    {item.type === 'toggle' ? (
                      <div className={`toggle ${item.active ? 'active' : ''}`}><div className="toggle-knob" /></div>
                    ) : (
                      <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>OkGym v2.0.0 • Build 2026.07</p>
        </motion.div>
      </div>
    </div>
  );
}

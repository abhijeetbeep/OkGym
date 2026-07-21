import { motion } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>About</h1>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          style={{ textAlign: 'center', padding: 'var(--space-3xl) var(--space-xl)' }}>
          <div style={{
            width: 80, height: 80, borderRadius: 'var(--radius-2xl)', margin: '0 auto var(--space-xl)',
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-3xl)', color: '#141414',
            boxShadow: '0 8px 32px rgba(139,92,246,0.3)'
          }}>G</div>
          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-sm)' }}>
            OkGym
          </h2>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-base)' }}>
            Premium Gym Management Platform
          </p>
          <span className="badge badge-primary" style={{ margin: '0 auto var(--space-2xl)', display: 'inline-flex' }}>v2.0.0</span>

          <div className="card" style={{ textAlign: 'left', padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              OkGym is a modern, premium gym management platform designed to streamline
              every aspect of fitness center operations — from member management and
              trainer scheduling to revenue analytics and equipment tracking.
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.8, marginTop: 'var(--space-base)' }}>
              Built with scalability in mind, OkGym supports multi-branch operations,
              role-based access for members, trainers, and administrators, and provides
              real-time insights to help gym owners make data-driven decisions.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {[
              { label: 'Version', value: '2.0.0' },
              { label: 'Build', value: '2026.07.19' },
              { label: 'Platform', value: 'Web (PWA Ready)' },
              { label: 'Framework', value: 'React + Vite' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-md)' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>{item.label}</span>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{item.value}</span>
              </div>
            ))}
          </div>

          <p style={{ marginTop: 'var(--space-2xl)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-xs)' }}>
            Made with <Heart size={14} fill="var(--danger)" color="var(--danger)" /> for fitness enthusiasts
          </p>
        </motion.div>
      </div>
    </div>
  );
}

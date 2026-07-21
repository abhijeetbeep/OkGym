import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell, ArrowRight, Zap, Shield, Users } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="page" style={{ 
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh', padding: 'var(--space-xl)', position: 'relative', overflow: 'hidden',
      background: 'var(--bg)'
    }}>
      {/* Background Effects */}
      <div style={{
        position: 'absolute', top: '-20%', right: '-20%', width: '500px', height: '500px',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-10%', width: '400px', height: '400px',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(217,255,63,0.1) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none'
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        style={{ textAlign: 'center', zIndex: 1, width: '100%', maxWidth: '380px' }}
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          style={{
            width: 88, height: 88, borderRadius: 'var(--radius-2xl)',
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto var(--space-2xl)', boxShadow: '0 8px 40px rgba(139,92,246,0.4)'
          }}
        >
          <Dumbbell size={40} color="#141414" strokeWidth={2.5} />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-4xl)', fontWeight: 800,
            marginBottom: 'var(--space-md)', lineHeight: 1.1
          }}
        >
          <span className="text-gradient">OkGym</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: 'var(--text-lg)', color: 'var(--text-secondary)',
            marginBottom: 'var(--space-4xl)', lineHeight: 1.6
          }}
        >
          Your premium fitness companion.<br />
          Train smarter, manage better.
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-2xl)', marginBottom: 'var(--space-4xl)' }}
        >
          {[
            { icon: Zap, label: 'Smart\nWorkouts' },
            { icon: Shield, label: 'Secure\nPayments' },
            { icon: Users, label: 'Expert\nTrainers' },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              style={{ textAlign: 'center' }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 'var(--radius-lg)',
                background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto var(--space-sm)', color: 'var(--primary-light)'
              }}>
                <f.icon size={22} />
              </div>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', whiteSpace: 'pre-line', lineHeight: 1.3 }}>
                {f.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}
        >
          <button
            className="btn btn-primary btn-lg btn-block"
            onClick={() => navigate('/login')}
            id="btn-get-started"
          >
            Get Started
            <ArrowRight size={20} />
          </button>

          <button
            className="btn btn-secondary btn-lg btn-block"
            onClick={() => navigate('/register')}
            id="btn-create-account"
          >
            Create Account
          </button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-sm)' }}
          >
            By continuing, you agree to our Terms of Service
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
}

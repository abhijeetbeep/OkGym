import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Send } from 'lucide-react';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="page" style={{ minHeight: '100vh', padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column' }}>
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
        style={{ marginBottom: 'var(--space-3xl)' }}>
        <button className="btn btn-icon btn-secondary" onClick={() => navigate('/login')}>
          <ArrowLeft size={20} />
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        {!sent ? (
          <>
            <div style={{
              width: 56, height: 56, borderRadius: 'var(--radius-xl)',
              background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 'var(--space-xl)', color: 'var(--primary-light)'
            }}>
              <Mail size={28} />
            </div>

            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>
              Forgot Password?
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', marginBottom: 'var(--space-2xl)' }}>
              No worries! Enter your email and we'll send you a reset link.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <div className="input-icon-wrapper">
                  <Mail size={18} className="input-icon" />
                  <input type="email" className="input" placeholder="Enter your email"
                    value={email} onChange={(e) => setEmail(e.target.value)} id="input-forgot-email" />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg btn-block" id="btn-send-reset">
                <Send size={18} /> Send Reset Link
              </button>
            </form>
          </>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', paddingTop: 'var(--space-4xl)' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto var(--space-xl)', color: 'var(--success)'
            }}>
              <Send size={36} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
              Email Sent!
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', marginBottom: 'var(--space-2xl)', lineHeight: 1.6 }}>
              We've sent a password reset link to<br />
              <strong style={{ color: 'var(--text)' }}>{email}</strong>
            </p>
            <button className="btn btn-primary btn-lg btn-block" onClick={() => navigate('/login')} id="btn-back-to-login">
              Back to Login
            </button>
            <button style={{ marginTop: 'var(--space-lg)', fontSize: 'var(--text-sm)', color: 'var(--primary-light)', fontWeight: 500 }}
              onClick={() => setSent(false)}>
              Didn't receive? Resend
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

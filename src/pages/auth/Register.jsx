import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const updateForm = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate('/otp-verify'); }, 800);
  };

  return (
    <div className="page" style={{
      minHeight: '100vh', padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', top: '-10%', left: '-20%', width: '400px', height: '400px',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(217,255,63,0.08) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none'
      }} />

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-2xl)' }}
      >
        <button className="btn btn-icon btn-secondary" onClick={() => step === 1 ? navigate('/') : setStep(1)}>
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>Step {step} of 2</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{ flex: 1 }}
      >
        {/* Progress Bar */}
        <div className="progress-bar" style={{ marginBottom: 'var(--space-2xl)', height: 4 }}>
          <div className="progress-bar-fill" style={{ width: step === 1 ? '50%' : '100%' }} />
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 800,
          marginBottom: 'var(--space-sm)'
        }}>
          {step === 1 ? 'Create Account' : 'Almost Done'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', marginBottom: 'var(--space-2xl)' }}>
          {step === 1 ? 'Start your fitness transformation today' : 'Set up your credentials'}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          {step === 1 ? (
            <>
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <div className="input-icon-wrapper">
                  <User size={18} className="input-icon" />
                  <input className="input" placeholder="Enter your full name" value={form.name}
                    onChange={(e) => updateForm('name', e.target.value)} id="input-name" />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <div className="input-icon-wrapper">
                  <Mail size={18} className="input-icon" />
                  <input className="input" type="email" placeholder="Enter your email" value={form.email}
                    onChange={(e) => updateForm('email', e.target.value)} id="input-reg-email" />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Phone Number</label>
                <div className="input-icon-wrapper">
                  <Phone size={18} className="input-icon" />
                  <input className="input" type="tel" placeholder="+91 98765 43210" value={form.phone}
                    onChange={(e) => updateForm('phone', e.target.value)} id="input-phone" />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="input-group">
                <label className="input-label">Password</label>
                <div className="input-icon-wrapper">
                  <Lock size={18} className="input-icon" />
                  <input className="input" type={showPassword ? 'text' : 'password'}
                    placeholder="Create a strong password" value={form.password}
                    onChange={(e) => updateForm('password', e.target.value)} id="input-reg-password" />
                  <button type="button" className="input-action" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Password Strength */}
              <div style={{ display: 'flex', gap: 4 }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{
                    flex: 1, height: 3, borderRadius: 999,
                    background: form.password.length >= i * 3 ? 
                      (form.password.length >= 12 ? 'var(--success)' : form.password.length >= 8 ? 'var(--warning)' : 'var(--danger)') 
                      : 'rgba(255,255,255,0.08)'
                  }} />
                ))}
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                Use 8+ characters with a mix of letters, numbers & symbols
              </p>
            </>
          )}

          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}
            style={{ marginTop: 'var(--space-base)' }} id="btn-register">
            {loading ? (
              <div className="animate-spin" style={{
                width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)',
                borderTopColor: 'white', borderRadius: '50%'
              }} />
            ) : step === 1 ? 'Continue' : 'Create Account'}
          </button>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{ textAlign: 'center', paddingTop: 'var(--space-xl)' }}
      >
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <button style={{ color: 'var(--primary-light)', fontWeight: 600 }} onClick={() => navigate('/login')}>
            Sign In
          </button>
        </p>
      </motion.div>
    </div>
  );
}

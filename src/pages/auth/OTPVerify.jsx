import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function OTPVerify() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate('/role-select'); }, 800);
  };

  return (
    <div className="page" style={{ minHeight: '100vh', padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column' }}>
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
        style={{ marginBottom: 'var(--space-3xl)' }}>
        <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ flex: 1 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 'var(--radius-xl)',
          background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 'var(--space-xl)', color: 'var(--primary-light)'
        }}>
          <ShieldCheck size={28} />
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>
          Verify OTP
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', marginBottom: 'var(--space-2xl)' }}>
          Enter the 6-digit code sent to your phone
        </p>

        {/* OTP Inputs */}
        <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', marginBottom: 'var(--space-2xl)' }}>
          {otp.map((digit, i) => (
            <motion.input
              key={i}
              ref={el => inputRefs.current[i] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              style={{
                width: 48, height: 56, textAlign: 'center', fontSize: 'var(--text-xl)',
                fontWeight: 700, fontFamily: 'var(--font-display)',
                background: digit ? 'rgba(139,92,246,0.1)' : 'var(--bg-input)',
                border: `2px solid ${digit ? 'var(--primary)' : 'var(--border)'}`,
                borderRadius: 'var(--radius-lg)', color: 'var(--text)',
                transition: 'all 0.2s ease', outline: 'none',
              }}
              id={`otp-input-${i}`}
            />
          ))}
        </div>

        <button className="btn btn-primary btn-lg btn-block" onClick={handleVerify}
          disabled={otp.some(d => !d) || loading} id="btn-verify-otp">
          {loading ? (
            <div className="animate-spin" style={{
              width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)',
              borderTopColor: 'white', borderRadius: '50%'
            }} />
          ) : 'Verify & Continue'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
          {timer > 0 ? (
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
              Resend code in <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{timer}s</span>
            </p>
          ) : (
            <button style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-light)', fontWeight: 600 }}
              onClick={() => setTimer(30)}>
              Resend Code
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Check, Shield, Crown, Zap, Star, Clock } from 'lucide-react';

const plans = [
  { id: 1, name: 'Basic', duration: '1 Month', price: 1999, features: ['Gym Access', 'Locker', 'Basic Equipment'], popular: false, color: '#3B82F6' },
  { id: 2, name: 'Premium', duration: '6 Months', price: 8999, features: ['All Basic +', 'Group Classes', 'Diet Plan', 'Personal Trainer (2/mo)'], popular: true, color: '#8B5CF6' },
  { id: 3, name: 'Elite', duration: '12 Months', price: 14999, features: ['All Premium +', 'Unlimited PT', 'Swimming', 'Sauna', 'Priority Support'], popular: false, color: '#F59E0B' },
];

export default function RenewMembership() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(2);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Renew Membership</h1>
        </div>

        {/* Current Plan Alert */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
            padding: 'var(--space-base) var(--space-lg)', marginBottom: 'var(--space-xl)',
            background: 'rgba(245,158,11,0.08)', borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(245,158,11,0.2)'
          }}>
          <Clock size={20} style={{ color: '#F59E0B', flexShrink: 0 }} />
          <div style={{ fontSize: 'var(--text-sm)' }}>
            <strong style={{ color: '#F59E0B' }}>Your plan expires in 12 days.</strong>
            <span style={{ color: 'var(--text-secondary)' }}> Renew now to avoid interruption.</span>
          </div>
        </motion.div>

        {/* Plan Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {plans.map((plan, i) => (
            <motion.div key={plan.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`card card-interactive ${selected === plan.id ? 'card-selected' : ''}`}
              onClick={() => setSelected(plan.id)}
              style={{
                padding: 'var(--space-xl)', position: 'relative', overflow: 'hidden',
                border: selected === plan.id ? `2px solid ${plan.color}` : '1px solid var(--border)',
                cursor: 'pointer'
              }}>
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: 12, right: -28, background: 'var(--accent)', color: '#141414',
                  padding: '3px 32px', fontSize: 9, fontWeight: 800, transform: 'rotate(45deg)',
                  letterSpacing: '0.05em'
                }}>POPULAR</div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 4 }}>
                    {plan.name === 'Elite' ? <Crown size={18} style={{ color: plan.color }} /> : plan.name === 'Premium' ? <Star size={18} style={{ color: plan.color }} /> : <Shield size={18} style={{ color: plan.color }} />}
                    <h3 style={{ fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>{plan.name}</h3>
                  </div>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{plan.duration}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, fontFamily: 'var(--font-display)', color: plan.color }}>
                    ₹{plan.price.toLocaleString()}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                {plan.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                    <Check size={14} style={{ color: plan.color, flexShrink: 0 }} /> {f}
                  </div>
                ))}
              </div>

              {/* Radio */}
              <div style={{
                position: 'absolute', top: 'var(--space-lg)', right: 'var(--space-lg)',
                width: 22, height: 22, borderRadius: '50%',
                border: `2px solid ${selected === plan.id ? plan.color : 'rgba(255,255,255,0.2)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {selected === plan.id && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                    style={{ width: 12, height: 12, borderRadius: '50%', background: plan.color }} />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Payment Button */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <button className="btn btn-primary btn-block btn-lg" style={{ marginBottom: 'var(--space-md)' }}>
            <CreditCard size={18} /> Pay ₹{plans.find(p => p.id === selected)?.price.toLocaleString()} & Renew
          </button>
          <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
            Secure payment via Razorpay. GST included.
          </p>
        </motion.div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { membershipPlans, mockUser } from '../../data/mockData';
import { formatCurrency, getDaysRemaining } from '../../utils/formatters';
import { ArrowLeft, Check, Crown, Star, Clock, ChevronRight } from 'lucide-react';

export default function MyPlan() {
  const navigate = useNavigate();
  const u = mockUser;
  const daysLeft = getDaysRemaining(u.membershipExpiry);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>My Plan</h1>
        </div>

        {/* Current Plan */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div style={{
            background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)', borderRadius: 'var(--radius-2xl)',
            padding: 'var(--space-xl)', position: 'relative', overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-base)' }}>
                <Crown size={20} />
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Plan</span>
              </div>
              <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 4 }}>
                {u.membershipPlan}
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.7)', marginBottom: 'var(--space-lg)' }}>
                {daysLeft > 0 ? `${daysLeft} days remaining` : 'Expired'}
              </p>
              <div className="progress-bar" style={{ background: 'rgba(255,255,255,0.15)' }}>
                <div className="progress-bar-fill" style={{
                  width: `${Math.max(10, 100 - (daysLeft / 365) * 100)}%`,
                  background: 'linear-gradient(90deg, #D9FF3F, #B8E62E)'
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-sm)' }}>
                <span style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.6)' }}>Joined Nov 2025</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.6)' }}>Expires Nov 2026</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Upgrade Plans */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Available Plans</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {membershipPlans.map((plan, i) => (
              <motion.div key={plan.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={`card card-interactive ${plan.popular ? 'card-gradient' : ''}`}
                style={{ position: 'relative' }}>
                {plan.popular && (
                  <span className="badge badge-primary" style={{ position: 'absolute', top: 'var(--space-base)', right: 'var(--space-base)' }}>
                    <Star size={10} /> Popular
                  </span>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-base)', marginBottom: 'var(--space-md)' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 'var(--radius-md)',
                    background: `${plan.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: plan.color
                  }}>
                    <Crown size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>{plan.name}</h4>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                      <span style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)', color: plan.color }}>
                        {formatCurrency(plan.price)}
                      </span>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>/ {plan.duration}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 'var(--space-base)' }}>
                  {plan.features.map((f, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                      <Check size={14} color="var(--success)" />
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button className={`btn btn-block ${plan.popular ? 'btn-primary' : 'btn-outline'}`}>
                  {u.membershipPlan === plan.name ? 'Current Plan' : 'Upgrade'}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

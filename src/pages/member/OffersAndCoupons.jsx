import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Tag, Gift, Copy, Clock, Check, ShoppingCart, Percent, Sparkles } from 'lucide-react';

const offers = [
  { id: 1, title: '50% Off on Annual Plan', desc: 'Get flat 50% discount on our Premium Annual membership. Limited period offer!', validTill: '2024-07-31', type: 'plan', badge: 'HOT DEAL', color: '#EF4444', emoji: '🔥' },
  { id: 2, title: 'Free Personal Training', desc: 'Get 5 free PT sessions when you renew for 6 months or more.', validTill: '2024-06-30', type: 'service', badge: 'EXCLUSIVE', color: '#8B5CF6', emoji: '🏋️' },
  { id: 3, title: 'Refer & Earn ₹1000', desc: 'Refer a friend and earn ₹1000 wallet credit when they join.', validTill: '2024-12-31', type: 'referral', badge: 'ONGOING', color: '#22C55E', emoji: '🎁' },
  { id: 4, title: 'Supplement Store 20% Off', desc: 'Flat 20% off on all supplements and accessories. Use code: FIT20', validTill: '2024-07-15', type: 'store', badge: 'LIMITED', color: '#F59E0B', emoji: '🧴' },
];

const coupons = [
  { id: 1, code: 'FIT50', discount: '50% Off', desc: 'On Annual Plans', minPurchase: '₹5,000', maxDiscount: '₹5,000', validTill: '2024-07-31', used: false },
  { id: 2, code: 'RENEW20', discount: '20% Off', desc: 'On Plan Renewal', minPurchase: '₹3,000', maxDiscount: '₹2,000', validTill: '2024-08-31', used: false },
  { id: 3, code: 'PT500', discount: '₹500 Off', desc: 'On PT Booking', minPurchase: '₹2,000', maxDiscount: '₹500', validTill: '2024-06-30', used: false },
  { id: 4, code: 'STORE15', discount: '15% Off', desc: 'On Store Purchase', minPurchase: '₹1,000', maxDiscount: '₹500', validTill: '2024-12-31', used: true },
];

export default function OffersAndCoupons() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('offers');
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Offers & Coupons</h1>
        </div>

        <div className="tab-bar" style={{ marginBottom: 'var(--space-xl)' }}>
          <button className={`tab-item ${tab === 'offers' ? 'active' : ''}`} onClick={() => setTab('offers')}>
            <Sparkles size={14} /> Offers ({offers.length})
          </button>
          <button className={`tab-item ${tab === 'coupons' ? 'active' : ''}`} onClick={() => setTab('coupons')}>
            <Tag size={14} /> My Coupons ({coupons.length})
          </button>
        </div>

        {tab === 'offers' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {offers.map((offer, i) => (
              <motion.div key={offer.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="card card-interactive" style={{ padding: 'var(--space-lg)', borderLeft: `3px solid ${offer.color}` }}>
                <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 'var(--radius-lg)',
                    background: `${offer.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '28px'
                  }}>{offer.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center', marginBottom: 4 }}>
                      <h3 style={{ fontWeight: 700 }}>{offer.title}</h3>
                    </div>
                    <span className="badge" style={{ background: `${offer.color}15`, color: offer.color, fontSize: 9 }}>{offer.badge}</span>
                  </div>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-md)' }}>{offer.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={10} /> Valid till {new Date(offer.validTill).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </span>
                  <button className="btn btn-primary btn-sm">Claim Offer</button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {coupons.map((coupon, i) => (
              <motion.div key={coupon.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="card" style={{ padding: 0, overflow: 'hidden', opacity: coupon.used ? 0.5 : 1 }}>
                <div style={{ display: 'flex' }}>
                  {/* Left section */}
                  <div style={{
                    background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                    padding: 'var(--space-lg)', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', minWidth: 100,
                    borderRight: '2px dashed rgba(255,255,255,0.2)'
                  }}>
                    <Percent size={16} style={{ marginBottom: 4 }} />
                    <div style={{ fontSize: 'var(--text-lg)', fontWeight: 900, fontFamily: 'var(--font-display)' }}>{coupon.discount}</div>
                  </div>
                  {/* Right section */}
                  <div style={{ padding: 'var(--space-base) var(--space-lg)', flex: 1 }}>
                    <div style={{ fontWeight: 700, marginBottom: 2 }}>{coupon.desc}</div>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
                      marginBottom: 'var(--space-sm)'
                    }}>
                      <span style={{
                        fontFamily: 'monospace', fontWeight: 800, fontSize: 'var(--text-sm)',
                        color: 'var(--accent)', letterSpacing: '0.1em',
                        background: 'rgba(217,255,63,0.08)', padding: '4px 10px',
                        borderRadius: 'var(--radius-sm)', border: '1px dashed rgba(217,255,63,0.3)'
                      }}>{coupon.code}</span>
                      {!coupon.used && (
                        <button className="btn btn-icon-sm btn-ghost"
                          onClick={() => handleCopy(coupon.code)}
                          style={{ color: copiedCode === coupon.code ? 'var(--success)' : 'var(--text-muted)' }}>
                          {copiedCode === coupon.code ? <Check size={14} /> : <Copy size={14} />}
                        </button>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-lg)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                      <span>Min: {coupon.minPurchase}</span>
                      <span>Max: {coupon.maxDiscount}</span>
                      <span><Clock size={9} /> {new Date(coupon.validTill).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                    </div>
                    {coupon.used && <span className="badge badge-neutral" style={{ marginTop: 'var(--space-xs)', fontSize: 9 }}>Used</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

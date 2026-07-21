import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, Mail, Phone, FileText, ChevronRight, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const faqs = [
  { q: 'How do I upgrade my plan?', a: 'Go to Profile → My Plan → Choose a new plan and complete the payment.' },
  { q: 'Can I freeze my membership?', a: 'Yes! Contact the front desk or request a freeze through the app under Settings.' },
  { q: 'How do I book a personal trainer?', a: 'Navigate to Home → Book Trainer → Select a trainer and pick a time slot.' },
  { q: 'What happens if I miss a session?', a: 'Missed sessions can be rescheduled within 24 hours. No-shows may be forfeited.' },
];

export default function HelpSupport() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Help & Support</h1>
        </div>

        {/* Contact Options */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Get in Touch</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
            {[
              { icon: MessageCircle, label: 'Live Chat', desc: 'Response in 5 min', color: '#8B5CF6' },
              { icon: Mail, label: 'Email Us', desc: 'support@okgym.com', color: '#3B82F6' },
              { icon: Phone, label: 'Call Us', desc: '+91 80 4567 8901', color: '#22C55E' },
            ].map((item, i) => (
              <motion.div key={i} whileTap={{ scale: 0.97 }} className="card card-interactive"
                style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 'var(--radius-lg)', margin: '0 auto var(--space-sm)',
                  background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: item.color
                }}><item.icon size={22} /></div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>FAQs</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {faqs.map((faq, i) => (
              <details key={i} className="card" style={{ padding: 'var(--space-base)', cursor: 'pointer' }}>
                <summary style={{ fontWeight: 600, fontSize: 'var(--text-sm)', listStyle: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  {faq.q}
                  <ChevronRight size={16} style={{ color: 'var(--text-muted)', transition: 'transform 0.2s' }} />
                </summary>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: 'var(--space-md)', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--border)' }}>
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

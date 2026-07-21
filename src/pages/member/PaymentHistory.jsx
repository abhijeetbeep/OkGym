import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { paymentHistory } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ArrowLeft, Receipt, Download, CreditCard, Check } from 'lucide-react';

export default function PaymentHistory() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Payment History</h1>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div className="card card-gradient" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
            <CreditCard size={24} style={{ color: 'var(--primary-light)', margin: '0 auto var(--space-md)' }} />
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 4 }}>Total Paid</p>
            <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
              {formatCurrency(paymentHistory.reduce((sum, p) => sum + p.amount, 0))}
            </div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>
              {paymentHistory.length} transactions
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Transactions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {paymentHistory.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }} className="card"
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 'var(--radius-md)', flexShrink: 0,
                  background: 'var(--success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--success)'
                }}>
                  <Check size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 2 }}>{p.plan}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    {formatDate(p.date)} • {p.method}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', fontFamily: 'var(--font-display)' }}>
                    {formatCurrency(p.amount)}
                  </div>
                  <span className="badge badge-success" style={{ fontSize: '9px' }}>{p.status}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

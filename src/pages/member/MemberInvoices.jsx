import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { invoices } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ArrowLeft, FileText, Download, Eye, Check, Clock, AlertCircle } from 'lucide-react';

const statusColors = { Paid: '#22C55E', Overdue: '#EF4444', Pending: '#F59E0B' };

export default function MemberInvoices() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>My Invoices</h1>
        </div>

        {/* Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { label: 'Total Paid', value: formatCurrency(invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.total, 0)), color: '#22C55E' },
            { label: 'Pending', value: formatCurrency(invoices.filter(i => i.status !== 'Paid').reduce((s, i) => s + i.total, 0)), color: '#F59E0B' },
            { label: 'Invoices', value: invoices.length, color: '#8B5CF6' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card" style={{ padding: 'var(--space-base)', textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-lg)', fontWeight: 900, fontFamily: 'var(--font-display)', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Invoice List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {invoices.map((inv, i) => {
            const sc = statusColors[inv.status];
            return (
              <motion.div key={inv.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card" style={{ padding: 'var(--space-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: 2 }}>{inv.plan}</div>
                    <div style={{ fontSize: 'var(--text-xs)', fontFamily: 'monospace', color: 'var(--primary-light)' }}>{inv.invoiceNo}</div>
                  </div>
                  <span className="badge" style={{ background: `${sc}15`, color: sc }}>
                    {inv.status === 'Paid' ? <Check size={10} /> : <Clock size={10} />} {inv.status}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-md)' }}>
                  <div>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Amount: </span>
                    <span style={{ fontWeight: 600 }}>{formatCurrency(inv.amount)}</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}> + GST {formatCurrency(inv.tax)}</span>
                  </div>
                  <div style={{ fontSize: 'var(--text-lg)', fontWeight: 900, fontFamily: 'var(--font-display)' }}>
                    {formatCurrency(inv.total)}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
                  <span>{formatDate(inv.date)}</span>
                  <span>{inv.paymentMethod}</span>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                  <button className="btn btn-outline btn-sm" style={{ flex: 1 }}><Eye size={12} /> View</button>
                  <button className="btn btn-outline btn-sm" style={{ flex: 1 }}><Download size={12} /> Download</button>
                  {inv.status === 'Overdue' && <button className="btn btn-sm" style={{ flex: 1, background: 'var(--danger)', color: 'white' }}>Pay Now</button>}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

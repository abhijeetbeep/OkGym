import { useState } from 'react';
import { motion } from 'framer-motion';
import { invoices, expenses } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { DollarSign, TrendingUp, TrendingDown, AlertCircle, Download, Plus, Filter, Search, FileText, Check, Clock } from 'lucide-react';

const statusColors = { Paid: '#22C55E', Overdue: '#EF4444', Pending: '#F59E0B' };

export default function InvoiceManagement() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = invoices.filter(inv =>
    (!search || inv.memberName.toLowerCase().includes(search.toLowerCase()) || inv.invoiceNo.toLowerCase().includes(search.toLowerCase())) &&
    (statusFilter === 'All' || inv.status === statusFilter)
  );

  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.total, 0);
  const totalOverdue = invoices.filter(i => i.status === 'Overdue').reduce((s, i) => s + i.total, 0);
  const totalTax = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.tax, 0);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Invoices & Billing</h1>
          <p className="admin-page-subtitle">{invoices.length} invoices this month</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <button className="btn btn-outline"><Download size={16} /> Export</button>
          <button className="btn btn-primary"><Plus size={16} /> Create Invoice</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Total Collected', value: formatCurrency(totalRevenue), icon: TrendingUp, color: '#22C55E' },
          { label: 'Overdue Amount', value: formatCurrency(totalOverdue), icon: AlertCircle, color: '#EF4444' },
          { label: 'GST Collected', value: formatCurrency(totalTax), icon: FileText, color: '#F59E0B' },
          { label: 'Invoices', value: invoices.length, icon: DollarSign, color: '#8B5CF6' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
              <div className="stat-label">{s.label}</div>
              <s.icon size={16} style={{ color: s.color }} />
            </div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)', flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 250 }}>
          <Search size={16} className="search-icon" />
          <input className="input" placeholder="Search invoices..." value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="tab-bar" style={{ padding: 3 }}>
          {['All', 'Paid', 'Overdue'].map(st => (
            <button key={st} className={`tab-item ${statusFilter === st ? 'active' : ''}`}
              onClick={() => setStatusFilter(st)} style={{ padding: '8px 16px', fontSize: 'var(--text-xs)' }}>{st}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Member</th>
              <th>Plan</th>
              <th>Amount</th>
              <th>Tax (GST)</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv, i) => (
              <motion.tr key={inv.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}>
                <td><span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 'var(--text-xs)', color: 'var(--primary-light)' }}>{inv.invoiceNo}</span></td>
                <td><strong>{inv.memberName}</strong></td>
                <td>{inv.plan}</td>
                <td>{formatCurrency(inv.amount)}</td>
                <td style={{ color: 'var(--text-muted)' }}>{formatCurrency(inv.tax)}</td>
                <td><strong>{formatCurrency(inv.total)}</strong></td>
                <td>{inv.paymentMethod}</td>
                <td>{formatDate(inv.date)}</td>
                <td>
                  <span className="badge" style={{
                    background: `${statusColors[inv.status]}15`,
                    color: statusColors[inv.status]
                  }}>
                    {inv.status === 'Paid' ? <Check size={10} /> : <Clock size={10} />} {inv.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

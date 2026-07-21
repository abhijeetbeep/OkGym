import { useState } from 'react';
import { motion } from 'framer-motion';
import { campaigns, promotions } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Plus, Send, Mail, Bell, Megaphone, Users, TrendingUp, Eye, MousePointer, Target, Calendar, Edit, MoreVertical } from 'lucide-react';

const statusColors = { Active: '#22C55E', Scheduled: '#3B82F6', Completed: '#6B7280', Draft: '#F59E0B' };
const typeIcons = { 'Push + SMS': Bell, 'Email + WhatsApp': Mail, Push: Bell, 'Email + Push': Mail };

export default function CampaignManager() {
  const [tab, setTab] = useState('campaigns');

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Marketing Hub</h1>
          <p className="admin-page-subtitle">Campaigns, promotions & engagement</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Create Campaign</button>
      </div>

      <div className="tab-bar" style={{ marginBottom: 'var(--space-xl)' }}>
        <button className={`tab-item ${tab === 'campaigns' ? 'active' : ''}`} onClick={() => setTab('campaigns')}>Campaigns ({campaigns.length})</button>
        <button className={`tab-item ${tab === 'promotions' ? 'active' : ''}`} onClick={() => setTab('promotions')}>Promotions ({promotions.length})</button>
      </div>

      {tab === 'campaigns' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 'var(--space-md)' }}>
          {campaigns.map((cmp, i) => {
            const TypeIcon = typeIcons[cmp.type] || Bell;
            return (
              <motion.div key={cmp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }} className="card" style={{ padding: 'var(--space-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                  <div>
                    <h3 style={{ fontWeight: 700, marginBottom: 4 }}>{cmp.name}</h3>
                    <span className="badge" style={{ background: `${statusColors[cmp.status]}15`, color: statusColors[cmp.status] }}>{cmp.status}</span>
                  </div>
                  <button className="btn btn-icon-sm btn-ghost"><MoreVertical size={16} /></button>
                </div>

                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 'var(--space-md)' }}>
                  {cmp.description}
                </p>

                <div style={{ display: 'flex', gap: 'var(--space-lg)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><TypeIcon size={12} /> {cmp.type}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={12} /> {cmp.audienceSize.toLocaleString()}</span>
                  {cmp.budget > 0 && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>💰 {formatCurrency(cmp.budget)}</span>}
                </div>

                {(cmp.openRate || cmp.clickRate) && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-sm)', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', padding: 'var(--space-sm)' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#3B82F6' }}>{cmp.openRate}%</div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>Open Rate</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#22C55E' }}>{cmp.clickRate}%</div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>Click Rate</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#8B5CF6' }}>{cmp.conversions}</div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>Conversions</div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Code</th><th>Type</th><th>Value</th><th>Max Discount</th><th>Min Purchase</th><th>Valid</th><th>Usage</th><th>Status</th></tr>
            </thead>
            <tbody>
              {promotions.map((p, i) => (
                <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                  <td><span style={{ fontFamily: 'var(--font-mono, monospace)', fontWeight: 700, color: 'var(--accent)' }}>{p.code}</span></td>
                  <td>{p.type}</td>
                  <td><strong>{p.type === 'Percentage' ? `${p.value}%` : formatCurrency(p.value)}</strong></td>
                  <td>{formatCurrency(p.maxDiscount)}</td>
                  <td>{formatCurrency(p.minPurchase)}</td>
                  <td style={{ fontSize: 'var(--text-xs)' }}>{formatDate(p.validFrom)} → {formatDate(p.validTo)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                      <div className="progress-bar" style={{ width: 60, height: 4 }}>
                        <div className="progress-bar-fill" style={{ width: `${(p.usedCount / p.usageLimit) * 100}%` }} />
                      </div>
                      <span style={{ fontSize: 'var(--text-xs)' }}>{p.usedCount}/{p.usageLimit}</span>
                    </div>
                  </td>
                  <td><span className="badge" style={{ background: `${statusColors[p.status] || '#6B7280'}15`, color: statusColors[p.status] || '#6B7280' }}>{p.status}</span></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

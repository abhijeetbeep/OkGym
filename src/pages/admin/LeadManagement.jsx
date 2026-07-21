import { useState } from 'react';
import { motion } from 'framer-motion';
import { leads } from '../../data/mockData';
import { formatDate } from '../../utils/formatters';
import { Search, Filter, Plus, Phone, Mail, Calendar, User, ChevronRight, ArrowUpRight } from 'lucide-react';

const stageConfig = {
  Hot: { color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
  Warm: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  Cold: { color: '#3B82F6', bg: 'rgba(59,130,246,0.1)' },
  Converted: { color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
  Lost: { color: '#6B7280', bg: 'rgba(107,114,128,0.1)' },
};

export default function LeadManagement() {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const stages = ['All', 'Hot', 'Warm', 'Cold', 'Converted', 'Lost'];

  const filtered = leads.filter(l =>
    (!search || l.name.toLowerCase().includes(search.toLowerCase()) || l.email.toLowerCase().includes(search.toLowerCase())) &&
    (stageFilter === 'All' || l.stage === stageFilter)
  );

  const hotCount = leads.filter(l => l.stage === 'Hot').length;
  const warmCount = leads.filter(l => l.stage === 'Warm').length;
  const converted = leads.filter(l => l.stage === 'Converted').length;
  const total = leads.length;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Lead Management</h1>
          <p className="admin-page-subtitle">CRM pipeline — {total} leads</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Add Lead</button>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Total Leads', value: total, color: '#8B5CF6' },
          { label: 'Hot Leads', value: hotCount, color: '#EF4444' },
          { label: 'Warm Leads', value: warmCount, color: '#F59E0B' },
          { label: 'Converted', value: converted, color: '#22C55E' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)', flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 250 }}>
          <Search size={16} className="search-icon" />
          <input className="input" placeholder="Search leads..." value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="tab-bar" style={{ padding: 3 }}>
          {stages.map(st => (
            <button key={st} className={`tab-item ${stageFilter === st ? 'active' : ''}`}
              onClick={() => setStageFilter(st)} style={{ padding: '8px 14px', fontSize: 'var(--text-xs)' }}>
              {st !== 'All' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: stageConfig[st]?.color, display: 'inline-block', marginRight: 4 }} />}
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Lead Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 'var(--space-md)' }}>
        {filtered.map((lead, i) => {
          const sc = stageConfig[lead.stage] || stageConfig.Cold;
          return (
            <motion.div key={lead.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="card card-interactive" style={{ padding: 'var(--space-lg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <div className="avatar">
                    <div className="avatar-fallback">{lead.name.split(' ').map(n => n[0]).join('')}</div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{lead.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{lead.source}</div>
                  </div>
                </div>
                <span className="badge" style={{ background: sc.bg, color: sc.color, fontWeight: 600 }}>{lead.stage}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}><Phone size={12} /> {lead.phone}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}><Mail size={12} /> {lead.email}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}><ArrowUpRight size={12} /> Interested in: <strong style={{ color: 'var(--text)' }}>{lead.interest}</strong></div>
              </div>

              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: 'var(--space-md)', lineHeight: 1.5 }}>
                "{lead.notes}"
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><User size={10} /> {lead.assignedTo}</span>
                {lead.followUpDate && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={10} /> Follow-up: {formatDate(lead.followUpDate)}</span>
                )}
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-md)' }}>
                <button className="btn btn-outline btn-sm" style={{ flex: 1 }}>Call</button>
                <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>Follow Up</button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

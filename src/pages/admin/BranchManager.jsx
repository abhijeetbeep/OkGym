import { motion } from 'framer-motion';
import { branches } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';
import { Plus, Building2, Users, Dumbbell, TrendingUp, MapPin } from 'lucide-react';

export default function BranchManager() {
  const total = { members: branches.reduce((s, b) => s + b.members, 0), revenue: branches.reduce((s, b) => s + b.revenue, 0) };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Branches</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>{branches.length} active branches</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Add Branch</button>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        {[
          { icon: Building2, label: 'Total Branches', value: branches.length, color: '#8B5CF6' },
          { icon: Users, label: 'Total Members', value: total.members, color: '#22C55E' },
          { icon: TrendingUp, label: 'Total Revenue', value: formatCurrency(total.revenue), color: '#3B82F6' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div className="stat-card-icon" style={{ background: `${s.color}18`, color: s.color }}><s.icon size={20} /></div>
            <div className="stat-card-value">{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Branch Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-xl)' }}>
        {branches.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="card card-interactive" style={{ padding: 'var(--space-xl)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 'var(--radius-xl)',
                background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-light)'
              }}><Building2 size={22} /></div>
              <div>
                <h3 style={{ fontWeight: 700 }}>{b.name}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <MapPin size={12} /> {b.city}
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-base)' }}>
              {[
                { label: 'Members', value: b.members },
                { label: 'Trainers', value: b.trainers },
                { label: 'Revenue', value: formatCurrency(b.revenue) },
              ].map((s, j) => (
                <div key={j} style={{ textAlign: 'center', padding: 'var(--space-sm)', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)' }}>{s.value}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>

            <span className="badge badge-success">● {b.status}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

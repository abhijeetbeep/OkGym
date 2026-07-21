import { useState } from 'react';
import { motion } from 'framer-motion';
import { lockers } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Lock, Unlock, Wrench, Plus, Search, User, MapPin, Calendar, DollarSign } from 'lucide-react';

const statusConfig = { Occupied: { icon: Lock, color: '#3B82F6', bg: 'rgba(59,130,246,0.1)' }, Available: { icon: Unlock, color: '#22C55E', bg: 'rgba(34,197,94,0.1)' }, Maintenance: { icon: Wrench, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' } };

export default function LockerManagement() {
  const [zoneFilter, setZoneFilter] = useState('All');
  const zones = ['All', ...new Set(lockers.map(l => l.zone))];

  const filtered = lockers.filter(l => zoneFilter === 'All' || l.zone === zoneFilter);
  const occupied = lockers.filter(l => l.status === 'Occupied').length;
  const available = lockers.filter(l => l.status === 'Available').length;
  const revenue = lockers.filter(l => l.status === 'Occupied').reduce((s, l) => s + l.monthlyRent, 0);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Locker Management</h1>
          <p className="admin-page-subtitle">{lockers.length} lockers across {new Set(lockers.map(l => l.zone)).size} zones</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Add Locker</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Occupied', value: occupied, color: '#3B82F6' },
          { label: 'Available', value: available, color: '#22C55E' },
          { label: 'Maintenance', value: lockers.length - occupied - available, color: '#F59E0B' },
          { label: 'Monthly Revenue', value: formatCurrency(revenue), color: '#8B5CF6' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="card-scroll" style={{ marginBottom: 'var(--space-xl)' }}>
        {zones.map(z => (
          <button key={z} className={`chip ${zoneFilter === z ? 'active' : ''}`}
            onClick={() => setZoneFilter(z)}>{z}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'var(--space-md)' }}>
        {filtered.map((locker, i) => {
          const st = statusConfig[locker.status];
          const StIcon = st.icon;
          return (
            <motion.div key={locker.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              className="card" style={{ padding: 'var(--space-lg)', borderLeft: `3px solid ${st.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: st.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <StIcon size={16} style={{ color: st.color }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontFamily: 'var(--font-display)' }}>{locker.number}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{locker.size}</div>
                  </div>
                </div>
                <span className="badge" style={{ background: st.bg, color: st.color }}>{locker.status}</span>
              </div>

              {locker.member ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><User size={11} /> {locker.member}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><DollarSign size={11} /> {formatCurrency(locker.monthlyRent)}/mo</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={11} /> Exp: {formatDate(locker.expiryDate)}</span>
                </div>
              ) : (
                <button className="btn btn-outline btn-sm btn-block" style={{ marginTop: 'var(--space-sm)' }}>Assign Member</button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

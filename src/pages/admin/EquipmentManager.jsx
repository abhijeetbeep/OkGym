import { useState } from 'react';
import { motion } from 'framer-motion';
import { equipment } from '../../data/mockData';
import { formatDate } from '../../utils/formatters';
import { Plus, Search, X, Wrench, AlertTriangle, Check, Clock } from 'lucide-react';

export default function EquipmentManager() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(equipment.map(e => e.category))];
  const conditionColors = { Excellent: 'badge-success', Good: 'badge-info', Fair: 'badge-warning', Poor: 'badge-danger' };

  const filtered = equipment.filter(e =>
    (!search || e.name.toLowerCase().includes(search.toLowerCase())) &&
    (category === 'All' || e.category === category)
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Equipment</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>{equipment.length} items tracked</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Add Equipment</button>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)', alignItems: 'center' }}>
        <div className="search-bar" style={{ maxWidth: 300 }}>
          <Search size={18} className="search-icon" />
          <input className="input" placeholder="Search equipment..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
          {search && <button className="search-clear" onClick={() => setSearch('')}><X size={14} /></button>}
        </div>
        <div className="tab-bar" style={{ padding: 3 }}>
          {categories.map(c => (
            <button key={c} className={`tab-item ${category === c ? 'active' : ''}`}
              onClick={() => setCategory(c)} style={{ padding: '8px 14px' }}>{c}</button>
          ))}
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Equipment</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Condition</th>
              <th>Last Maintenance</th>
              <th>Next Maintenance</th>
              <th>Warranty</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((eq, i) => (
              <motion.tr key={eq.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 'var(--radius-md)',
                      background: 'rgba(139,92,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--primary-light)'
                    }}><Wrench size={16} /></div>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{eq.name}</span>
                  </div>
                </td>
                <td><span className="badge badge-neutral">{eq.category}</span></td>
                <td style={{ fontWeight: 600, fontFamily: 'var(--font-display)' }}>{eq.quantity}</td>
                <td><span className={`badge ${conditionColors[eq.condition]}`}>{eq.condition}</span></td>
                <td style={{ fontSize: 'var(--text-sm)' }}>{formatDate(eq.lastMaintenance)}</td>
                <td style={{ fontSize: 'var(--text-sm)' }}>{formatDate(eq.nextMaintenance)}</td>
                <td style={{ fontSize: 'var(--text-sm)' }}>{formatDate(eq.warranty)}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { inventory } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Package, AlertTriangle, Plus, Download, Search, TrendingDown, ShoppingCart, Truck } from 'lucide-react';

export default function InventoryManagement() {
  const [search, setSearch] = useState('');
  const filtered = inventory.filter(i =>
    !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase())
  );

  const lowStock = inventory.filter(i => i.stock <= i.minStock);
  const totalValue = inventory.reduce((s, i) => s + (i.stock * i.costPerUnit), 0);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Inventory Management</h1>
          <p className="admin-page-subtitle">{inventory.length} items tracked — {lowStock.length} low stock alerts</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <button className="btn btn-outline"><Download size={16} /> Export</button>
          <button className="btn btn-primary"><Plus size={16} /> Add Item</button>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Total Items', value: inventory.length, icon: Package, color: '#8B5CF6' },
          { label: 'Low Stock Alerts', value: lowStock.length, icon: AlertTriangle, color: '#EF4444' },
          { label: 'Inventory Value', value: formatCurrency(totalValue), icon: ShoppingCart, color: '#22C55E' },
          { label: 'Vendors', value: new Set(inventory.map(i => i.vendor)).size, icon: Truck, color: '#3B82F6' },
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

      {/* Low Stock Alert */}
      {lowStock.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base) var(--space-lg)',
            background: 'rgba(239,68,68,0.08)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(239,68,68,0.2)',
            marginBottom: 'var(--space-xl)'
          }}>
          <AlertTriangle size={20} style={{ color: 'var(--danger)', flexShrink: 0 }} />
          <div style={{ flex: 1, fontSize: 'var(--text-sm)' }}>
            <strong style={{ color: 'var(--danger)' }}>{lowStock.length} items below minimum stock: </strong>
            {lowStock.map(i => i.name).join(', ')}
          </div>
          <button className="btn btn-sm" style={{ background: 'var(--danger)', color: 'white', flexShrink: 0 }}>Reorder</button>
        </motion.div>
      )}

      <div className="search-bar" style={{ marginBottom: 'var(--space-lg)', maxWidth: 400 }}>
        <Search size={16} className="search-icon" />
        <input className="input" placeholder="Search inventory..." value={search}
          onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr><th>Item</th><th>Category</th><th>Stock</th><th>Min Stock</th><th>Status</th><th>Cost/Unit</th><th>Total Value</th><th>Vendor</th><th>Last Restocked</th></tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => {
              const isLow = item.stock <= item.minStock;
              const stockPct = Math.min(100, (item.stock / (item.minStock * 3)) * 100);
              return (
                <motion.tr key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  style={{ background: isLow ? 'rgba(239,68,68,0.04)' : 'transparent' }}>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.category}</td>
                  <td>
                    <span style={{ fontWeight: 700, color: isLow ? 'var(--danger)' : 'var(--text)' }}>
                      {item.stock} {item.unit}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>{item.minStock} {item.unit}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                      <div className="progress-bar" style={{ width: 60, height: 4 }}>
                        <div className="progress-bar-fill" style={{
                          width: `${stockPct}%`,
                          background: isLow ? 'var(--danger)' : stockPct < 50 ? 'var(--warning)' : 'var(--success)'
                        }} />
                      </div>
                      {isLow && <AlertTriangle size={12} style={{ color: 'var(--danger)' }} />}
                    </div>
                  </td>
                  <td>{formatCurrency(item.costPerUnit)}</td>
                  <td>{formatCurrency(item.stock * item.costPerUnit)}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{item.vendor}</td>
                  <td style={{ fontSize: 'var(--text-xs)' }}>{formatDate(item.lastRestocked)}</td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { storeProducts, storeCategories } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';
import { Search, X, Star, ShoppingCart, ArrowLeft, Tag, TrendingUp } from 'lucide-react';

export default function StorePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = storeProducts.filter(p =>
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())) &&
    (category === 'All' || p.category === category)
  );

  const bestsellers = storeProducts.filter(p => p.bestseller);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Store</h1>
          </div>
          <button className="btn btn-icon btn-secondary notification-badge" onClick={() => navigate('/member/cart')}>
            <ShoppingCart size={20} />
            <span className="notification-count">2</span>
          </button>
        </div>

        {/* Search */}
        <div className="search-bar" style={{ marginBottom: 'var(--space-lg)' }}>
          <Search size={18} className="search-icon" />
          <input className="input" placeholder="Search products..." value={search}
            onChange={e => setSearch(e.target.value)} />
          {search && <button className="search-clear" onClick={() => setSearch('')}><X size={14} /></button>}
        </div>

        {/* Categories */}
        <div className="card-scroll" style={{ marginBottom: 'var(--space-xl)' }}>
          {storeCategories.map(c => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`}
              onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>

        {/* Bestsellers Banner */}
        {category === 'All' && !search && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="section">
            <div className="section-header">
              <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                <TrendingUp size={16} style={{ color: 'var(--accent)' }} /> Bestsellers
              </h3>
            </div>
            <div className="card-scroll">
              {bestsellers.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }} className="card card-interactive"
                  style={{ width: 160, padding: 'var(--space-base)', flexShrink: 0 }}
                  onClick={() => navigate(`/member/store/${p.id}`)}>
                  <div style={{
                    width: '100%', height: 100, borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-sm)',
                    background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(217,255,63,0.05))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 'var(--text-3xl)'
                  }}>📦</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 2 }}>{p.brand}</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{p.name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-xs)' }}>
                    <span style={{ fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--accent)' }}>{formatCurrency(p.price)}</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', textDecoration: 'line-through' }}>{formatCurrency(p.mrp)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Product Grid */}
        <div className="section">
          {category !== 'All' && <h3 className="section-title">{category}</h3>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-md)' }}>
            {filtered.map((p, i) => {
              const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
              return (
                <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="card card-interactive" style={{ padding: 'var(--space-base)', position: 'relative' }}
                  onClick={() => navigate(`/member/store/${p.id}`)}>
                  {discount > 0 && (
                    <span className="badge badge-accent" style={{
                      position: 'absolute', top: 8, right: 8, fontSize: 9, padding: '2px 6px', color: '#141414'
                    }}>-{discount}%</span>
                  )}
                  <div style={{
                    width: '100%', height: 90, borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-sm)',
                    background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 'var(--text-2xl)'
                  }}>📦</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>{p.brand}</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 4, lineHeight: 1.3, minHeight: 36 }}>{p.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginBottom: 4 }}>
                    <Star size={10} fill="#F59E0B" color="#F59E0B" />
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>{p.rating}</span>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>({p.reviews})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-xs)' }}>
                    <span style={{ fontWeight: 800, fontFamily: 'var(--font-display)' }}>{formatCurrency(p.price)}</span>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)', textDecoration: 'line-through' }}>{formatCurrency(p.mrp)}</span>
                  </div>
                  <button className="btn btn-primary btn-sm btn-block" style={{ marginTop: 'var(--space-sm)' }}>Add to Cart</button>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

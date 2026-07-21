import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { trainers } from '../../data/mockData';
import { formatCurrency, getInitials } from '../../utils/formatters';
import { ArrowLeft, Star, Clock, Users, ChevronRight, Search, X } from 'lucide-react';
import { useState } from 'react';

export default function BookTrainer() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const filtered = trainers.filter(t => !search || t.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-base)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Book Trainer</h1>
        </div>

        <div className="search-bar" style={{ marginBottom: 'var(--space-xl)' }}>
          <Search size={18} className="search-icon" />
          <input className="input" placeholder="Search trainers..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
          {search && <button className="search-clear" onClick={() => setSearch('')}><X size={14} /></button>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          {filtered.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }} className="card card-interactive"
              style={{ padding: 'var(--space-lg)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-base)' }}>
                <div className="avatar avatar-xl">
                  <div className="avatar-fallback">{getInitials(t.name)}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 2 }}>
                    <h3 style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{t.name}</h3>
                    {t.available && <div className="status-dot active" />}
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-light)', marginBottom: 4 }}>{t.specialization}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-base)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 'var(--text-xs)', color: 'var(--accent)' }}>
                      <Star size={12} fill="var(--accent)" /> {t.rating} ({t.reviews})
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Users size={12} /> {t.clients} clients
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                <div>
                  <span style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
                    {formatCurrency(t.price)}
                  </span>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}> / {t.pricePer}</span>
                </div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Clock size={12} /> {t.nextSlot}
                </span>
              </div>

              <button className={`btn btn-block ${t.available ? 'btn-primary' : 'btn-secondary'}`}
                disabled={!t.available}>
                {t.available ? 'Book Now' : 'Not Available'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

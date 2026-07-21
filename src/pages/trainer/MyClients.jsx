import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { trainerClients } from '../../data/mockData';
import { getInitials } from '../../utils/formatters';
import { Search, X, ChevronRight, Clock, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export default function MyClients() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const filtered = trainerClients.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-base)' }}>
            My Clients
          </h1>
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input className="input" placeholder="Search clients..." value={search}
              onChange={(e) => setSearch(e.target.value)} />
            {search && <button className="search-clear" onClick={() => setSearch('')}><X size={14} /></button>}
          </div>
        </div>

        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
          {filtered.length} client{filtered.length !== 1 ? 's' : ''}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {filtered.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }} whileTap={{ scale: 0.98 }}
              className="card card-interactive"
              onClick={() => navigate(`/trainer/clients/${c.id}`)}
              style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
              <div className="avatar">
                <div className="avatar-fallback">{getInitials(c.name)}</div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 2 }}>
                  <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }} className="truncate">{c.name}</span>
                  <span className="badge badge-primary" style={{ fontSize: '9px' }}>{c.plan}</span>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-base)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{c.goal}</span>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Clock size={10} /> {c.nextSession}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'var(--space-sm)' }}>
                  <div className="progress-bar" style={{ flex: 1, height: 4 }}>
                    <div className="progress-bar-fill" style={{ width: `${c.progress}%` }} />
                  </div>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--primary-light)', fontWeight: 600 }}>{c.progress}%</span>
                </div>
              </div>
              <ChevronRight size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

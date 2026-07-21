import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { gymClasses, classCategories } from '../../data/mockData';
import { Search, X, Star, Clock, Users, Flame, MapPin, ChevronRight, Filter } from 'lucide-react';

export default function ClassDiscovery() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('All');

  const filtered = gymClasses.filter(c =>
    (!search || c.name.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase())) &&
    (activeCategory === 'all' || c.category === activeCategory) &&
    (difficulty === 'All' || c.difficulty === difficulty)
  );

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>Classes</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>
            {gymClasses.length} classes available
          </p>
        </div>

        {/* Search */}
        <div className="search-bar" style={{ marginBottom: 'var(--space-lg)' }}>
          <Search size={18} className="search-icon" />
          <input className="input" placeholder="Search classes or instructors..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
          {search && <button className="search-clear" onClick={() => setSearch('')}><X size={14} /></button>}
        </div>

        {/* Category Scroll */}
        <div className="card-scroll" style={{ marginBottom: 'var(--space-lg)' }}>
          <button className={`chip ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}>All</button>
          {classCategories.map(cat => (
            <button key={cat.id} className={`chip ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}>
              <span>{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>

        {/* Difficulty Filter */}
        <div className="tab-bar" style={{ marginBottom: 'var(--space-xl)', padding: 3 }}>
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map(d => (
            <button key={d} className={`tab-item ${difficulty === d ? 'active' : ''}`}
              onClick={() => setDifficulty(d)} style={{ padding: '8px 14px', fontSize: 'var(--text-xs)' }}>{d}</button>
          ))}
        </div>

        {/* Class Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          {filtered.map((cls, i) => {
            const cat = classCategories.find(c => c.id === cls.category);
            const spotsLeft = cls.capacity - cls.enrolled;
            return (
              <motion.div key={cls.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="card card-interactive" style={{ padding: 'var(--space-base)' }}
                onClick={() => navigate(`/member/classes/${cls.id}`)}>
                <div style={{ display: 'flex', gap: 'var(--space-base)' }}>
                  {/* Icon */}
                  <div style={{
                    width: 64, height: 64, borderRadius: 'var(--radius-lg)', flexShrink: 0,
                    background: `${cat?.color || '#8B5CF6'}15`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '28px'
                  }}>{cat?.icon}</div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                      <h3 style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{cls.name}</h3>
                      <ChevronRight size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    </div>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-light)', marginBottom: 6 }}>{cls.instructor}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', marginBottom: 8 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        <Clock size={11} /> {cls.duration} min
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        <Flame size={11} /> {cls.calories} cal
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        <Star size={11} fill="#F59E0B" color="#F59E0B" /> {cls.rating}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        <MapPin size={11} /> {cls.branch}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
                      <span className={`badge ${cls.difficulty === 'Advanced' ? 'badge-danger' : cls.difficulty === 'Intermediate' ? 'badge-warning' : 'badge-success'}`}>
                        {cls.difficulty}
                      </span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{cls.time}</span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{cls.days.join(', ')}</span>
                      <span style={{
                        marginLeft: 'auto', fontSize: 'var(--text-xs)', fontWeight: 600,
                        color: spotsLeft <= 3 ? 'var(--danger)' : spotsLeft <= 8 ? 'var(--warning)' : 'var(--success)'
                      }}>
                        {spotsLeft === 0 ? 'Full' : `${spotsLeft} spots left`}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon"><Search size={28} /></div>
            <div className="empty-state-title">No classes found</div>
            <div className="empty-state-text">Try adjusting your filters</div>
          </div>
        )}

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

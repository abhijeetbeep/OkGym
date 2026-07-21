import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { workoutCategories, exercises } from '../../data/mockData';
import { ArrowLeft, Search, X, Clock, Flame, ChevronRight, Dumbbell } from 'lucide-react';

export default function WorkoutLibrary() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = exercises.filter(e => {
    const matchesCategory = selectedCategory === 'all' || e.category === selectedCategory;
    const matchesSearch = !search || e.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-base)' }}>
            Workout Library
          </h1>
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input className="input" placeholder="Search exercises..." value={search}
              onChange={(e) => setSearch(e.target.value)} id="search-exercises" />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')}><X size={14} /></button>
            )}
          </div>
        </div>

        {/* Categories */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="section" style={{ marginTop: 'var(--space-base)' }}>
          <div className="card-scroll" style={{ gap: 'var(--space-sm)' }}>
            <button className={`chip ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}>
              All
            </button>
            {workoutCategories.map(cat => (
              <button key={cat.id} className={`chip ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}>
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Category Cards */}
        {selectedCategory === 'all' && !search && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="section">
            <h3 className="section-title">Categories</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-md)', marginTop: 'var(--space-base)' }}>
              {workoutCategories.map((cat, i) => (
                <motion.div key={cat.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }} whileTap={{ scale: 0.97 }}
                  className="card card-interactive" onClick={() => setSelectedCategory(cat.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 'var(--radius-md)',
                    background: `${cat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 'var(--text-xl)'
                  }}>
                    {cat.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{cat.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{cat.count} exercises</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Exercise List */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          {(search || selectedCategory !== 'all') && (
            <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>
              {filtered.length} Exercise{filtered.length !== 1 ? 's' : ''}
            </h3>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {filtered.map((ex, i) => (
              <motion.div key={ex.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }} whileTap={{ scale: 0.98 }}
                className="card card-interactive" onClick={() => navigate(`/member/workouts/${ex.id}`)}
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--primary-light)', flexShrink: 0
                }}>
                  <Dumbbell size={22} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-base)', marginBottom: 2 }} className="truncate">{ex.name}</div>
                  <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Dumbbell size={10} /> {ex.sets}×{ex.reps}
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Clock size={10} /> {ex.restTime}s rest
                    </span>
                  </div>
                </div>
                <span className={`badge ${ex.difficulty === 'Beginner' ? 'badge-success' : ex.difficulty === 'Advanced' ? 'badge-danger' : 'badge-warning'}`}>
                  {ex.difficulty}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

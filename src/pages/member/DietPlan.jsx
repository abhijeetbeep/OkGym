import { motion } from 'framer-motion';
import { dietPlan } from '../../data/mockData';
import { getPercentage } from '../../utils/formatters';
import { Apple, Flame, Beef, Wheat, Droplets, Check, Clock, ChevronRight } from 'lucide-react';

export default function DietPlan() {
  const d = dietPlan;
  const calPercent = getPercentage(d.consumed, d.dailyCalories);

  const macros = [
    { label: 'Protein', ...d.protein, color: '#EF4444', icon: Beef },
    { label: 'Carbs', ...d.carbs, color: '#3B82F6', icon: Wheat },
    { label: 'Fats', ...d.fats, color: '#F59E0B', icon: Droplets },
  ];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Diet Plan</h1>
        </div>

        {/* Calorie Overview */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div className="card card-gradient" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
            <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto var(--space-lg)' }}>
              <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
                <circle cx="70" cy="70" r="60" fill="none" stroke="url(#calorieGrad)" strokeWidth="10"
                  strokeLinecap="round" strokeDasharray={`${calPercent * 3.77} 377`} />
                <defs>
                  <linearGradient id="calorieGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#D9FF3F" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <Flame size={18} style={{ color: 'var(--accent)', marginBottom: 2 }} />
                <span style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{d.consumed}</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>/ {d.dailyCalories} cal</span>
              </div>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              {d.dailyCalories - d.consumed} calories remaining today
            </p>
          </div>
        </motion.div>

        {/* Macros */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Macronutrients</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
            {macros.map((m, i) => {
              const Icon = m.icon;
              const pct = getPercentage(m.consumed, m.target);
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }} className="card" style={{ textAlign: 'center', padding: 'var(--space-base)' }}>
                  <Icon size={18} style={{ color: m.color, margin: '0 auto var(--space-xs)' }} />
                  <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                    {m.consumed}<span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{m.unit}</span>
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-sm)' }}>
                    / {m.target}{m.unit}
                  </div>
                  <div className="progress-bar" style={{ height: 4 }}>
                    <div className="progress-bar-fill" style={{ width: `${pct}%`, background: m.color }} />
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>{m.label}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Meals */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Today's Meals</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {d.meals.map((meal, i) => (
              <motion.div key={meal.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.04 }}
                className="card card-interactive" style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)',
                  opacity: meal.completed ? 0.7 : 1
                }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 'var(--radius-md)', flexShrink: 0,
                  background: meal.completed ? 'var(--success-bg)' : 'rgba(139,92,246,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: meal.completed ? 'var(--success)' : 'var(--primary-light)'
                }}>
                  {meal.completed ? <Check size={18} /> : <Apple size={18} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', textDecoration: meal.completed ? 'line-through' : 'none' }}>
                      {meal.name}
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Clock size={10} /> {meal.time}
                    </span>
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }} className="truncate">
                    {meal.items.join(' • ')}
                  </p>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 600, marginTop: 2, display: 'block' }}>
                    {meal.calories} cal
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

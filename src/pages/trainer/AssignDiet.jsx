import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, X, Apple, Clock, Save, Beef, Wheat, Droplets } from 'lucide-react';

const mealTemplates = [
  { name: 'High Protein Breakfast', calories: 520, items: ['4 Egg Whites', 'Oats with Banana', 'Greek Yogurt'] },
  { name: 'Lean Lunch', calories: 650, items: ['Chicken Breast 200g', 'Brown Rice 150g', 'Mixed Vegetables'] },
  { name: 'Post-Workout Shake', calories: 300, items: ['Whey Protein 2 scoops', 'Banana', 'Peanut Butter'] },
  { name: 'Balanced Dinner', calories: 550, items: ['Salmon 180g', 'Sweet Potato', 'Steamed Broccoli'] },
  { name: 'Healthy Snack', calories: 200, items: ['Mixed Nuts 30g', 'Apple', 'Green Tea'] },
];

export default function AssignDiet() {
  const navigate = useNavigate();
  const [meals, setMeals] = useState([mealTemplates[0], mealTemplates[1]]);
  const [dailyTarget, setDailyTarget] = useState(2400);

  const totalCal = meals.reduce((sum, m) => sum + m.calories, 0);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)', flex: 1 }}>Assign Diet</h1>
          <button className="btn btn-primary btn-sm"><Save size={14} /> Save</button>
        </div>

        {/* Calorie Summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section">
          <div className="card card-gradient" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 4 }}>Daily Plan</p>
            <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-sm)' }}>
              {totalCal} <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>/ {dailyTarget} cal</span>
            </div>
            <div className="progress-bar" style={{ maxWidth: 200, margin: '0 auto', height: 6 }}>
              <div className="progress-bar-fill" style={{ width: `${Math.min(100, (totalCal / dailyTarget) * 100)}%` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-xl)', marginTop: 'var(--space-base)' }}>
              {[
                { icon: Beef, label: 'Protein', value: '150g', color: '#EF4444' },
                { icon: Wheat, label: 'Carbs', value: '280g', color: '#3B82F6' },
                { icon: Droplets, label: 'Fats', value: '70g', color: '#F59E0B' },
              ].map((m, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <m.icon size={16} style={{ color: m.color, margin: '0 auto 2px' }} />
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700 }}>{m.value}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Assigned Meals */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Assigned Meals ({meals.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {meals.map((meal, i) => (
              <div key={i} className="card"
                style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--radius-md)',
                  background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--success)', flexShrink: 0
                }}>
                  <Apple size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 2 }}>{meal.name}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 600, marginBottom: 4 }}>{meal.calories} cal</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{meal.items.join(' • ')}</div>
                </div>
                <button className="btn btn-icon-sm btn-ghost" onClick={() => setMeals(meals.filter((_, j) => j !== i))}>
                  <X size={14} style={{ color: 'var(--danger)' }} />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Templates */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Meal Templates</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {mealTemplates.filter(t => !meals.find(m => m.name === t.name)).map((t, i) => (
              <div key={i} className="card card-interactive"
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md)' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)' }}>{t.name}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{t.calories} cal • {t.items.length} items</div>
                </div>
                <button className="btn btn-icon-sm btn-primary" onClick={() => setMeals([...meals, t])}>
                  <Plus size={16} />
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

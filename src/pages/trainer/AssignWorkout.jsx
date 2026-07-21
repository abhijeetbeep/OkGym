import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { exercises, workoutCategories } from '../../data/mockData';
import { ArrowLeft, Plus, X, Dumbbell, Clock, GripVertical, Save } from 'lucide-react';

export default function AssignWorkout() {
  const navigate = useNavigate();
  const [selectedExercises, setSelectedExercises] = useState([exercises[0], exercises[3]]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const available = exercises.filter(e =>
    !selectedExercises.find(s => s.id === e.id) &&
    (selectedCategory === 'all' || e.category === selectedCategory)
  );

  const addExercise = (ex) => setSelectedExercises([...selectedExercises, ex]);
  const removeExercise = (id) => setSelectedExercises(selectedExercises.filter(e => e.id !== id));

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)', flex: 1 }}>Assign Workout</h1>
          <button className="btn btn-primary btn-sm"><Save size={14} /> Save</button>
        </div>

        {/* Selected Exercises */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>
            Workout Plan ({selectedExercises.length} exercises)
          </h3>
          {selectedExercises.length === 0 ? (
            <div className="empty-state" style={{ padding: 'var(--space-xl)' }}>
              <div className="empty-state-icon"><Dumbbell size={28} /></div>
              <p className="empty-state-text">Add exercises from below</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
              {selectedExercises.map((ex, i) => (
                <motion.div key={ex.id} layout className="card"
                  style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md)' }}>
                  <GripVertical size={16} style={{ color: 'var(--text-muted)', cursor: 'grab' }} />
                  <div style={{
                    width: 32, height: 32, borderRadius: 'var(--radius-sm)',
                    background: 'rgba(139,92,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--primary-light)', fontWeight: 700, fontSize: 'var(--text-xs)',
                    fontFamily: 'var(--font-display)'
                  }}>{i + 1}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }} className="truncate">{ex.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{ex.sets}×{ex.reps} • {ex.restTime}s rest</div>
                  </div>
                  <button className="btn btn-icon-sm btn-ghost" onClick={() => removeExercise(ex.id)}>
                    <X size={16} style={{ color: 'var(--danger)' }} />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Available Exercises */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section">
          <h3 className="section-title" style={{ marginBottom: 'var(--space-base)' }}>Add Exercises</h3>
          <div className="card-scroll" style={{ gap: 'var(--space-sm)', marginBottom: 'var(--space-base)' }}>
            <button className={`chip ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}>All</button>
            {workoutCategories.slice(0, 6).map(cat => (
              <button key={cat.id} className={`chip ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}>{cat.icon} {cat.name}</button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {available.map((ex, i) => (
              <motion.div key={ex.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                className="card card-interactive"
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md)' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--radius-md)',
                  background: 'rgba(139,92,246,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--primary-light)'
                }}>
                  <Dumbbell size={16} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)' }} className="truncate">{ex.name}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{ex.sets}×{ex.reps}</div>
                </div>
                <button className="btn btn-icon-sm btn-primary" onClick={() => addExercise(ex)}>
                  <Plus size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

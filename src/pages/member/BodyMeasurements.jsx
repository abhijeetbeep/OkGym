import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { bodyMeasurements } from '../../data/mockData';
import { formatDate } from '../../utils/formatters';
import { ArrowLeft, Plus, TrendingUp, TrendingDown, Minus, Ruler, Calendar } from 'lucide-react';

const measurementFields = [
  { key: 'chest', label: 'Chest', unit: 'cm', icon: '💪' },
  { key: 'waist', label: 'Waist', unit: 'cm', icon: '📏' },
  { key: 'hips', label: 'Hips', unit: 'cm', icon: '🦴' },
  { key: 'biceps', label: 'Biceps', unit: 'cm', icon: '💪' },
  { key: 'thighs', label: 'Thighs', unit: 'cm', icon: '🦵' },
  { key: 'calves', label: 'Calves', unit: 'cm', icon: '🦶' },
  { key: 'shoulders', label: 'Shoulders', unit: 'cm', icon: '🏋️' },
  { key: 'forearms', label: 'Forearms', unit: 'cm', icon: '🤲' },
  { key: 'neck', label: 'Neck', unit: 'cm', icon: '👔' },
];

export default function BodyMeasurements() {
  const navigate = useNavigate();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const latest = bodyMeasurements[0];
  const previous = bodyMeasurements[1];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Body Measurements</h1>
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Log New</button>
        </div>

        {/* Timeline Selector */}
        <div className="card-scroll" style={{ marginBottom: 'var(--space-xl)' }}>
          {bodyMeasurements.map((m, i) => (
            <button key={i} className={`chip ${selectedIdx === i ? 'active' : ''}`}
              onClick={() => setSelectedIdx(i)} style={{ whiteSpace: 'nowrap' }}>
              <Calendar size={12} /> {formatDate(m.date)}
            </button>
          ))}
        </div>

        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {[
            { label: 'Weight', value: `${latest.weight} kg`, change: previous ? latest.weight - previous.weight : 0, unit: 'kg' },
            { label: 'Body Fat', value: `${latest.bodyFat}%`, change: previous ? latest.bodyFat - previous.bodyFat : 0, unit: '%' },
            { label: 'Muscle Mass', value: `${latest.muscleMass} kg`, change: previous ? latest.muscleMass - previous.muscleMass : 0, unit: 'kg' },
          ].map((s, i) => {
            const isGood = (s.label === 'Body Fat' && s.change < 0) || (s.label !== 'Body Fat' && s.change > 0);
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card" style={{ padding: 'var(--space-base)', textAlign: 'center' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</div>
                <div style={{ fontSize: 'var(--text-xl)', fontWeight: 900, fontFamily: 'var(--font-display)' }}>{s.value}</div>
                {s.change !== 0 && (
                  <div style={{ fontSize: 'var(--text-xs)', color: isGood ? 'var(--success)' : 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, marginTop: 4 }}>
                    {s.change > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                    {s.change > 0 ? '+' : ''}{s.change.toFixed(1)} {s.unit}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Measurement Grid */}
        <div className="section">
          <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <Ruler size={16} /> Measurements — {formatDate(bodyMeasurements[selectedIdx].date)}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-md)' }}>
            {measurementFields.map((field, i) => {
              const current = bodyMeasurements[selectedIdx][field.key];
              const prev = bodyMeasurements[selectedIdx + 1]?.[field.key];
              const diff = prev ? current - prev : 0;
              return (
                <motion.div key={field.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="card" style={{ padding: 'var(--space-base)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xs)' }}>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{field.icon} {field.label}</span>
                    {diff !== 0 && (
                      <span style={{ fontSize: 10, color: diff > 0 ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                        {diff > 0 ? '+' : ''}{diff.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
                    {current}
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 400, color: 'var(--text-muted)', marginLeft: 4 }}>{field.unit}</span>
                  </div>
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

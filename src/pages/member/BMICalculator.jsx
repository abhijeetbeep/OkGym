import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calculator, Info, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const bmiCategories = [
  { range: '< 18.5', label: 'Underweight', color: '#3B82F6', icon: TrendingDown },
  { range: '18.5 – 24.9', label: 'Normal', color: '#22C55E', icon: Minus },
  { range: '25 – 29.9', label: 'Overweight', color: '#F59E0B', icon: TrendingUp },
  { range: '≥ 30', label: 'Obese', color: '#EF4444', icon: TrendingUp },
];

function getBmiCategory(bmi) {
  if (bmi < 18.5) return bmiCategories[0];
  if (bmi < 25) return bmiCategories[1];
  if (bmi < 30) return bmiCategories[2];
  return bmiCategories[3];
}

export default function BMICalculator() {
  const navigate = useNavigate();
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(75);
  const [result, setResult] = useState(null);

  const calculate = () => {
    const h = height / 100;
    const bmi = weight / (h * h);
    setResult(bmi);
  };

  const bmi = result;
  const cat = bmi ? getBmiCategory(bmi) : null;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>BMI Calculator</h1>
        </div>

        {/* Inputs */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="card" style={{ padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>

          {/* Height */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
              <label style={{ fontWeight: 600 }}>Height</label>
              <span style={{ fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--primary-light)', fontSize: 'var(--text-lg)' }}>{height} cm</span>
            </div>
            <input type="range" min="120" max="220" value={height} onChange={e => setHeight(+e.target.value)}
              style={{
                width: '100%', appearance: 'none', height: 6, borderRadius: 99,
                background: `linear-gradient(to right, var(--primary) ${((height - 120) / 100) * 100}%, rgba(255,255,255,0.1) ${((height - 120) / 100) * 100}%)`,
                outline: 'none', cursor: 'pointer'
              }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>
              <span>120 cm</span><span>220 cm</span>
            </div>
          </div>

          {/* Weight */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
              <label style={{ fontWeight: 600 }}>Weight</label>
              <span style={{ fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--accent)', fontSize: 'var(--text-lg)' }}>{weight} kg</span>
            </div>
            <input type="range" min="30" max="200" value={weight} onChange={e => setWeight(+e.target.value)}
              style={{
                width: '100%', appearance: 'none', height: 6, borderRadius: 99,
                background: `linear-gradient(to right, var(--accent) ${((weight - 30) / 170) * 100}%, rgba(255,255,255,0.1) ${((weight - 30) / 170) * 100}%)`,
                outline: 'none', cursor: 'pointer'
              }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>
              <span>30 kg</span><span>200 kg</span>
            </div>
          </div>

          <button className="btn btn-primary btn-block btn-lg" onClick={calculate}>
            <Calculator size={18} /> Calculate BMI
          </button>
        </motion.div>

        {/* Result */}
        {bmi && cat && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="card" style={{ padding: 'var(--space-xl)', textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
            <div style={{ fontSize: 'var(--text-5xl)', fontWeight: 900, fontFamily: 'var(--font-display)', color: cat.color, marginBottom: 'var(--space-sm)' }}>
              {bmi.toFixed(1)}
            </div>
            <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: cat.color, marginBottom: 'var(--space-sm)' }}>
              {cat.label}
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {bmi < 18.5 && 'You are underweight. Consider increasing your caloric intake and incorporating strength training.'}
              {bmi >= 18.5 && bmi < 25 && 'Great! You are in a healthy weight range. Maintain your current lifestyle with regular exercise.'}
              {bmi >= 25 && bmi < 30 && 'You are slightly overweight. Focus on a balanced diet and increase your cardio activity.'}
              {bmi >= 30 && 'Your BMI indicates obesity. Please consult a healthcare professional and consider a structured fitness plan.'}
            </p>

            {/* BMI Bar */}
            <div style={{ marginTop: 'var(--space-lg)', position: 'relative' }}>
              <div style={{ display: 'flex', height: 8, borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ flex: 18.5, background: '#3B82F6' }} />
                <div style={{ flex: 6.4, background: '#22C55E' }} />
                <div style={{ flex: 5, background: '#F59E0B' }} />
                <div style={{ flex: 10, background: '#EF4444' }} />
              </div>
              <motion.div
                animate={{ left: `${Math.min(95, Math.max(5, ((Math.min(bmi, 40) - 15) / 25) * 100))}%` }}
                style={{
                  position: 'absolute', top: -6, width: 20, height: 20,
                  borderRadius: '50%', background: 'white', border: `3px solid ${cat.color}`,
                  transform: 'translateX(-50%)', boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--text-muted)', marginTop: 8 }}>
              <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
            </div>
          </motion.div>
        )}

        {/* Reference Table */}
        <div className="card" style={{ padding: 'var(--space-lg)' }}>
          <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <Info size={16} /> BMI Categories
          </h3>
          {bmiCategories.map((c, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-sm) 0',
              borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
              opacity: cat && cat.label === c.label ? 1 : 0.6
            }}>
              <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: `${c.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <c.icon size={14} style={{ color: c.color }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{c.label}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>BMI {c.range}</div>
              </div>
              {cat && cat.label === c.label && (
                <span className="badge badge-accent" style={{ fontSize: 9 }}>YOU</span>
              )}
            </div>
          ))}
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

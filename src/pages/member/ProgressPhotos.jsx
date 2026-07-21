import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Plus, Calendar, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const progressPhotos = [
  { id: 1, date: '2024-01-15', label: 'Month 1', weight: '82 kg', bodyFat: '24%', front: '🏋️', side: '🏋️', back: '🏋️' },
  { id: 2, date: '2024-02-15', label: 'Month 2', weight: '79 kg', bodyFat: '22%', front: '🏋️', side: '🏋️', back: '🏋️' },
  { id: 3, date: '2024-03-15', label: 'Month 3', weight: '76 kg', bodyFat: '20%', front: '🏋️', side: '🏋️', back: '🏋️' },
  { id: 4, date: '2024-04-15', label: 'Month 4', weight: '74 kg', bodyFat: '18%', front: '🏋️', side: '🏋️', back: '🏋️' },
  { id: 5, date: '2024-05-15', label: 'Month 5', weight: '73 kg', bodyFat: '16.5%', front: '🏋️', side: '🏋️', back: '🏋️' },
];

const views = ['Front', 'Side', 'Back'];

export default function ProgressPhotos() {
  const navigate = useNavigate();
  const [beforeIdx, setBeforeIdx] = useState(0);
  const [afterIdx, setAfterIdx] = useState(progressPhotos.length - 1);
  const [view, setView] = useState('Front');
  const [sliderPos, setSliderPos] = useState(50);

  const before = progressPhotos[beforeIdx];
  const after = progressPhotos[afterIdx];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Progress Photos</h1>
          </div>
          <button className="btn btn-primary btn-sm"><Camera size={14} /> Add Photo</button>
        </div>

        {/* View Selector */}
        <div className="tab-bar" style={{ marginBottom: 'var(--space-xl)' }}>
          {views.map(v => (
            <button key={v} className={`tab-item ${view === v ? 'active' : ''}`}
              onClick={() => setView(v)}>{v}</button>
          ))}
        </div>

        {/* Before/After Comparison */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
          <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-md)', textAlign: 'center' }}>Before & After Comparison</h3>

          {/* Comparison Slider */}
          <div style={{
            position: 'relative', height: 320, borderRadius: 'var(--radius-lg)', overflow: 'hidden',
            background: 'var(--bg)', marginBottom: 'var(--space-lg)'
          }}>
            {/* Before */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(239,68,68,0.05))',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
            }}>
              <div style={{ fontSize: '80px', marginBottom: 'var(--space-md)' }}>{before.front}</div>
              <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{before.weight}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>Body Fat: {before.bodyFat}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>{before.label}</div>
            </div>

            {/* After */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(34,197,94,0.1), rgba(34,197,94,0.05))',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              clipPath: `inset(0 0 0 ${sliderPos}%)`
            }}>
              <div style={{ fontSize: '80px', marginBottom: 'var(--space-md)' }}>{after.front}</div>
              <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{after.weight}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>Body Fat: {after.bodyFat}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>{after.label}</div>
            </div>

            {/* Slider Line */}
            <div style={{
              position: 'absolute', top: 0, bottom: 0, left: `${sliderPos}%`,
              width: 3, background: 'white', transform: 'translateX(-50%)', zIndex: 5,
              boxShadow: '0 0 12px rgba(0,0,0,0.5)'
            }}>
              <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: 36, height: 36, borderRadius: '50%', background: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 12px rgba(0,0,0,0.3)'
              }}>
                <div style={{ display: 'flex', color: '#141414' }}><ChevronLeft size={14} /><ChevronRight size={14} /></div>
              </div>
            </div>

            {/* Labels */}
            <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(239,68,68,0.8)', padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 700, zIndex: 6 }}>BEFORE</div>
            <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(34,197,94,0.8)', padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 700, zIndex: 6 }}>AFTER</div>

            {/* Slider Input */}
            <input type="range" min="5" max="95" value={sliderPos} onChange={e => setSliderPos(+e.target.value)}
              style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10, opacity: 0, height: '100%', cursor: 'ew-resize' }} />
          </div>

          {/* Selectors */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
            <div>
              <label style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 4, display: 'block' }}>Before</label>
              <select className="input" value={beforeIdx} onChange={e => setBeforeIdx(+e.target.value)}
                style={{ fontSize: 'var(--text-sm)' }}>
                {progressPhotos.map((p, i) => (
                  <option key={i} value={i}>{p.label} — {p.date}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 4, display: 'block' }}>After</label>
              <select className="input" value={afterIdx} onChange={e => setAfterIdx(+e.target.value)}
                style={{ fontSize: 'var(--text-sm)' }}>
                {progressPhotos.map((p, i) => (
                  <option key={i} value={i}>{p.label} — {p.date}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Journey Summary */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{
            background: 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(139,92,246,0.08))',
            borderRadius: 'var(--radius-xl)', padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)',
            border: '1px solid rgba(34,197,94,0.1)', textAlign: 'center'
          }}>
          <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-md)' }}>🎯 Your Journey</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-2xl)' }}>
            <div>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, fontFamily: 'var(--font-display)', color: 'var(--success)' }}>-9 kg</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Weight Lost</div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, fontFamily: 'var(--font-display)', color: 'var(--primary-light)' }}>-7.5%</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Body Fat</div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, fontFamily: 'var(--font-display)', color: 'var(--accent)' }}>5</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Months</div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="section">
          <h3 className="section-title">Photo Timeline</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {progressPhotos.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="card card-interactive" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(217,255,63,0.05))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px'
                }}>{p.front}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{p.label}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{p.date}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)' }}>{p.weight}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{p.bodyFat} BF</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

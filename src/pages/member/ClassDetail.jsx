import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gymClasses, classCategories } from '../../data/mockData';
import { ArrowLeft, Star, Clock, Users, Flame, MapPin, Calendar, Dumbbell, Check, Share2 } from 'lucide-react';

export default function ClassDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cls = gymClasses.find(c => c.id === id) || gymClasses[0];
  const cat = classCategories.find(c => c.id === cls.category);
  const spotsLeft = cls.capacity - cls.enrolled;
  const fillPct = (cls.enrolled / cls.capacity) * 100;

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ flex: 1, fontSize: 'var(--text-lg)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Class Details</h1>
          <button className="btn btn-icon btn-secondary"><Share2 size={18} /></button>
        </div>

        {/* Hero Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="card" style={{
            padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)',
            background: `linear-gradient(135deg, ${cat?.color || '#8B5CF6'}15, var(--bg-card))`,
            borderColor: `${cat?.color || '#8B5CF6'}30`
          }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
            <div style={{
              width: 56, height: 56, borderRadius: 'var(--radius-xl)',
              background: `${cat?.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '28px'
            }}>{cat?.icon}</div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 4 }}>
                {cls.name}
              </h2>
              <span className={`badge ${cls.difficulty === 'Advanced' ? 'badge-danger' : cls.difficulty === 'Intermediate' ? 'badge-warning' : 'badge-success'}`}>
                {cls.difficulty}
              </span>
            </div>
          </div>

          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 'var(--space-lg)' }}>
            {cls.description}
          </p>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-md)' }}>
            {[
              { icon: Clock, label: 'Duration', value: `${cls.duration} min`, color: '#3B82F6' },
              { icon: Flame, label: 'Calories', value: `${cls.calories}`, color: '#EF4444' },
              { icon: Star, label: 'Rating', value: `${cls.rating}`, color: '#F59E0B' },
              { icon: Users, label: 'Capacity', value: `${cls.capacity}`, color: '#22C55E' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', padding: 'var(--space-sm)', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
                <s.icon size={16} style={{ color: s.color, margin: '0 auto 4px' }} />
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)' }}>{s.value}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Instructor */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="section">
          <h3 className="section-title">Instructor</h3>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
            <div className="avatar avatar-lg">
              <div className="avatar-fallback">{cls.instructor.split(' ').map(n => n[0]).join('')}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{cls.instructor}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                <Star size={11} fill="#F59E0B" color="#F59E0B" /> {cls.rating} · {cls.reviews} reviews
              </div>
            </div>
          </div>
        </motion.div>

        {/* Schedule */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="section">
          <h3 className="section-title">Schedule</h3>
          <div className="card" style={{ padding: 'var(--space-base)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
              <Calendar size={16} style={{ color: 'var(--primary-light)' }} />
              <span style={{ fontSize: 'var(--text-sm)' }}>{cls.days.join(', ')} at <strong>{cls.time}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
              <MapPin size={16} style={{ color: 'var(--primary-light)' }} />
              <span style={{ fontSize: 'var(--text-sm)' }}>{cls.branch} Branch</span>
            </div>
          </div>
        </motion.div>

        {/* Equipment */}
        {cls.equipment.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="section">
            <h3 className="section-title">Equipment Needed</h3>
            <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
              {cls.equipment.map((eq, i) => (
                <span key={i} className="chip"><Dumbbell size={12} /> {eq}</span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Availability Bar */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="section">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Availability</span>
            <span style={{
              fontSize: 'var(--text-sm)', fontWeight: 600,
              color: spotsLeft <= 3 ? 'var(--danger)' : 'var(--success)'
            }}>{spotsLeft} / {cls.capacity} spots</span>
          </div>
          <div className="progress-bar" style={{ height: 8 }}>
            <div className="progress-bar-fill" style={{
              width: `${fillPct}%`,
              background: fillPct > 90 ? 'var(--danger)' : fillPct > 70 ? 'var(--warning)' : 'var(--success)'
            }} />
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          style={{ marginTop: 'var(--space-xl)' }}>
          <button className="btn btn-primary btn-lg btn-block" disabled={spotsLeft === 0}>
            {spotsLeft === 0 ? 'Join Waitlist' : cls.price > 0 ? `Book Now — ₹${cls.price}` : 'Book Now — Free'}
          </button>
          {cls.price === 0 && (
            <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-sm)' }}>
              Included in your membership plan
            </p>
          )}
        </motion.div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

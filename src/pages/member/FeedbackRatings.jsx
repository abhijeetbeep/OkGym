import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Send, MessageSquare, Check, ThumbsUp, Dumbbell, Droplets, Users, Sparkles } from 'lucide-react';

const categories = [
  { id: 'facilities', label: 'Facilities', icon: Dumbbell },
  { id: 'cleanliness', label: 'Cleanliness', icon: Droplets },
  { id: 'trainers', label: 'Trainers', icon: Users },
  { id: 'equipment', label: 'Equipment', icon: Dumbbell },
  { id: 'overall', label: 'Overall', icon: Sparkles },
];

const reviews = [
  { id: 1, user: 'Sneha R.', rating: 5, comment: 'Best gym I have been to! Equipment is top-notch and trainers are very knowledgeable.', date: '2 days ago', helpful: 12 },
  { id: 2, user: 'Amit K.', rating: 4, comment: 'Great atmosphere and equipment variety. Would love to see more group classes on weekends.', date: '1 week ago', helpful: 8 },
  { id: 3, user: 'Priya P.', rating: 5, comment: 'Clean, well-maintained, and the staff is very friendly. My go-to gym!', date: '2 weeks ago', helpful: 15 },
];

export default function FeedbackRatings() {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState({});
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [tab, setTab] = useState('give');

  const setRating = (cat, val) => setRatings(prev => ({ ...prev, [cat]: val }));
  const avgRating = Object.values(ratings).length ? (Object.values(ratings).reduce((s, v) => s + v, 0) / Object.values(ratings).length).toFixed(1) : '0.0';

  if (submitted) {
    return (
      <div className="page">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}
            style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-xl)' }}>
            <Check size={40} style={{ color: 'var(--success)' }} />
          </motion.div>
          <h2 style={{ fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-md)' }}>Thank You! 🙏</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 360, marginBottom: 'var(--space-xl)' }}>
            Your feedback helps us improve. We value every review.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/member')}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Feedback & Ratings</h1>
        </div>

        <div className="tab-bar" style={{ marginBottom: 'var(--space-xl)' }}>
          <button className={`tab-item ${tab === 'give' ? 'active' : ''}`} onClick={() => setTab('give')}>Give Feedback</button>
          <button className={`tab-item ${tab === 'reviews' ? 'active' : ''}`} onClick={() => setTab('reviews')}>Reviews ({reviews.length})</button>
        </div>

        {tab === 'give' ? (
          <>
            {/* Avg Rating Display */}
            {Object.values(ratings).length > 0 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                <div style={{ fontSize: 'var(--text-5xl)', fontWeight: 900, fontFamily: 'var(--font-display)', color: '#F59E0B' }}>{avgRating}</div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 4 }}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={18} fill={s <= Math.round(avgRating) ? '#F59E0B' : 'none'} color="#F59E0B" />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Category Ratings */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
              {categories.map((cat, ci) => {
                const Icon = cat.icon;
                return (
                  <motion.div key={cat.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: ci * 0.05 }}
                    className="card" style={{ padding: 'var(--space-base) var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                    <Icon size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                    <span style={{ flex: 1, fontWeight: 600, fontSize: 'var(--text-sm)' }}>{cat.label}</span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {[1, 2, 3, 4, 5].map(s => (
                        <motion.button key={s} whileTap={{ scale: 1.3 }}
                          onClick={() => setRating(cat.id, s)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
                          <Star size={22} fill={(ratings[cat.id] || 0) >= s ? '#F59E0B' : 'none'}
                            color={(ratings[cat.id] || 0) >= s ? '#F59E0B' : 'rgba(255,255,255,0.2)'} />
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Comment */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
              <label style={{ fontWeight: 600, marginBottom: 'var(--space-sm)', display: 'block' }}>
                <MessageSquare size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /> Additional Comments
              </label>
              <textarea className="input" placeholder="Tell us more about your experience..." rows={4}
                value={comment} onChange={e => setComment(e.target.value)}
                style={{ resize: 'none', fontSize: 'var(--text-sm)' }} />
            </motion.div>

            <button className="btn btn-primary btn-block btn-lg"
              disabled={Object.values(ratings).length < 3}
              onClick={() => setSubmitted(true)}>
              <Send size={16} /> Submit Feedback
            </button>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {reviews.map((review, i) => (
              <motion.div key={review.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="card" style={{ padding: 'var(--space-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                    <div className="avatar avatar-sm"><div className="avatar-fallback" style={{ fontSize: 10 }}>{review.user.split(' ').map(n => n[0]).join('')}</div></div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{review.user}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{review.date}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 2 }}>
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} size={12} fill={s <= review.rating ? '#F59E0B' : 'none'} color="#F59E0B" />
                    ))}
                  </div>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-sm)' }}>
                  {review.comment}
                </p>
                <button style={{
                  display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none',
                  color: 'var(--text-muted)', cursor: 'pointer', fontSize: 'var(--text-xs)', padding: 0
                }}>
                  <ThumbsUp size={12} /> Helpful ({review.helpful})
                </button>
              </motion.div>
            ))}
          </div>
        )}

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, MessageSquare, Heart, Share2, MoreVertical, Send, Camera, Trophy, Flame } from 'lucide-react';

const posts = [
  { id: 1, user: 'Rahul Sharma', avatar: 'RS', time: '2h ago', content: 'Just hit a new PR on deadlift — 180kg! 🎉 Consistency is key, keep pushing!', likes: 47, comments: 12, liked: false, image: '🏋️‍♂️', badge: 'Gold Member' },
  { id: 2, user: 'Priya Patel', avatar: 'PP', time: '4h ago', content: 'Completed my first ever 10K run today! Thank you OkGym running club for the motivation 🏃‍♀️', likes: 83, comments: 24, liked: true, image: '🏃‍♀️', badge: 'Fitness Pro' },
  { id: 3, user: 'Amit Kumar', avatar: 'AK', time: '6h ago', content: 'Before vs After — 6 months of dedication. Down 15kg and feeling amazing! Never give up on yourself 💪', likes: 156, comments: 45, liked: false, image: '💪', badge: 'Transformation' },
  { id: 4, user: 'Sneha Reddy', avatar: 'SR', time: '8h ago', content: 'Who else is joining the 30-day yoga challenge starting Monday? Drop a 🧘 if you are in!', likes: 34, comments: 18, liked: false, image: null, badge: null },
  { id: 5, user: 'Vikram Singh', avatar: 'VS', time: '1d ago', content: 'Pro tip: Focus on compound movements for maximum muscle growth. Squats, deadlifts, bench press, and overhead press are your best friends!', likes: 92, comments: 31, liked: true, image: null, badge: 'Trainer' },
];

export default function Community() {
  const navigate = useNavigate();
  const [feed, setFeed] = useState(posts);
  const [newPost, setNewPost] = useState('');

  const toggleLike = (id) => {
    setFeed(prev => prev.map(p =>
      p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
    ));
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Community</h1>
        </div>

        {/* Post Composer */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="card" style={{ padding: 'var(--space-base)', marginBottom: 'var(--space-xl)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'flex-start' }}>
            <div className="avatar avatar-sm"><div className="avatar-fallback">AM</div></div>
            <div style={{ flex: 1 }}>
              <textarea className="input" placeholder="Share your fitness journey..." rows={2} value={newPost}
                onChange={e => setNewPost(e.target.value)}
                style={{ resize: 'none', marginBottom: 'var(--space-sm)', fontSize: 'var(--text-sm)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                  <button className="btn btn-icon-sm btn-ghost"><Camera size={16} /></button>
                  <button className="btn btn-icon-sm btn-ghost"><Trophy size={16} /></button>
                </div>
                <button className="btn btn-primary btn-sm" disabled={!newPost.trim()}>
                  <Send size={14} /> Post
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          {feed.map((post, i) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card" style={{ padding: 'var(--space-lg)' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <div className="avatar avatar-sm"><div className="avatar-fallback">{post.avatar}</div></div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                      <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{post.user}</span>
                      {post.badge && (
                        <span className="badge" style={{
                          fontSize: 8, padding: '1px 6px',
                          background: post.badge === 'Trainer' ? 'rgba(139,92,246,0.15)' : 'rgba(217,255,63,0.1)',
                          color: post.badge === 'Trainer' ? 'var(--primary-light)' : 'var(--accent)'
                        }}>{post.badge}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{post.time}</div>
                  </div>
                </div>
                <button className="btn btn-icon-sm btn-ghost"><MoreVertical size={16} /></button>
              </div>

              {/* Content */}
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7, marginBottom: 'var(--space-md)', color: 'var(--text-secondary)' }}>
                {post.content}
              </p>

              {/* Image placeholder */}
              {post.image && (
                <div style={{
                  height: 180, borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-md)',
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(217,255,63,0.05))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px'
                }}>{post.image}</div>
              )}

              {/* Actions */}
              <div style={{ display: 'flex', gap: 'var(--space-xl)', paddingTop: 'var(--space-sm)', borderTop: '1px solid var(--border)' }}>
                <button onClick={() => toggleLike(post.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-xs)',
                    background: 'none', border: 'none', cursor: 'pointer', padding: 4,
                    color: post.liked ? '#EF4444' : 'var(--text-muted)', fontSize: 'var(--text-sm)', fontWeight: post.liked ? 600 : 400
                  }}>
                  <Heart size={16} fill={post.liked ? '#EF4444' : 'none'} /> {post.likes}
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4, fontSize: 'var(--text-sm)' }}>
                  <MessageSquare size={16} /> {post.comments}
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4, fontSize: 'var(--text-sm)' }}>
                  <Share2 size={16} /> Share
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

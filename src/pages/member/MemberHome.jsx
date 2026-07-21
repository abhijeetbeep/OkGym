import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { getGreeting, getInitials, getDaysRemaining, formatCurrency } from '../../utils/formatters';
import { mockUser, todayWorkout, membershipPlans } from '../../data/mockData';
import {
  Bell, QrCode, Flame, Target, TrendingUp, Calendar,
  ChevronRight, Dumbbell, Clock, Zap, ArrowRight, Crown
} from 'lucide-react';

export default function MemberHome() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const u = user || mockUser;
  const daysLeft = getDaysRemaining(u.membershipExpiry || '2026-11-15');

  const quickActions = [
    { icon: QrCode, label: 'Check-in', path: '/member/qr-checkin', color: '#8B5CF6' },
    { icon: Dumbbell, label: 'Workouts', path: '/member/workouts', color: '#3B82F6' },
    { icon: Calendar, label: 'Attendance', path: '/member/attendance', color: '#22C55E' },
    { icon: Crown, label: 'My Plan', path: '/member/plan', color: '#F59E0B' },
  ];

  return (
    <div className="page" style={{ paddingBottom: 'calc(var(--bottom-nav-height) + 24px)' }}>
      {/* Header Gradient */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 280,
        background: 'linear-gradient(180deg, rgba(139,92,246,0.12) 0%, transparent 100%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: 'var(--space-lg)', paddingBottom: 'var(--space-base)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <div className="avatar-ring">
              <div className="avatar avatar-lg">
                <div className="avatar-fallback" style={{ fontSize: 'var(--text-base)' }}>
                  {getInitials(u.name)}
                </div>
              </div>
            </div>
            <div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{getGreeting()} 👋</p>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                {u.name?.split(' ')[0]}
              </h2>
            </div>
          </div>
          <button
            className="btn btn-icon btn-secondary notification-badge"
            onClick={() => navigate('/member/notifications')}
            id="btn-notifications"
          >
            <Bell size={20} />
            <span className="notification-count">3</span>
          </button>
        </motion.div>

        {/* Membership Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="section"
        >
          <div style={{
            background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
            borderRadius: 'var(--radius-2xl)', padding: 'var(--space-xl)',
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(139,92,246,0.35)'
          }}>
            <div style={{
              position: 'absolute', top: '-30%', right: '-10%', width: 200, height: 200,
              borderRadius: '50%', background: 'rgba(255,255,255,0.08)'
            }} />
            <div style={{
              position: 'absolute', bottom: '-20%', left: '-5%', width: 150, height: 150,
              borderRadius: '50%', background: 'rgba(255,255,255,0.05)'
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-lg)' }}>
                <div>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', marginBottom: 'var(--space-sm)', display: 'inline-flex' }}>
                    <Crown size={12} /> {u.membershipPlan || 'Elite Pro'}
                  </span>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.7)', marginTop: 'var(--space-sm)' }}>
                    {daysLeft > 0 ? `${daysLeft} days remaining` : 'Expired'}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.6)' }}>Member ID</p>
                  <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, fontFamily: 'var(--font-display)' }}>OKG-{u.id?.slice(-3) || '001'}</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-xl)' }}>
                {[
                  { value: u.streak || 14, label: 'Day Streak', icon: Flame },
                  { value: u.totalWorkouts || 187, label: 'Workouts', icon: Target },
                  { value: `${(u.caloriesBurned || 42500) / 1000}K`, label: 'Cal Burned', icon: Zap },
                ].map((stat, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                      <stat.icon size={14} color="rgba(255,255,255,0.7)" />
                      <span style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                        {stat.value}
                      </span>
                    </div>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.6)' }}>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="section"
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-md)' }}>
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(action.path)}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-sm)',
                    padding: 'var(--space-base) var(--space-sm)', borderRadius: 'var(--radius-xl)',
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    cursor: 'pointer', transition: 'all 0.2s'
                  }}
                  id={`quick-${action.label.toLowerCase()}`}
                >
                  <div style={{
                    width: 42, height: 42, borderRadius: 'var(--radius-md)',
                    background: `${action.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: action.color
                  }}>
                    <Icon size={20} />
                  </div>
                  <span style={{ fontSize: 'var(--text-xs)', fontWeight: 500, color: 'var(--text-secondary)' }}>
                    {action.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Today's Workout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="section"
        >
          <div className="section-header">
            <h3 className="section-title">Today's Workout</h3>
            <button className="section-link" onClick={() => navigate('/member/workouts')}>
              View All <ChevronRight size={14} style={{ display: 'inline' }} />
            </button>
          </div>

          <div className="card card-gradient card-interactive" onClick={() => navigate('/member/workouts')}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-base)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 600, marginBottom: 4 }}>
                  {todayWorkout.name}
                </h4>
                <div style={{ display: 'flex', gap: 'var(--space-base)' }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={14} /> {todayWorkout.duration}
                  </span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Flame size={14} /> {todayWorkout.calories} cal
                  </span>
                </div>
              </div>
              <span className="badge badge-accent">{todayWorkout.completedExercises}/{todayWorkout.totalExercises}</span>
            </div>

            <div className="progress-bar">
              <div className="progress-bar-fill" style={{ width: `${(todayWorkout.completedExercises / todayWorkout.totalExercises) * 100}%` }} />
            </div>

            <button className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
              Continue Workout <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="section"
        >
          <div className="section-header">
            <h3 className="section-title">This Week</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
            {[
              { label: 'Workouts', value: '5', change: '+2', positive: true, icon: Dumbbell },
              { label: 'Calories', value: '2.1K', change: '+15%', positive: true, icon: Flame },
              { label: 'Hours', value: '6.5', change: '+1.2', positive: true, icon: Clock },
            ].map((stat, i) => (
              <div key={i} className="stat-card" style={{ padding: 'var(--space-base)' }}>
                <div style={{ color: 'var(--primary-light)' }}>
                  <stat.icon size={18} />
                </div>
                <div className="stat-card-value" style={{ fontSize: 'var(--text-xl)' }}>{stat.value}</div>
                <div className="stat-card-label">{stat.label}</div>
                <span className={`stat-card-change ${stat.positive ? 'positive' : 'negative'}`}>
                  <TrendingUp size={10} /> {stat.change}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Book a Trainer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="section"
        >
          <div className="card card-accent card-interactive" onClick={() => navigate('/member/book-trainer')}
            style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-base)' }}>
            <div style={{
              width: 48, height: 48, borderRadius: 'var(--radius-lg)',
              background: 'rgba(217,255,63,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--accent)'
            }}>
              <Target size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 600, marginBottom: 2 }}>Book a Personal Trainer</h4>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Get personalized guidance</p>
            </div>
            <ChevronRight size={20} style={{ color: 'var(--text-muted)' }} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

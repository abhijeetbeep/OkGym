import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Dumbbell, Users, LayoutDashboard, ArrowRight, Crown, Star, Shield } from 'lucide-react';

const roles = [
  {
    id: 'member',
    title: 'Gym Member',
    description: 'Track workouts, diet, progress & payments',
    icon: Dumbbell,
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
    path: '/member',
    badge: Star,
  },
  {
    id: 'trainer',
    title: 'Gym Trainer',
    description: 'Manage clients, assign workouts & track earnings',
    icon: Users,
    color: '#D9FF3F',
    gradient: 'linear-gradient(135deg, #D9FF3F, #B8E62E)',
    path: '/trainer',
    badge: Crown,
  },
  {
    id: 'admin',
    title: 'Gym Owner',
    description: 'Full dashboard, analytics, member & revenue management',
    icon: LayoutDashboard,
    color: '#3B82F6',
    gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)',
    path: '/admin',
    badge: Shield,
  },
];

export default function RoleSelect() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRoleSelect = (role) => {
    login(role.id);
    navigate(role.path);
  };

  return (
    <div className="page" style={{
      minHeight: '100vh', padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', position: 'relative', overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', top: '10%', right: '-15%', width: '350px', height: '350px',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none'
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}
      >
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>
          Choose Your Role
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)' }}>
          How would you like to use OkGym?
        </p>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-base)', maxWidth: 400, margin: '0 auto', width: '100%' }}>
        {roles.map((role, i) => {
          const Icon = role.icon;
          const Badge = role.badge;
          return (
            <motion.button
              key={role.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1, type: 'spring', stiffness: 300, damping: 25 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="card card-interactive"
              onClick={() => handleRoleSelect(role)}
              id={`role-${role.id}`}
              style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-base)',
                padding: 'var(--space-lg)', cursor: 'pointer', textAlign: 'left'
              }}
            >
              <div style={{
                width: 56, height: 56, borderRadius: 'var(--radius-xl)',
                background: role.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 4px 20px ${role.color}33`, flexShrink: 0
              }}>
                <Icon size={26} color={role.id === 'trainer' ? '#141414' : 'white'} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 2 }}>
                  <span style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>{role.title}</span>
                </div>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {role.description}
                </span>
              </div>
              <ArrowRight size={20} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

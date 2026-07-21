import { useState } from 'react';
import { motion } from 'framer-motion';
import { membershipPlans } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';
import { Plus, Edit2, Trash2, Check, Crown, Star, Users } from 'lucide-react';

export default function PlanManagement() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Membership Plans</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>Manage pricing & features</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Create Plan</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-xl)' }}>
        {membershipPlans.map((plan, i) => (
          <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card" style={{
              padding: 'var(--space-2xl)', position: 'relative',
              border: plan.popular ? '2px solid var(--primary)' : '1px solid var(--border)',
              background: plan.popular ? 'linear-gradient(145deg, rgba(139,92,246,0.1), var(--bg-card))' : 'var(--bg-card)'
            }}>
            {plan.popular && (
              <span className="badge badge-primary" style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}>
                <Star size={10} /> Most Popular
              </span>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-lg)' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                background: `${plan.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: plan.color
              }}><Crown size={24} /></div>
              <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
                <button className="btn btn-icon-sm btn-ghost"><Edit2 size={14} /></button>
                <button className="btn btn-icon-sm btn-ghost"><Trash2 size={14} style={{ color: 'var(--danger)' }} /></button>
              </div>
            </div>

            <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 4 }}>{plan.name}</h3>
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <span style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-display)', color: plan.color }}>
                {formatCurrency(plan.price)}
              </span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}> / {plan.duration}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xl)', padding: 'var(--space-sm) var(--space-md)', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
              <Users size={14} style={{ color: 'var(--text-muted)' }} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{120 + i * 80} active subscribers</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
              {plan.features.map((f, j) => (
                <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                  <Check size={14} color="var(--success)" />
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

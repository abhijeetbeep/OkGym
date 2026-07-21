import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, AlertTriangle, Edit2, Shield, Pill, Stethoscope, Activity, Save, Droplets } from 'lucide-react';

const medInfo = {
  bloodGroup: 'O+',
  height: '175 cm',
  weight: '73.5 kg',
  allergies: ['Peanuts', 'Penicillin'],
  conditions: ['Mild Asthma'],
  medications: ['Inhaler (as needed)'],
  injuries: ['Right knee ligament tear (2022, fully recovered)'],
  doctorName: 'Dr. Anil Kapoor',
  doctorPhone: '+91 98765 11111',
  insuranceProvider: 'Star Health',
  policyNumber: 'SH-2024-7789',
};

export default function MedicalInfo() {
  const navigate = useNavigate();

  const Section = ({ title, icon: Icon, children, color = 'var(--primary)' }) => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-md)' }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontWeight: 700, marginBottom: 'var(--space-md)', color }}>
        <Icon size={18} /> {title}
      </h3>
      {children}
    </motion.div>
  );

  const InfoRow = ({ label, value }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-sm) 0', borderBottom: '1px solid var(--border)', fontSize: 'var(--text-sm)' }}>
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ fontWeight: 600 }}>{value}</span>
    </div>
  );

  const TagList = ({ items, color }) => (
    <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
      {items.map((item, i) => (
        <span key={i} className="badge" style={{ background: `${color}15`, color, fontSize: 'var(--text-xs)' }}>{item}</span>
      ))}
      {items.length === 0 && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>None reported</span>}
    </div>
  );

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Medical Information</h1>
          </div>
          <button className="btn btn-outline btn-sm"><Edit2 size={14} /> Edit</button>
        </div>

        {/* Warning */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', gap: 'var(--space-md)', padding: 'var(--space-base) var(--space-lg)',
            background: 'rgba(239,68,68,0.08)', borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(239,68,68,0.15)', marginBottom: 'var(--space-xl)'
          }}>
          <AlertTriangle size={20} style={{ color: '#EF4444', flexShrink: 0 }} />
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
            This information is confidential and will only be used during emergencies. Please keep it accurate and up to date.
          </p>
        </motion.div>

        {/* Basic Info */}
        <Section title="Basic Health" icon={Activity} color="#22C55E">
          <InfoRow label="Blood Group" value={medInfo.bloodGroup} />
          <InfoRow label="Height" value={medInfo.height} />
          <InfoRow label="Weight" value={medInfo.weight} />
        </Section>

        {/* Allergies */}
        <Section title="Allergies" icon={AlertTriangle} color="#EF4444">
          <TagList items={medInfo.allergies} color="#EF4444" />
        </Section>

        {/* Medical Conditions */}
        <Section title="Medical Conditions" icon={Stethoscope} color="#F59E0B">
          <TagList items={medInfo.conditions} color="#F59E0B" />
        </Section>

        {/* Medications */}
        <Section title="Current Medications" icon={Pill} color="#3B82F6">
          <TagList items={medInfo.medications} color="#3B82F6" />
        </Section>

        {/* Injuries */}
        <Section title="Past Injuries" icon={Shield} color="#8B5CF6">
          {medInfo.injuries.map((injury, i) => (
            <p key={i} style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{injury}</p>
          ))}
        </Section>

        {/* Doctor */}
        <Section title="Primary Doctor" icon={Stethoscope} color="#14B8A6">
          <InfoRow label="Name" value={medInfo.doctorName} />
          <InfoRow label="Phone" value={medInfo.doctorPhone} />
        </Section>

        {/* Insurance */}
        <Section title="Insurance" icon={Shield} color="#EC4899">
          <InfoRow label="Provider" value={medInfo.insuranceProvider} />
          <InfoRow label="Policy #" value={medInfo.policyNumber} />
        </Section>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, User, Heart, Plus, Edit2, Trash2, Shield, AlertTriangle, Check } from 'lucide-react';

const initialContacts = [
  { id: 1, name: 'Sunita Mehta', relation: 'Mother', phone: '+91 98765 43210', primary: true },
  { id: 2, name: 'Rohan Mehta', relation: 'Brother', phone: '+91 87654 32109', primary: false },
];

export default function EmergencyContact() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState(initialContacts);
  const [editing, setEditing] = useState(null);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
            <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Emergency Contacts</h1>
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Add</button>
        </div>

        {/* Warning */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', gap: 'var(--space-md)', padding: 'var(--space-base) var(--space-lg)',
            background: 'rgba(245,158,11,0.08)', borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(245,158,11,0.15)', marginBottom: 'var(--space-xl)'
          }}>
          <Shield size={20} style={{ color: '#F59E0B', flexShrink: 0 }} />
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
            Emergency contacts will be notified in case of any medical emergency at the gym. Please keep this information up to date.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {contacts.map((contact, i) => (
            <motion.div key={contact.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card" style={{ padding: 'var(--space-lg)', borderLeft: contact.primary ? '3px solid var(--success)' : '3px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: contact.primary ? 'rgba(34,197,94,0.1)' : 'rgba(139,92,246,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <User size={22} style={{ color: contact.primary ? 'var(--success)' : 'var(--primary)' }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: 2 }}>{contact.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{contact.relation}</span>
                      {contact.primary && <span className="badge badge-success" style={{ fontSize: 9 }}>Primary</span>}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
                  <button className="btn btn-icon-sm btn-ghost"><Edit2 size={14} /></button>
                  <button className="btn btn-icon-sm btn-ghost" style={{ color: 'var(--danger)' }}><Trash2 size={14} /></button>
                </div>
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
                padding: 'var(--space-sm) var(--space-base)',
                background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)'
              }}>
                <Phone size={14} style={{ color: 'var(--text-muted)' }} />
                <span style={{ fontSize: 'var(--text-sm)', fontFamily: 'monospace' }}>{contact.phone}</span>
              </div>
              <div style={{ marginTop: 'var(--space-md)', display: 'flex', gap: 'var(--space-sm)' }}>
                <a href={`tel:${contact.phone}`} className="btn btn-outline btn-sm" style={{ flex: 1 }}><Phone size={14} /> Call</a>
                {!contact.primary && <button className="btn btn-sm btn-ghost" style={{ flex: 1 }}>Set as Primary</button>}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

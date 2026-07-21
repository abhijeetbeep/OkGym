import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, MapPin, Check, ChevronRight } from 'lucide-react';

const services = [
  { id: 1, name: 'Body Composition Analysis', duration: '30 min', price: '₹500', icon: '📊' },
  { id: 2, name: 'Physiotherapy Session', duration: '45 min', price: '₹800', icon: '🏥' },
  { id: 3, name: 'Nutrition Consultation', duration: '30 min', price: '₹600', icon: '🥗' },
  { id: 4, name: 'Personal Training Trial', duration: '60 min', price: 'FREE', icon: '🏋️' },
  { id: 5, name: 'Sports Massage', duration: '60 min', price: '₹1,200', icon: '💆' },
  { id: 6, name: 'Fitness Assessment', duration: '45 min', price: '₹400', icon: '📋' },
];

const timeSlots = ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'];

const upcomingAppts = [
  { id: 1, service: 'Nutrition Consultation', date: '2024-06-20', time: '10:00 AM', with: 'Dr. Priya Sharma', status: 'Confirmed' },
  { id: 2, service: 'Body Composition Analysis', date: '2024-06-25', time: '4:00 PM', with: 'Fitness Lab', status: 'Pending' },
];

export default function AppointmentBooking() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [step, setStep] = useState(1);

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return { label: d.toLocaleDateString('en-IN', { weekday: 'short' }), date: d.toISOString().split('T')[0], day: d.getDate() };
  });

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Book Appointment</h1>
        </div>

        {/* Upcoming */}
        {upcomingAppts.length > 0 && (
          <div className="section" style={{ marginBottom: 'var(--space-xl)' }}>
            <h3 className="section-title">Upcoming Appointments</h3>
            {upcomingAppts.map((appt, i) => (
              <motion.div key={appt.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card" style={{ padding: 'var(--space-base)', display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-sm)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'rgba(139,92,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Calendar size={18} style={{ color: 'var(--primary)' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{appt.service}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    {new Date(appt.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} at {appt.time} • {appt.with}
                  </div>
                </div>
                <span className={`badge ${appt.status === 'Confirmed' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: 9 }}>{appt.status}</span>
              </motion.div>
            ))}
          </div>
        )}

        {/* Step 1: Service */}
        <div className="section">
          <h3 className="section-title">Select Service</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
            {services.map((svc, i) => (
              <motion.div key={svc.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.04 }}
                className={`card card-interactive`}
                onClick={() => setSelectedService(svc.id)}
                style={{
                  padding: 'var(--space-base)', textAlign: 'center', cursor: 'pointer',
                  border: selectedService === svc.id ? '2px solid var(--primary)' : '1px solid var(--border)',
                  background: selectedService === svc.id ? 'rgba(139,92,246,0.05)' : 'var(--bg-card)'
                }}>
                <div style={{ fontSize: '32px', marginBottom: 'var(--space-xs)' }}>{svc.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 4 }}>{svc.name}</div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-md)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  <span><Clock size={10} /> {svc.duration}</span>
                  <span style={{ color: svc.price === 'FREE' ? 'var(--success)' : 'var(--accent)', fontWeight: 600 }}>{svc.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Step 2: Date */}
        {selectedService && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="section">
            <h3 className="section-title">Select Date</h3>
            <div style={{ display: 'flex', gap: 'var(--space-sm)', overflowX: 'auto', marginBottom: 'var(--space-xl)', paddingBottom: 4 }}>
              {dates.map(d => (
                <button key={d.date} className={`card card-interactive`}
                  onClick={() => setSelectedDate(d.date)}
                  style={{
                    padding: 'var(--space-sm) var(--space-base)', textAlign: 'center', minWidth: 60, flexShrink: 0,
                    border: selectedDate === d.date ? '2px solid var(--primary)' : '1px solid var(--border)',
                    background: selectedDate === d.date ? 'rgba(139,92,246,0.05)' : 'var(--bg-card)',
                    cursor: 'pointer'
                  }}>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 4 }}>{d.label}</div>
                  <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{d.day}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Time */}
        {selectedDate && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="section">
            <h3 className="section-title">Select Time</h3>
            <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap', marginBottom: 'var(--space-xl)' }}>
              {timeSlots.map(t => (
                <button key={t} className={`chip ${selectedTime === t ? 'active' : ''}`}
                  onClick={() => setSelectedTime(t)}>{t}</button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Book Button */}
        {selectedTime && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <button className="btn btn-primary btn-block btn-lg">
              <Check size={18} /> Confirm Booking
            </button>
          </motion.div>
        )}

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { chatMessages } from '../../data/mockData';
import { getInitials } from '../../utils/formatters';
import { ArrowLeft, Send, Paperclip, Image, Smile, Phone, MoreVertical } from 'lucide-react';

const trainerInfo = { name: 'Vikram Singh', specialization: 'Strength & Conditioning' };

export default function TrainerChat() {
  const navigate = useNavigate();
  const [msgs, setMsgs] = useState(chatMessages);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMsgs(prev => [...prev, {
      id: `msg_${Date.now()}`, sender: 'member', senderName: 'Arjun Mehta',
      text: input.trim(), time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0], read: true
    }]);
    setInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base) var(--space-lg)',
        background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)'
      }}>
        <button className="btn btn-icon-sm btn-ghost" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <div className="avatar avatar-online">
          <div className="avatar-fallback">{getInitials(trainerInfo.name)}</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{trainerInfo.name}</div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--success)' }}>Online</div>
        </div>
        <button className="btn btn-icon-sm btn-ghost"><Phone size={18} /></button>
        <button className="btn btn-icon-sm btn-ghost"><MoreVertical size={18} /></button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-base) var(--space-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
        {msgs.map((msg, i) => {
          const isMe = msg.sender === 'member';
          const showDate = i === 0 || msgs[i - 1].date !== msg.date;
          return (
            <div key={msg.id}>
              {showDate && (
                <div style={{ textAlign: 'center', margin: 'var(--space-md) 0', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  <span style={{ background: 'var(--bg-card)', padding: '4px 12px', borderRadius: 'var(--radius-full)' }}>
                    {msg.date === new Date().toISOString().split('T')[0] ? 'Today' : msg.date}
                  </span>
                </div>
              )}
              <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '80%', padding: 'var(--space-sm) var(--space-base)',
                  borderRadius: isMe ? 'var(--radius-lg) var(--radius-lg) 4px var(--radius-lg)' : 'var(--radius-lg) var(--radius-lg) var(--radius-lg) 4px',
                  background: isMe ? 'var(--primary)' : 'var(--bg-card)',
                  border: isMe ? 'none' : '1px solid var(--border)',
                }}>
                  <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>{msg.text}</p>
                  <div style={{ fontSize: 10, color: isMe ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)', marginTop: 2, textAlign: 'right' }}>
                    {msg.time}
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', padding: 'var(--space-sm) var(--space-base)',
        background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)',
        paddingBottom: 'max(var(--space-sm), env(safe-area-inset-bottom))'
      }}>
        <button className="btn btn-icon-sm btn-ghost"><Paperclip size={18} /></button>
        <button className="btn btn-icon-sm btn-ghost"><Image size={18} /></button>
        <input
          className="input" style={{ flex: 1, borderRadius: 'var(--radius-full)', padding: '10px 16px', fontSize: 'var(--text-sm)' }}
          placeholder="Type a message..." value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
        />
        <button className="btn btn-icon btn-primary" style={{ width: 40, height: 40 }}
          onClick={sendMessage} disabled={!input.trim()}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}

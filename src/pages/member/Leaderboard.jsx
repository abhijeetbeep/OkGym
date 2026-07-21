import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { leaderboard, memberXP } from '../../data/mockData';
import { getInitials } from '../../utils/formatters';
import { ArrowLeft, Trophy, Medal, Flame, TrendingUp, Crown } from 'lucide-react';

const rankIcons = { 1: '🥇', 2: '🥈', 3: '🥉' };
const levelColors = { Bronze: '#CD7F32', Silver: '#C0C0C0', Gold: '#FFD700' };

export default function Leaderboard() {
  const navigate = useNavigate();
  const myRank = leaderboard.find(l => l.name === 'Arjun Mehta');

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Leaderboard</h1>
        </div>

        {/* Top 3 Podium */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 'var(--space-md)', marginBottom: 'var(--space-2xl)', paddingTop: 'var(--space-xl)' }}>
          {/* 2nd Place */}
          <div style={{ textAlign: 'center' }}>
            <div className="avatar avatar-xl" style={{ margin: '0 auto var(--space-sm)', border: '3px solid #C0C0C0' }}>
              <div className="avatar-fallback" style={{ background: 'linear-gradient(135deg, #C0C0C0, #808080)' }}>
                {getInitials(leaderboard[1].name)}
              </div>
            </div>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: 2 }}>{leaderboard[1].name.split(' ')[0]}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: '#C0C0C0', fontWeight: 700 }}>{leaderboard[1].xp.toLocaleString()} XP</div>
            <div style={{ background: 'rgba(192,192,192,0.1)', height: 60, borderRadius: 'var(--radius-md) var(--radius-md) 0 0', marginTop: 'var(--space-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80, fontSize: '24px' }}>
              🥈
            </div>
          </div>

          {/* 1st Place */}
          <div style={{ textAlign: 'center' }}>
            <Crown size={20} style={{ color: '#FFD700', margin: '0 auto 4px', display: 'block' }} />
            <div className="avatar avatar-2xl" style={{ margin: '0 auto var(--space-sm)', border: '3px solid #FFD700' }}>
              <div className="avatar-fallback" style={{ background: 'linear-gradient(135deg, #FFD700, #B8860B)', fontSize: 'var(--text-lg)' }}>
                {getInitials(leaderboard[0].name)}
              </div>
            </div>
            <div style={{ fontSize: 'var(--text-base)', fontWeight: 800, marginBottom: 2 }}>{leaderboard[0].name.split(' ')[0]}</div>
            <div style={{ fontSize: 'var(--text-sm)', color: '#FFD700', fontWeight: 700 }}>{leaderboard[0].xp.toLocaleString()} XP</div>
            <div style={{ background: 'rgba(255,215,0,0.1)', height: 80, borderRadius: 'var(--radius-md) var(--radius-md) 0 0', marginTop: 'var(--space-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 90, fontSize: '28px' }}>
              🥇
            </div>
          </div>

          {/* 3rd Place */}
          <div style={{ textAlign: 'center' }}>
            <div className="avatar avatar-xl" style={{ margin: '0 auto var(--space-sm)', border: '3px solid #CD7F32' }}>
              <div className="avatar-fallback" style={{ background: 'linear-gradient(135deg, #CD7F32, #8B4513)' }}>
                {getInitials(leaderboard[2].name)}
              </div>
            </div>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: 2 }}>{leaderboard[2].name.split(' ')[0]}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: '#CD7F32', fontWeight: 700 }}>{leaderboard[2].xp.toLocaleString()} XP</div>
            <div style={{ background: 'rgba(205,127,50,0.1)', height: 44, borderRadius: 'var(--radius-md) var(--radius-md) 0 0', marginTop: 'var(--space-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80, fontSize: '24px' }}>
              🥉
            </div>
          </div>
        </motion.div>

        {/* My Rank */}
        {myRank && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="card card-gradient" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)', marginBottom: 'var(--space-xl)' }}>
            <div style={{ width: 36, textAlign: 'center', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--primary-light)' }}>
              #{myRank.rank}
            </div>
            <div className="avatar">
              <div className="avatar-fallback">{getInitials(myRank.name)}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>You</div>
              <div style={{ fontSize: 'var(--text-xs)', color: levelColors[myRank.level] || 'var(--text-muted)' }}>{myRank.level}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)' }}>{myRank.xp.toLocaleString()}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 2 }}>
                <Flame size={10} color="var(--warning)" /> {myRank.streak}
              </div>
            </div>
          </motion.div>
        )}

        {/* Full List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
          {leaderboard.slice(3).map((entry, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.04 }}
              className="card" style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-sm) var(--space-base)',
                background: entry.name === 'Arjun Mehta' ? 'rgba(139,92,246,0.08)' : 'var(--bg-card)',
                borderColor: entry.name === 'Arjun Mehta' ? 'rgba(139,92,246,0.2)' : 'var(--border)'
              }}>
              <div style={{ width: 30, textAlign: 'center', fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                {entry.rank}
              </div>
              <div className="avatar avatar-sm">
                <div className="avatar-fallback" style={{ fontSize: 10 }}>{getInitials(entry.name)}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{entry.name}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: levelColors[entry.level] || 'var(--text-muted)' }}>{entry.level}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)' }}>{entry.xp.toLocaleString()}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}>
                  <Flame size={9} /> {entry.streak}d
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

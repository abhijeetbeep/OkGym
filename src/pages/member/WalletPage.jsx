import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { walletData } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ArrowLeft, Wallet, Plus, ArrowUpRight, ArrowDownLeft, CreditCard, Gift, ShoppingBag } from 'lucide-react';

const sourceIcons = { referral: Gift, class: ShoppingBag, cashback: CreditCard, reward: ArrowUpRight };

export default function WalletPage() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Wallet</h1>
        </div>

        {/* Balance Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
            borderRadius: 'var(--radius-2xl)', padding: 'var(--space-2xl)',
            marginBottom: 'var(--space-xl)', position: 'relative', overflow: 'hidden'
          }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ position: 'absolute', bottom: -30, left: -30, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
              <Wallet size={18} /> <span style={{ fontSize: 'var(--text-sm)', opacity: 0.8 }}>Available Balance</span>
            </div>
            <div style={{ fontSize: 'var(--text-4xl)', fontWeight: 900, fontFamily: 'var(--font-display)', marginBottom: 'var(--space-xl)' }}>
              {formatCurrency(walletData.balance)}
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-xl)' }}>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', opacity: 0.7 }}>Total Earned</div>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{formatCurrency(walletData.totalEarned)}</div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', opacity: 0.7 }}>Total Spent</div>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{formatCurrency(walletData.totalSpent)}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          <button className="btn btn-primary" style={{ flex: 1 }}><Plus size={16} /> Add Money</button>
          <button className="btn btn-outline" style={{ flex: 1 }}>Redeem Points</button>
        </div>

        {/* Transactions */}
        <div className="section">
          <h3 className="section-title">Recent Transactions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {walletData.transactions.map((tx, i) => {
              const isCredit = tx.type === 'credit';
              const SrcIcon = sourceIcons[tx.source] || CreditCard;
              return (
                <motion.div key={tx.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-base)' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 'var(--radius-md)',
                    background: isCredit ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: isCredit ? 'var(--success)' : 'var(--danger)'
                  }}>
                    {isCredit ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: 2 }}>{tx.description}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{formatDate(tx.date)}</div>
                  </div>
                  <div style={{
                    fontWeight: 700, fontFamily: 'var(--font-display)',
                    color: isCredit ? 'var(--success)' : 'var(--text)'
                  }}>
                    {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div style={{ height: 'var(--bottom-nav-height)' }} />
      </div>
    </div>
  );
}

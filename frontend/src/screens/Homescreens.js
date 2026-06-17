import { useState, useEffect } from 'react';
import { getTransactions } from '../api';

const categoryIcons = {
  food: '🍔', transport: '🚗', entertainment: '🎬', work: '💼', health: '💊', other: '📦'
};

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      const res = await getTransactions();
      setTransactions(res.data);
    } catch (err) {
      console.log('Error fetching transactions', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const filtered = filter === 'all' ? transactions : transactions.filter(t => t.type === filter);

  return (
    <div style={styles.container}>

      <div style={styles.header}>
        <div>
          <p style={styles.greeting}>Good Morning 👋</p>
          <p style={styles.name}>Bhavna</p>
        </div>
        <div style={styles.avatar}>B</div>
      </div>

      <div style={styles.balanceCard}>
        <p style={styles.balanceLabel}>Total Balance</p>
        <p style={styles.balanceAmount}>₹{balance.toLocaleString()}</p>
        <div style={styles.statsRow}>
          <div style={styles.statBox}>
            <p style={styles.statLabel}>↑ Income</p>
            <p style={styles.statAmount}>₹{totalIncome.toLocaleString()}</p>
          </div>
          <div style={styles.divider}></div>
          <div style={styles.statBox}>
            <p style={styles.statLabel}>↓ Expenses</p>
            <p style={styles.statAmountRed}>₹{totalExpense.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div style={styles.filterRow}>
        {['all', 'income', 'expense'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{...styles.filterBtn, ...(filter === f ? styles.filterActive : {})}}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <p style={styles.sectionTitle}>Recent Transactions</p>

      {loading ? (
        <p style={{ color: '#888', textAlign: 'center' }}>Loading...</p>
      ) : filtered.length === 0 ? (
        <p style={{ color: '#888', textAlign: 'center' }}>No transactions yet. Add one!</p>
      ) : (
        <div style={styles.txList}>
          {filtered.map(t => (
            <div key={t._id} style={styles.txCard}>
              <div style={styles.txIcon}>{categoryIcons[t.category]}</div>
              <div style={styles.txInfo}>
                <p style={styles.txTitle}>{t.title}</p>
                <p style={styles.txDate}>{new Date(t.date).toLocaleDateString()}</p>
              </div>
              <p style={t.type === 'income' ? styles.txAmountGreen : styles.txAmountRed}>
                {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '20px', color: '#fff', maxWidth: '480px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  greeting: { color: '#888', fontSize: '14px', margin: 0 },
  name: { color: '#fff', fontSize: '20px', fontWeight: 'bold', margin: 0 },
  avatar: { width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#6C63FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px' },
  balanceCard: { background: 'linear-gradient(135deg, #6C63FF, #3b35c4)', borderRadius: '20px', padding: '24px', marginBottom: '24px' },
  balanceLabel: { color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: '0 0 4px 0' },
  balanceAmount: { color: '#fff', fontSize: '36px', fontWeight: 'bold', margin: '0 0 20px 0' },
  statsRow: { display: 'flex', justifyContent: 'space-around', alignItems: 'center' },
  statBox: { textAlign: 'center' },
  statLabel: { color: 'rgba(255,255,255,0.7)', fontSize: '12px', margin: '0 0 4px 0' },
  statAmount: { color: '#fff', fontSize: '16px', fontWeight: 'bold', margin: 0 },
  statAmountRed: { color: '#ff8080', fontSize: '16px', fontWeight: 'bold', margin: 0 },
  divider: { width: '1px', height: '40px', backgroundColor: 'rgba(255,255,255,0.3)' },
  filterRow: { display: 'flex', gap: '10px', marginBottom: '20px' },
  filterBtn: { padding: '8px 20px', borderRadius: '20px', border: '1px solid #333', background: 'transparent', color: '#888', cursor: 'pointer', fontSize: '14px' },
  filterActive: { background: '#6C63FF', color: '#fff', border: '1px solid #6C63FF' },
  sectionTitle: { color: '#fff', fontWeight: 'bold', fontSize: '16px', marginBottom: '12px' },
  txList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  txCard: { display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#2A2A3E', borderRadius: '14px', padding: '14px' },
  txIcon: { fontSize: '24px', width: '44px', height: '44px', backgroundColor: '#1E1E2E', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  txInfo: { flex: 1 },
  txTitle: { color: '#fff', fontWeight: '500', margin: '0 0 4px 0', fontSize: '15px' },
  txDate: { color: '#888', fontSize: '12px', margin: 0 },
  txAmountGreen: { color: '#4ade80', fontWeight: 'bold', fontSize: '15px' },
  txAmountRed: { color: '#f87171', fontWeight: 'bold', fontSize: '15px' },
};
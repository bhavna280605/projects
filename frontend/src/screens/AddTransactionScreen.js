import { useState } from 'react';

const categories = [
  { id: 'food', label: 'Food', icon: '🍔' },
  { id: 'transport', label: 'Transport', icon: '🚗' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬' },
  { id: 'work', label: 'Work', icon: '💼' },
  { id: 'health', label: 'Health', icon: '💊' },
  { id: 'other', label: 'Other', icon: '📦' },
];

export default function AddTransaction() {
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!title || !amount) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setTitle('');
      setAmount('');
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <p style={styles.heading}>Add Transaction</p>

      {/* Type Toggle */}
      <div style={styles.toggleRow}>
        <button
          onClick={() => setType('expense')}
          style={{...styles.toggleBtn, ...(type === 'expense' ? styles.toggleExpense : {})}}
        >
          ↓ Expense
        </button>
        <button
          onClick={() => setType('income')}
          style={{...styles.toggleBtn, ...(type === 'income' ? styles.toggleIncome : {})}}
        >
          ↑ Income
        </button>
      </div>

      {/* Amount Input */}
      <div style={styles.amountBox}>
        <span style={styles.rupee}>₹</span>
        <input
          type="number"
          placeholder="0"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          style={styles.amountInput}
        />
      </div>

      {/* Title Input */}
      <div style={styles.inputGroup}>
        <label style={styles.label}>Title</label>
        <input
          type="text"
          placeholder="e.g. Salary, Groceries..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* Category */}
      <div style={styles.inputGroup}>
        <label style={styles.label}>Category</label>
        <div style={styles.categoryGrid}>
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              style={{...styles.categoryBtn, ...(category === c.id ? styles.categoryActive : {})}}
            >
              <span style={{ fontSize: '20px' }}>{c.icon}</span>
              <span style={{ fontSize: '11px', marginTop: '4px' }}>{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button onClick={handleSubmit} style={styles.submitBtn}>
        {submitted ? '✅ Transaction Added!' : '+ Add Transaction'}
      </button>

    </div>
  );
}

const styles = {
  container: { padding: '20px', color: '#fff', maxWidth: '480px', margin: '0 auto' },
  heading: { fontSize: '22px', fontWeight: 'bold', marginBottom: '24px' },
  toggleRow: { display: 'flex', gap: '10px', marginBottom: '24px' },
  toggleBtn: { flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid #333', background: 'transparent', color: '#888', cursor: 'pointer', fontSize: '15px', fontWeight: '500' },
  toggleExpense: { background: '#3E1E1E', border: '1px solid #f87171', color: '#f87171' },
  toggleIncome: { background: '#1E3E2E', border: '1px solid #4ade80', color: '#4ade80' },
  amountBox: { display: 'flex', alignItems: 'center', backgroundColor: '#2A2A3E', borderRadius: '16px', padding: '16px 20px', marginBottom: '20px' },
  rupee: { fontSize: '28px', color: '#6C63FF', marginRight: '8px' },
  amountInput: { background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '36px', fontWeight: 'bold', width: '100%' },
  inputGroup: { marginBottom: '20px' },
  label: { display: 'block', color: '#888', fontSize: '13px', marginBottom: '8px' },
  input: { width: '100%', padding: '14px', backgroundColor: '#2A2A3E', border: '1px solid #333', borderRadius: '12px', color: '#fff', fontSize: '15px', outline: 'none', boxSizing: 'border-box' },
  categoryGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' },
  categoryBtn: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px', backgroundColor: '#2A2A3E', border: '1px solid #333', borderRadius: '12px', color: '#888', cursor: 'pointer' },
  categoryActive: { border: '1px solid #6C63FF', backgroundColor: '#2E2A4E', color: '#fff' },
  submitBtn: { width: '100%', padding: '16px', backgroundColor: '#6C63FF', border: 'none', borderRadius: '14px', color: '#fff', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
};
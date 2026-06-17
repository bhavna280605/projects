import { useState } from 'react';
import { login, register } from '../api';

export default function LoginScreen({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const data = isLogin
        ? await login({ email, password })
        : await register({ name, email, password });
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      onLogin(data.data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.logo}>💸 SpendSense</h1>
        <p style={styles.tagline}>Your smart finance tracker</p>

        <div style={styles.toggleRow}>
          <button
            onClick={() => setIsLogin(true)}
            style={{...styles.toggleBtn, ...(isLogin ? styles.toggleActive : {})}}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            style={{...styles.toggleBtn, ...(!isLogin ? styles.toggleActive : {})}}
          >
            Register
          </button>
        </div>

        {!isLogin && (
          <input
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={styles.input}
          />
        )}

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={styles.input}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button onClick={handleSubmit} style={styles.submitBtn}>
          {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#1E1E2E' },
  card: { backgroundColor: '#2A2A3E', borderRadius: '20px', padding: '40px', width: '100%', maxWidth: '400px' },
  logo: { color: '#6C63FF', fontSize: '28px', textAlign: 'center', margin: '0 0 8px 0' },
  tagline: { color: '#888', textAlign: 'center', fontSize: '14px', margin: '0 0 24px 0' },
  toggleRow: { display: 'flex', backgroundColor: '#1E1E2E', borderRadius: '12px', padding: '4px', marginBottom: '20px' },
  toggleBtn: { flex: 1, padding: '10px', border: 'none', background: 'transparent', color: '#888', cursor: 'pointer', borderRadius: '10px', fontSize: '14px', fontWeight: '500' },
  toggleActive: { backgroundColor: '#6C63FF', color: '#fff' },
  input: { width: '100%', padding: '14px', backgroundColor: '#1E1E2E', border: '1px solid #333', borderRadius: '12px', color: '#fff', fontSize: '15px', outline: 'none', marginBottom: '12px', boxSizing: 'border-box' },
  error: { color: '#f87171', fontSize: '13px', textAlign: 'center', margin: '0 0 12px 0' },
  submitBtn: { width: '100%', padding: '16px', backgroundColor: '#6C63FF', border: 'none', borderRadius: '14px', color: '#fff', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' },
};
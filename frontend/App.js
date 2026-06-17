import { useState } from 'react';
import LoginScreen from './screens/LoginScreen';
import Home from './screens/Homescreens';
import AddTransaction from './screens/AddTransactionScreen';
import Profile from './screens/ProfileScreen';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [screen, setScreen] = useState('Home');
  const [refresh, setRefresh] = useState(0);

  const handleLogin = (userData) => setUser(userData);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleTransactionAdded = () => {
    setRefresh(r => r + 1);
    setScreen('Home');
  };

  if (!user) return <LoginScreen onLogin={handleLogin} />;

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {screen === 'Home' && <Home key={refresh} />}
        {screen === 'AddTransaction' && <AddTransaction onTransactionAdded={handleTransactionAdded} />}
        {screen === 'Profile' && <Profile onLogout={handleLogout} />}
      </div>

      <div style={styles.tabBar}>
        <button style={{...styles.tab, color: screen === 'Home' ? '#6C63FF' : '#888'}} onClick={() => setScreen('Home')}>
          <span style={styles.icon}>🏠</span>
          <span>Home</span>
        </button>
        <button style={{...styles.tab, color: screen === 'AddTransaction' ? '#6C63FF' : '#888'}} onClick={() => setScreen('AddTransaction')}>
          <span style={styles.icon}>➕</span>
          <span>Add</span>
        </button>
        <button style={{...styles.tab, color: screen === 'Profile' ? '#6C63FF' : '#888'}} onClick={() => setScreen('Profile')}>
          <span style={styles.icon}>👤</span>
          <span>Profile</span>
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#1E1E2E' },
  content: { flex: 1, overflowY: 'auto' },
  tabBar: { display: 'flex', backgroundColor: '#12121F', borderTop: '1px solid #2E2E3E', padding: '10px 0' },
  tab: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', gap: '4px' },
  icon: { fontSize: '20px' }
};
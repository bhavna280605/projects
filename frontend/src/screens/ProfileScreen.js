export default function Profile() {
  const stats = [
    { label: 'Total Transactions', value: '5', icon: '📊' },
    { label: 'This Month Spent', value: '₹2,199', icon: '💸' },
    { label: 'Biggest Expense', value: '₹1,200', icon: '📉' },
    { label: 'Savings Rate', value: '96%', icon: '🏦' },
  ];

  const menuItems = [
    { icon: '🔔', label: 'Notifications', value: 'On' },
    { icon: '💱', label: 'Currency', value: 'INR ₹' },
    { icon: '🌙', label: 'Dark Mode', value: 'On' },
    { icon: '📤', label: 'Export Data', value: '' },
    { icon: '🔒', label: 'Privacy', value: '' },
    { icon: '❓', label: 'Help & Support', value: '' },
  ];

  return (
    <div style={styles.container}>

      {/* Profile Header */}
      <div style={styles.profileHeader}>
        <div style={styles.avatar}>B</div>
        <p style={styles.name}>Bhavna</p>
        <p style={styles.email}>bhavna@email.com</p>
        <button style={styles.editBtn}>Edit Profile</button>
      </div>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        {stats.map((s, i) => (
          <div key={i} style={styles.statCard}>
            <span style={styles.statIcon}>{s.icon}</span>
            <p style={styles.statValue}>{s.value}</p>
            <p style={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Menu */}
      <div style={styles.menuCard}>
        {menuItems.map((item, i) => (
          <div key={i} style={{...styles.menuItem, ...(i < menuItems.length - 1 ? styles.menuBorder : {})}}>
            <span style={styles.menuIcon}>{item.icon}</span>
            <span style={styles.menuLabel}>{item.label}</span>
            <span style={styles.menuValue}>{item.value} →</span>
          </div>
        ))}
      </div>

      {/* Logout */}
      <button style={styles.logoutBtn}>🚪 Log Out</button>

    </div>
  );
}

const styles = {
  container: { padding: '20px', color: '#fff', maxWidth: '480px', margin: '0 auto' },
  profileHeader: { display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '24px' },
  avatar: { width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#6C63FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold', marginBottom: '12px' },
  name: { fontSize: '22px', fontWeight: 'bold', margin: '0 0 4px 0' },
  email: { color: '#888', fontSize: '14px', margin: '0 0 12px 0' },
  editBtn: { padding: '8px 24px', borderRadius: '20px', border: '1px solid #6C63FF', background: 'transparent', color: '#6C63FF', cursor: 'pointer', fontSize: '14px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' },
  statCard: { backgroundColor: '#2A2A3E', borderRadius: '14px', padding: '16px', textAlign: 'center' },
  statIcon: { fontSize: '24px' },
  statValue: { color: '#fff', fontSize: '18px', fontWeight: 'bold', margin: '8px 0 4px 0' },
  statLabel: { color: '#888', fontSize: '12px', margin: 0 },
  menuCard: { backgroundColor: '#2A2A3E', borderRadius: '16px', marginBottom: '20px', overflow: 'hidden' },
  menuItem: { display: 'flex', alignItems: 'center', padding: '16px' },
  menuBorder: { borderBottom: '1px solid #1E1E2E' },
  menuIcon: { fontSize: '20px', marginRight: '12px' },
  menuLabel: { flex: 1, fontSize: '15px' },
  menuValue: { color: '#888', fontSize: '13px' },
  logoutBtn: { width: '100%', padding: '16px', backgroundColor: '#3E1E1E', border: '1px solid #f87171', borderRadius: '14px', color: '#f87171', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' },
};
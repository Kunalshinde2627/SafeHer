import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="page-content">
      <div className="page-header"><h1>⚙ Settings</h1><p>Manage your app preferences</p></div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 16 }}>🎨 Appearance</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
          <div>
            <p style={{ fontWeight: 600 }}>Theme</p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Currently: {theme === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode'}</p>
          </div>
          <button className="btn btn-outline" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Switch to Dark' : '☀️ Switch to Light'}
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 16 }}>🔒 Privacy & Security</h3>
        {[
          { label: 'Location Permission', desc: 'Required for SOS and nearby services', action: 'Manage in Browser' },
          { label: 'Notification Permission', desc: 'For safety alerts and reminders', action: 'Manage in Browser' }
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
            <div>
              <p style={{ fontWeight: 600 }}>{item.label}</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
            </div>
            <span className="badge badge-info">{item.action}</span>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 16 }}>🔗 Quick Links</h3>
        {[
          { label: '👤 Edit Profile', path: '/profile' },
          { label: '👥 Emergency Contacts', path: '/contacts' },
          { label: '📚 Safety Resources', path: '/resources' }
        ].map(item => (
          <button key={item.path} className="btn btn-ghost btn-full" style={{ justifyContent: 'flex-start', marginBottom: 8 }} onClick={() => navigate(item.path)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="card">
        <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--danger)' }}>⚠️ Account</h3>
        <button className="btn btn-danger" onClick={handleLogout}>🚪 Logout</button>
      </div>

      <div style={{ marginTop: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        <p>SafeHer v1.0.0 — Women's Safety Portal</p>
        <p style={{ marginTop: 4 }}>Built with ❤️ for safety</p>
      </div>
    </div>
  );
};

export default Settings;

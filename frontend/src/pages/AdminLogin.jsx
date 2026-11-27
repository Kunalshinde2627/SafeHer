import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/admin/login', form);
      localStorage.setItem('adminToken', res.data.data.token);
      localStorage.setItem('admin', JSON.stringify(res.data.data.admin));
      api.defaults.headers.common['Authorization'] = `Bearer ${res.data.data.token}`;
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <h1>🛡️ SafeHer</h1>
          <p>Admin Portal</p>
        </div>
        <h2 style={{ marginBottom: 24, fontSize: '1.2rem', fontWeight: 700 }}>Admin Login</h2>
        {error && <div className="alert-banner alert-banner-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Admin Email</label>
            <input className="form-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required placeholder="admin@womenportal.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button className="btn btn-primary btn-full btn-lg" type="submit" disabled={loading}>
            {loading ? <LoadingSpinner size="sm" /> : 'Admin Sign In'}
          </button>
        </form>
        <div style={{ marginTop: 16, padding: 12, background: 'var(--surface-2)', borderRadius: 8, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <strong>Demo:</strong> admin@womenportal.com / admin123
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

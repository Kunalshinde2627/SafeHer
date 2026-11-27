import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import Toast, { useToast } from '../components/Toast/Toast';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toasts, removeToast, toast } = useToast();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const admin = JSON.parse(localStorage.getItem('admin') || '{}');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) { navigate('/admin/login'); return; }
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    api.get('/admin/dashboard').then(res => setStats(res.data.data)).catch(() => { navigate('/admin/login'); }).finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
    delete api.defaults.headers.common['Authorization'];
    navigate('/admin/login');
  };

  const handleResolveAlert = async (id) => {
    try {
      await api.put(`/admin/alerts/${id}/resolve`);
      setStats(prev => ({
        ...prev,
        activeAlerts: prev.activeAlerts - 1,
        recentAlerts: prev.recentAlerts.map(a => a._id === id ? { ...a, status: 'Resolved' } : a)
      }));
      toast.success('Alert resolved');
    } catch (err) {
      toast.error('Failed to resolve alert');
    }
  };

  if (loading) return <LoadingSpinner size="lg" text="Loading admin dashboard..." />;

  const statCards = [
    { icon: '👥', label: 'Total Users', value: stats?.totalUsers || 0, color: '#7c3aed', bg: '#f5f3ff' },
    { icon: '🚨', label: 'Total SOS Alerts', value: stats?.totalAlerts || 0, color: '#dc2626', bg: '#fef2f2' },
    { icon: '🔴', label: 'Active Alerts', value: stats?.activeAlerts || 0, color: '#dc2626', bg: '#fef2f2' },
    { icon: '📝', label: 'Total Incidents', value: stats?.totalIncidents || 0, color: '#0284c7', bg: '#f0f9ff' },
    { icon: '⏳', label: 'Pending Incidents', value: stats?.pendingIncidents || 0, color: '#d97706', bg: '#fffbeb' },
    { icon: '✅', label: 'Resolved Incidents', value: stats?.resolvedIncidents || 0, color: '#16a34a', bg: '#f0fdf4' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Toast toasts={toasts} removeToast={removeToast} />
      {/* Admin Header */}
      <header style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: 'var(--shadow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: '1.5rem' }}>🛡️</span>
          <span style={{ fontWeight: 900, fontSize: '1.2rem', background: 'linear-gradient(135deg, #7c3aed, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SafeHer Admin</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>👤 {admin.name}</span>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
        {/* Admin Sidebar */}
        <aside style={{ width: 220, background: 'var(--surface)', borderRight: '1px solid var(--border)', padding: '16px 0', flexShrink: 0 }}>
          {[
            { label: '🏠 Dashboard', path: '/admin/dashboard' },
            { label: '👥 Users', path: '/admin/users' },
            { label: '🚨 SOS Alerts', path: '/admin/alerts' },
            { label: '📝 Incidents', path: '/admin/incidents' }
          ].map(item => (
            <button key={item.path} className="btn btn-ghost btn-full" style={{ justifyContent: 'flex-start', borderRadius: 0, padding: '12px 20px', fontWeight: 600 }} onClick={() => navigate(item.path)}>
              {item.label}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, padding: 24, overflow: 'auto' }}>
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Admin Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)' }}>System overview and monitoring</p>
          </div>

          {/* Stats Grid */}
          <div className="grid-3" style={{ marginBottom: 28 }}>
            {statCards.map(card => (
              <div key={card.label} className="stat-card">
                <div className="stat-icon" style={{ background: card.bg, color: card.color }}>{card.icon}</div>
                <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
                <div className="stat-label">{card.label}</div>
              </div>
            ))}
          </div>

          <div className="grid-2">
            {/* Active Alerts */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">🔴 Active SOS Alerts</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/alerts')}>View All</button>
              </div>
              {stats?.recentAlerts?.filter(a => a.status === 'Active').length === 0 ? (
                <div className="empty-state" style={{ padding: 20 }}><p>No active alerts 🎉</p></div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {stats?.recentAlerts?.filter(a => a.status === 'Active').map(alert => (
                    <div key={alert._id} className="admin-alert-row">
                      <div>
                        <p style={{ fontWeight: 700 }}>{alert.userId?.name || 'Unknown'}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{alert.userId?.mobile} · {new Date(alert.createdAt).toLocaleString()}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📍 {parseFloat(alert.latitude).toFixed(4)}, {parseFloat(alert.longitude).toFixed(4)}</p>
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <a href={`https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">🗺️</a>
                        <button className="btn btn-success btn-sm" onClick={() => handleResolveAlert(alert._id)}>✅</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Incidents */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">📝 Recent Incidents</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/incidents')}>View All</button>
              </div>
              {stats?.recentIncidents?.length === 0 ? (
                <div className="empty-state" style={{ padding: 20 }}><p>No incidents</p></div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {stats?.recentIncidents?.map(inc => (
                    <div key={inc._id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{inc.type}</p>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{inc.userId?.name} · {new Date(inc.createdAt).toLocaleDateString()}</p>
                        </div>
                        <span className={`badge ${inc.status === 'Pending' ? 'badge-warning' : 'badge-success'}`}>{inc.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;

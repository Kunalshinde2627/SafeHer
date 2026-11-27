import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import Toast, { useToast } from '../components/Toast/Toast';

const FILTERS = ['All', 'Active', 'Resolved', 'Cancelled'];

const AdminAlerts = () => {
  const navigate = useNavigate();
  const { toasts, removeToast, toast } = useToast();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const fetchAlerts = async (status) => {
    setLoading(true);
    try {
      const res = await api.get('/admin/alerts', { params: { status } });
      setAlerts(res.data.data);
    } catch (err) {
      navigate('/admin/login');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) { navigate('/admin/login'); return; }
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    fetchAlerts(filter);
  }, [filter]);

  const handleResolve = async (id) => {
    try {
      await api.put(`/admin/alerts/${id}/resolve`);
      setAlerts(prev => prev.map(a => a._id === id ? { ...a, status: 'Resolved' } : a));
      toast.success('Alert resolved');
    } catch (err) {
      toast.error('Failed to resolve');
    }
  };

  const statusBadge = { Active: 'badge-danger', Resolved: 'badge-success', Cancelled: 'badge-gray' };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Toast toasts={toasts} removeToast={removeToast} />
      <header style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--shadow)' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/dashboard')}>← Back</button>
        <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>🚨 SOS Alerts</span>
      </header>
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {FILTERS.map(f => <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        {loading ? <LoadingSpinner size="md" /> : (
          <div className="card table-container">
            <table>
              <thead>
                <tr><th>User</th><th>Contact</th><th>Location</th><th>Time</th><th>Status</th><th>Email</th><th>Action</th></tr>
              </thead>
              <tbody>
                {alerts.map(a => (
                  <tr key={a._id}>
                    <td style={{ fontWeight: 600 }}>{a.userId?.name || 'Unknown'}</td>
                    <td style={{ fontSize: '0.8rem' }}>{a.userId?.email}<br />{a.userId?.mobile}</td>
                    <td style={{ fontSize: '0.8rem' }}>
                      {parseFloat(a.latitude).toFixed(4)}, {parseFloat(a.longitude).toFixed(4)}
                      <br />
                      <a href={`https://www.google.com/maps?q=${a.latitude},${a.longitude}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.75rem' }}>View Map</a>
                    </td>
                    <td style={{ fontSize: '0.8rem' }}>{new Date(a.createdAt).toLocaleString()}</td>
                    <td><span className={`badge ${statusBadge[a.status]}`}>{a.status}</span></td>
                    <td><span className={`badge ${a.notificationStatus?.email === 'Sent' ? 'badge-success' : 'badge-warning'}`}>{a.notificationStatus?.email || 'Pending'}</span></td>
                    <td>
                      {a.status === 'Active' && (
                        <button className="btn btn-success btn-sm" onClick={() => handleResolve(a._id)}>✅ Resolve</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {alerts.length === 0 && <div className="empty-state" style={{ padding: 30 }}><p>No alerts found</p></div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAlerts;

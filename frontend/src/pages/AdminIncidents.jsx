import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import Toast, { useToast } from '../components/Toast/Toast';

const STATUSES = ['Pending', 'Under Review', 'Investigating', 'Resolved', 'Closed'];

const AdminIncidents = () => {
  const navigate = useNavigate();
  const { toasts, removeToast, toast } = useToast();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) { navigate('/admin/login'); return; }
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    api.get('/admin/incidents').then(res => setIncidents(res.data.data)).catch(() => navigate('/admin/login')).finally(() => setLoading(false));
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/admin/incidents/${id}/status`, { status });
      setIncidents(prev => prev.map(i => i._id === id ? { ...i, status } : i));
      toast.success('Status updated');
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this incident record?')) return;
    try {
      await api.delete(`/admin/incidents/${id}`);
      setIncidents(prev => prev.filter(i => i._id !== id));
      toast.success('Incident deleted');
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const severityBadge = { Low: 'badge-info', Medium: 'badge-warning', High: 'badge-danger', Critical: 'badge-danger' };
  const statusBadge = { Pending: 'badge-warning', 'Under Review': 'badge-info', Investigating: 'badge-primary', Resolved: 'badge-success', Closed: 'badge-gray' };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Toast toasts={toasts} removeToast={removeToast} />
      <header style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--shadow)' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/dashboard')}>← Back</button>
        <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>📝 Incident Reports</span>
      </header>
      <div style={{ padding: 24 }}>
        {loading ? <LoadingSpinner size="md" /> : (
          <div className="card table-container">
            <table>
              <thead>
                <tr><th>User</th><th>Type</th><th>Description</th><th>Severity</th><th>Date</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {incidents.map(inc => (
                  <tr key={inc._id}>
                    <td style={{ fontWeight: 600, fontSize: '0.875rem' }}>{inc.userId?.name || 'Unknown'}<br /><span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{inc.userId?.email}</span></td>
                    <td><span className="badge badge-gray">{inc.type}</span></td>
                    <td style={{ maxWidth: 200, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{inc.description.slice(0, 80)}{inc.description.length > 80 ? '...' : ''}</td>
                    <td><span className={`badge ${severityBadge[inc.severity]}`}>{inc.severity}</span></td>
                    <td style={{ fontSize: '0.8rem' }}>{new Date(inc.createdAt).toLocaleDateString()}</td>
                    <td>
                      <select className="form-input form-select" value={inc.status} onChange={e => handleStatusUpdate(inc._id, e.target.value)} style={{ padding: '4px 28px 4px 8px', fontSize: '0.8rem', minHeight: 'unset' }}>
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(inc._id)}>🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {incidents.length === 0 && <div className="empty-state" style={{ padding: 30 }}><p>No incidents found</p></div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminIncidents;

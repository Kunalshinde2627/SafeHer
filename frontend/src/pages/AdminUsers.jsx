import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import Toast, { useToast } from '../components/Toast/Toast';

const AdminUsers = () => {
  const navigate = useNavigate();
  const { toasts, removeToast, toast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) { navigate('/admin/login'); return; }
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    api.get('/admin/users').then(res => setUsers(res.data.data)).catch(() => navigate('/admin/login')).finally(() => setLoading(false));
  }, []);

  const handleToggle = async (id) => {
    try {
      const res = await api.put(`/admin/users/${id}/toggle`);
      setUsers(prev => prev.map(u => u._id === id ? { ...u, isActive: res.data.data.isActive } : u));
      toast.success(`User ${res.data.data.isActive ? 'activated' : 'deactivated'}`);
    } catch (err) {
      toast.error('Failed to update user');
    }
  };

  const filtered = users.filter(u => u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Toast toasts={toasts} removeToast={removeToast} />
      <header style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: 'var(--shadow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/dashboard')}>← Back</button>
          <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>👥 Manage Users</span>
        </div>
      </header>
      <div style={{ padding: 24 }}>
        <div style={{ marginBottom: 20 }}>
          <input className="form-input" placeholder="Search users by name or email..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 400 }} />
        </div>
        {loading ? <LoadingSpinner size="md" text="Loading users..." /> : (
          <div className="card table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Mobile</th><th>Blood Group</th><th>Joined</th><th>Status</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u._id}>
                    <td style={{ fontWeight: 600 }}>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.mobile || '—'}</td>
                    <td>{u.bloodGroup || '—'}</td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td><span className={`badge ${u.isActive ? 'badge-success' : 'badge-gray'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td>
                      <button className={`btn btn-sm ${u.isActive ? 'btn-ghost' : 'btn-success'}`} onClick={() => handleToggle(u._id)}>
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="empty-state" style={{ padding: 30 }}><p>No users found</p></div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;

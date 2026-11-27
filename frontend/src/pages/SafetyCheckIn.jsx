import { useState, useEffect } from 'react';
import api from '../services/api';
import Toast, { useToast } from '../components/Toast/Toast';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import useGeolocation from '../hooks/useGeolocation';

const SafetyCheckIn = () => {
  const [checkIns, setCheckIns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [shareWithContacts, setShareWithContacts] = useState(false);
  const { toasts, removeToast, toast } = useToast();
  const { location, getLocation } = useGeolocation();

  useEffect(() => {
    api.get('/checkins').then(res => setCheckIns(res.data.data)).catch(() => {}).finally(() => setLoading(false));
    getLocation();
  }, []);

  const handleCheckIn = async () => {
    setSubmitting(true);
    try {
      const data = { sharedWithContacts: shareWithContacts };
      if (location) { data.latitude = location.latitude; data.longitude = location.longitude; }
      const res = await api.post('/checkins', data);
      setCheckIns(prev => [res.data.data, ...prev]);
      toast.success('💚 Safety check-in recorded! You\'re marked as safe.');
    } catch (err) {
      toast.error('Failed to check in');
    } finally {
      setSubmitting(false);
    }
  };

  const lastCheckIn = checkIns[0];

  return (
    <div className="page-content">
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="page-header">
        <h1>💚 Safety Check-In</h1>
        <p>Let your contacts know you are safe</p>
      </div>

      <div className="card" style={{ textAlign: 'center', padding: '40px 24px', marginBottom: 24 }}>
        <div style={{ fontSize: '4rem', marginBottom: 16 }}>💚</div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>Are you safe?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
          Press the button below to record a safety check-in
        </p>
        {lastCheckIn && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 20 }}>
            Last check-in: {new Date(lastCheckIn.createdAt).toLocaleString()}
          </p>
        )}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
          <input type="checkbox" id="shareContacts" checked={shareWithContacts} onChange={e => setShareWithContacts(e.target.checked)} />
          <label htmlFor="shareContacts" style={{ cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Notify my emergency contacts
          </label>
        </div>
        <button className="btn btn-success btn-lg" onClick={handleCheckIn} disabled={submitting} style={{ minWidth: 200 }}>
          {submitting ? 'Checking in...' : '💚 I\'M SAFE'}
        </button>
      </div>

      <div className="card">
        <div className="card-header"><h3 className="card-title">📅 Check-In History</h3></div>
        {loading ? <LoadingSpinner size="sm" /> : (
          checkIns.length === 0 ? (
            <div className="empty-state" style={{ padding: 20 }}><p>No check-ins yet</p></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {checkIns.map(c => (
                <div key={c._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '1.2rem' }}>💚</span>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Safe Check-In</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(c.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  {c.sharedWithContacts && <span className="badge badge-success">Shared</span>}
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default SafetyCheckIn;

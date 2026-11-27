import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { alertService } from '../services/alertService';
import { contactService } from '../services/contactService';
import { incidentService } from '../services/incidentService';
import api from '../services/api';
import AlertCard from '../components/AlertCard/AlertCard';
import IncidentCard from '../components/IncidentCard/IncidentCard';
import Toast, { useToast } from '../components/Toast/Toast';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toasts, removeToast, toast } = useToast();
  const [activeAlert, setActiveAlert] = useState(null);
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [recentIncidents, setRecentIncidents] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [safetyStatus, setSafetyStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alertRes, allAlertsRes, incidentRes, contactRes, statusRes] = await Promise.allSettled([
          alertService.getActiveAlert(),
          alertService.getAlerts(),
          incidentService.getIncidents(),
          contactService.getContacts(),
          api.get('/users/safety-status')
        ]);
        if (alertRes.status === 'fulfilled') setActiveAlert(alertRes.value.data.data);
        if (allAlertsRes.status === 'fulfilled') setRecentAlerts(allAlertsRes.value.data.data.slice(0, 3));
        if (incidentRes.status === 'fulfilled') setRecentIncidents(incidentRes.value.data.data.slice(0, 3));
        if (contactRes.status === 'fulfilled') setContacts(contactRes.value.data.data.slice(0, 3));
        if (statusRes.status === 'fulfilled') setSafetyStatus(statusRes.value.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleResolveAlert = async (id) => {
    try {
      await alertService.resolveAlert(id);
      setActiveAlert(null);
      setRecentAlerts(prev => prev.map(a => a._id === id ? { ...a, status: 'Resolved' } : a));
      toast.success('Alert resolved successfully');
    } catch (err) {
      toast.error('Failed to resolve alert');
    }
  };

  const quickActions = [
    { icon: '🚨', label: 'SOS', path: '/emergency', danger: true },
    { icon: '📍', label: 'Location', path: '/live-location' },
    { icon: '🏥', label: 'Hospital', path: '/hospitals' },
    { icon: '🚔', label: 'Police', path: '/police' },
    { icon: '💚', label: "I'm Safe", path: '/checkin' },
    { icon: '⏱', label: 'Timer', path: '/safety-timer' },
    { icon: '📞', label: 'Fake Call', path: '/fake-call' },
    { icon: '📝', label: 'Report', path: '/incidents' }
  ];

  if (loading) return <LoadingSpinner size="lg" text="Loading dashboard..." />;

  return (
    <div className="page-content">
      <Toast toasts={toasts} removeToast={removeToast} />

      {activeAlert && (
        <div className="sos-active-banner">
          <div>
            <strong>🔴 SOS ACTIVE</strong>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, marginTop: 4 }}>Your emergency alert is currently active</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a href={activeAlert.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>🗺️ View Map</a>
            <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.4)' }} onClick={() => handleResolveAlert(activeAlert._id)}>✅ Stop Alert</button>
          </div>
        </div>
      )}

      <div className="dashboard-welcome">
        <div>
          <h1>Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
          <p>Stay safe. Your safety network is ready.</p>
        </div>
        <div className="dashboard-theme-btn" style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/profile')}>👤 Profile</button>
        </div>
      </div>

      {/* SOS + Quick Actions */}
      <div className="dashboard-sos-section">
        <div className="card sos-card">
          <div className="sos-card-content">
            <div>
              <h3>Emergency SOS</h3>
              <p>Press the button to send an emergency alert to your contacts</p>
              {contacts.length === 0 && (
                <div className="alert-banner alert-banner-warning" style={{ marginTop: 12 }}>
                  ⚠️ Add emergency contacts to receive SOS notifications
                </div>
              )}
            </div>
            <button className="sos-btn" onClick={() => navigate('/emergency')}>
              <span className="sos-icon">🚨</span>
              <span>EMERGENCY</span>
              <span className="sos-label">SOS</span>
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3 className="card-title">⚡ Quick Actions</h3></div>
          <div className="quick-actions">
            {quickActions.map(action => (
              <button key={action.path} className={`quick-action-btn ${action.danger ? 'qa-danger' : ''}`} onClick={() => navigate(action.path)}>
                <span className="qa-icon">{action.icon}</span>
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Safety Status + Contacts */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {safetyStatus && (
          <div className="card">
            <div className="card-header"><h3 className="card-title">🛡️ My Safety Status</h3></div>
            <div className="safety-score">
              <div className="safety-score-circle">
                <span className="safety-score-value">{safetyStatus.score}%</span>
                <span className="safety-score-label">Setup</span>
              </div>
              <div className="safety-score-info">
                <p style={{ fontWeight: 600, marginBottom: 8 }}>
                  {safetyStatus.score >= 80 ? '🟢 Great setup!' : safetyStatus.score >= 50 ? '🟡 Mostly configured' : '🔴 Needs attention'}
                </p>
                <div className="progress-bar" style={{ marginBottom: 12 }}>
                  <div className="progress-fill" style={{ width: `${safetyStatus.score}%` }}></div>
                </div>
                {safetyStatus.suggestions.slice(0, 2).map((s, i) => (
                  <p key={i} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>💡 {s}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">👥 Emergency Contacts</h3>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/contacts')}>Manage</button>
          </div>
          {contacts.length === 0 ? (
            <div className="empty-state" style={{ padding: '20px' }}>
              <p>No contacts added yet</p>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 8 }} onClick={() => navigate('/contacts')}>+ Add Contact</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {contacts.map(c => (
                <div key={c._id} className="dashboard-contact">
                  <div className="dashboard-contact-avatar">{c.name.charAt(0)}</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.name} {c.isPrimary && <span className="badge badge-primary">Primary</span>}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{c.relationship} · {c.mobile}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Alerts + Incidents */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">📋 Recent Alerts</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/alerts')}>View All</button>
          </div>
          {recentAlerts.length === 0 ? (
            <div className="empty-state" style={{ padding: '20px' }}><p>No alerts yet</p></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {recentAlerts.map(alert => (
                <AlertCard key={alert._id} alert={alert} onResolve={handleResolveAlert} />
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">📝 Recent Incidents</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/incidents')}>View All</button>
          </div>
          {recentIncidents.length === 0 ? (
            <div className="empty-state" style={{ padding: '20px' }}><p>No incidents reported</p></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {recentIncidents.map(inc => <IncidentCard key={inc._id} incident={inc} />)}
            </div>
          )}
        </div>
      </div>

      {/* Safety Tips */}
      <div className="card" style={{ marginTop: 24 }}>
        <div className="card-header"><h3 className="card-title">💡 Safety Tips</h3></div>
        <div className="grid-3">
          {[
            { icon: '📱', tip: 'Keep your phone charged and location services enabled' },
            { icon: '👥', tip: 'Always inform someone about your whereabouts' },
            { icon: '🔒', tip: 'Trust your instincts — if something feels wrong, leave' }
          ].map((item, i) => (
            <div key={i} style={{ padding: '16px', background: 'var(--surface-2)', borderRadius: 'var(--radius-sm)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{item.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

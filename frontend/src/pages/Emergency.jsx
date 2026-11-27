import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useSOS from '../hooks/useSOS';
import { alertService } from '../services/alertService';
import Toast, { useToast } from '../components/Toast/Toast';
import './Emergency.css';

const Emergency = () => {
  const navigate = useNavigate();
  const { toasts, removeToast, toast } = useToast();
  const { sosState, countdown, activeAlert, error, startCountdown, sendSOS, cancelSOS, resolveAlert, reset, setActiveAlert } = useSOS();
  const [existingAlert, setExistingAlert] = useState(null);
  const countdownRef = useRef(null);

  useEffect(() => {
    alertService.getActiveAlert().then(res => {
      if (res.data.data) setExistingAlert(res.data.data);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (sosState === 'active') toast.success('🚨 SOS Alert Sent Successfully! Contacts notified.');
    if (sosState === 'error' && error) toast.error(error);
  }, [sosState, error]);

  const handleSOSClick = () => {
    if (existingAlert || (activeAlert && sosState === 'active')) return;
    countdownRef.current = startCountdown();
  };

  const handleCancelCountdown = () => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    reset();
  };

  const handleSendNow = () => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    sendSOS();
  };

  const handleResolve = async (id) => {
    await resolveAlert(id);
    setExistingAlert(null);
    toast.success('Alert resolved');
  };

  const handleCancel = async (id) => {
    await cancelSOS(id);
    setExistingAlert(null);
    toast.info('Alert cancelled');
  };

  const currentAlert = activeAlert || existingAlert;
  const isActive = sosState === 'active' || !!existingAlert;

  return (
    <div className="page-content">
      <Toast toasts={toasts} removeToast={removeToast} />

      <div className="page-header">
        <h1>🚨 Emergency SOS</h1>
        <p>Press the SOS button to send an emergency alert to your trusted contacts</p>
      </div>

      {/* Countdown Overlay */}
      {sosState === 'countdown' && (
        <div className="countdown-overlay">
          <div className="countdown-card">
            <div className="countdown-number">{countdown}</div>
            <p className="countdown-text">Emergency alert will be sent in {countdown} seconds</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 24 }}>Getting your location and notifying emergency contacts...</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button className="btn btn-ghost btn-lg" onClick={handleCancelCountdown}>✕ Cancel</button>
              <button className="btn btn-danger btn-lg" onClick={handleSendNow}>🚨 Send SOS Now</button>
            </div>
          </div>
        </div>
      )}

      {/* Active SOS Status */}
      {isActive && currentAlert && (
        <div className="sos-active-card">
          <div className="sos-active-header">
            <div className="status-active">🔴 SOS ACTIVE</div>
            <p>Your emergency alert is currently active. Stay safe.</p>
          </div>
          <div className="sos-active-details">
            <div className="sos-detail-item">
              <span className="sos-detail-label">📍 Location</span>
              <span>{parseFloat(currentAlert.latitude).toFixed(4)}, {parseFloat(currentAlert.longitude).toFixed(4)}</span>
            </div>
            <div className="sos-detail-item">
              <span className="sos-detail-label">🕐 Time</span>
              <span>{new Date(currentAlert.createdAt).toLocaleString()}</span>
            </div>
            <div className="sos-detail-item">
              <span className="sos-detail-label">📧 Email</span>
              <span className={`badge ${currentAlert.notificationStatus?.email === 'Sent' ? 'badge-success' : 'badge-warning'}`}>
                {currentAlert.notificationStatus?.email || 'Pending'}
              </span>
            </div>
          </div>
          <div className="sos-active-actions">
            <a href={currentAlert.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">🗺️ View Map</a>
            <button className="btn btn-primary" onClick={() => navigate('/live-location')}>📍 Share Location</button>
            <a href="tel:112" className="btn btn-danger">📞 Call 112</a>
            <button className="btn btn-success" onClick={() => handleResolve(currentAlert._id)}>✅ Stop Alert</button>
            <button className="btn btn-ghost" onClick={() => handleCancel(currentAlert._id)}>Cancel Alert</button>
          </div>
        </div>
      )}

      {/* SOS Button */}
      {!isActive && (
        <div className="sos-center">
          <div className="sos-ring-container">
            <button
              className={`sos-btn sos-btn-large ${sosState === 'sending' ? 'sos-sending' : ''}`}
              onClick={handleSOSClick}
              disabled={sosState === 'sending' || sosState === 'countdown'}
            >
              <span className="sos-icon">🚨</span>
              <span style={{ fontSize: '1rem', fontWeight: 900 }}>EMERGENCY</span>
              <span className="sos-label">{sosState === 'sending' ? 'SENDING...' : 'SOS'}</span>
            </button>
          </div>
          <p className="sos-hint">Tap to send emergency alert to your contacts</p>
          <p className="sos-hint-sub">A 5-second countdown will appear before sending</p>
        </div>
      )}

      {/* Emergency Numbers */}
      <div className="card" style={{ marginTop: 24 }}>
        <div className="card-header"><h3 className="card-title">📞 Emergency Numbers</h3></div>
        <div className="grid-3">
          {[
            { name: 'Police', number: '100', icon: '🚔', color: '#1d4ed8' },
            { name: 'Ambulance', number: '108', icon: '🚑', color: '#16a34a' },
            { name: 'Women Helpline', number: '1091', icon: '👩', color: '#7c3aed' },
            { name: 'Fire', number: '101', icon: '🔥', color: '#dc2626' },
            { name: 'Emergency', number: '112', icon: '🆘', color: '#dc2626' },
            { name: 'Child Helpline', number: '1098', icon: '👶', color: '#0284c7' }
          ].map(item => (
            <a key={item.number} href={`tel:${item.number}`} className="emergency-number-card">
              <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
              <div>
                <p style={{ fontWeight: 700, color: item.color }}>{item.number}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.name}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Emergency;

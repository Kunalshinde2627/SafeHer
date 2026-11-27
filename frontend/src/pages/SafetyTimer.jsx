import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Toast, { useToast } from '../components/Toast/Toast';

const PRESETS = [
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
  { label: '60 min', value: 60 },
  { label: 'Custom', value: 0 }
];

const SafetyTimer = () => {
  const navigate = useNavigate();
  const { toasts, removeToast, toast } = useToast();
  const [duration, setDuration] = useState(30);
  const [customDuration, setCustomDuration] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [destination, setDestination] = useState('');
  const [activeTimer, setActiveTimer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [expired, setExpired] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    api.get('/safety-timer/active').then(res => {
      if (res.data.data) {
        setActiveTimer(res.data.data);
        const remaining = new Date(res.data.data.expiresAt) - Date.now();
        if (remaining > 0) setTimeLeft(Math.floor(remaining / 1000));
        else setExpired(true);
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!activeTimer || expired) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(intervalRef.current); setExpired(true); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [activeTimer, expired]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStart = async () => {
    const mins = isCustom ? parseInt(customDuration) : duration;
    if (!mins || mins < 1) return toast.error('Please enter a valid duration');
    try {
      const res = await api.post('/safety-timer', { duration: mins, destination });
      setActiveTimer(res.data.data);
      setTimeLeft(mins * 60);
      setExpired(false);
      toast.success(`⏱ Safety timer started for ${mins} minutes`);
    } catch (err) {
      toast.error('Failed to start timer');
    }
  };

  const handleSafe = async () => {
    try {
      await api.put(`/safety-timer/${activeTimer._id}`, { status: 'Completed' });
      setActiveTimer(null);
      setExpired(false);
      clearInterval(intervalRef.current);
      toast.success('✅ Great! You\'re marked as safe.');
    } catch (err) {
      toast.error('Failed to update timer');
    }
  };

  const handleCancel = async () => {
    try {
      await api.put(`/safety-timer/${activeTimer._id}`, { status: 'Cancelled' });
      setActiveTimer(null);
      setExpired(false);
      clearInterval(intervalRef.current);
      toast.info('Timer cancelled');
    } catch (err) {
      toast.error('Failed to cancel timer');
    }
  };

  return (
    <div className="page-content">
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="page-header">
        <h1>⏱ Safety Timer</h1>
        <p>Set a timer to check in safely when you reach your destination</p>
      </div>

      {/* Expired Alert */}
      {expired && activeTimer && (
        <div className="countdown-overlay">
          <div className="countdown-card">
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>⏰</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>Are you safe?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Your safety timer has expired. Please confirm your status.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-success btn-lg" onClick={handleSafe}>💚 YES, I'M SAFE</button>
              <button className="btn btn-danger btn-lg" onClick={() => navigate('/emergency')}>🚨 SEND SOS</button>
            </div>
          </div>
        </div>
      )}

      {activeTimer && !expired ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>Timer Active</p>
          {activeTimer.destination && <p style={{ fontWeight: 600, marginBottom: 16 }}>📍 {activeTimer.destination}</p>}
          <div className={`timer-display ${timeLeft < 60 ? 'timer-expired' : ''}`}>{formatTime(timeLeft)}</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', margin: '12px 0 24px' }}>remaining</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-success btn-lg" onClick={handleSafe}>💚 I'm Safe</button>
            <button className="btn btn-ghost" onClick={handleCancel}>Cancel Timer</button>
          </div>
        </div>
      ) : !activeTimer && (
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Start a Safety Timer</h3>
          <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
            {PRESETS.map(p => (
              <button key={p.label} className={`btn ${(!isCustom && duration === p.value) || (isCustom && p.value === 0) ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => { if (p.value === 0) { setIsCustom(true); } else { setIsCustom(false); setDuration(p.value); } }}>
                {p.label}
              </button>
            ))}
          </div>
          {isCustom && (
            <div className="form-group">
              <label className="form-label">Custom Duration (minutes)</label>
              <input className="form-input" type="number" min="1" max="480" value={customDuration} onChange={e => setCustomDuration(e.target.value)} placeholder="Enter minutes" style={{ maxWidth: 200 }} />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Destination (optional)</label>
            <input className="form-input" value={destination} onChange={e => setDestination(e.target.value)} placeholder="e.g. Reach home safely" />
          </div>
          <button className="btn btn-primary btn-lg" onClick={handleStart}>⏱ Start Timer</button>
        </div>
      )}

      <div className="alert-banner alert-banner-info" style={{ marginTop: 20 }}>
        💡 When the timer expires, you'll be asked to confirm you're safe. If you don't respond, consider asking a trusted contact to check on you.
      </div>
    </div>
  );
};

export default SafetyTimer;

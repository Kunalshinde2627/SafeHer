import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './FakeCall.css';

const CALLERS = [
  { name: 'Mom', emoji: '👩' },
  { name: 'Dad', emoji: '👨' },
  { name: 'Sister', emoji: '👧' },
  { name: 'Friend', emoji: '🧑' },
  { name: 'Boss', emoji: '💼' }
];

const FakeCall = () => {
  const navigate = useNavigate();
  const [calling, setCalling] = useState(false);
  const [caller, setCaller] = useState(CALLERS[0]);
  const [countdown, setCountdown] = useState(5);
  const [inCall, setInCall] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const timerRef = useRef(null);
  const callRef = useRef(null);

  const startFakeCall = () => {
    setCalling(true);
    setCountdown(5);
    let count = 5;
    timerRef.current = setInterval(() => {
      count -= 1;
      setCountdown(count);
      if (count <= 0) { clearInterval(timerRef.current); setCalling(false); setInCall(true); startCallTimer(); }
    }, 1000);
  };

  const startCallTimer = () => {
    let secs = 0;
    callRef.current = setInterval(() => { secs += 1; setCallDuration(secs); }, 1000);
  };

  const endCall = () => {
    clearInterval(timerRef.current);
    clearInterval(callRef.current);
    setCalling(false);
    setInCall(false);
    setCallDuration(0);
  };

  const decline = () => {
    clearInterval(timerRef.current);
    setCalling(false);
  };

  useEffect(() => () => { clearInterval(timerRef.current); clearInterval(callRef.current); }, []);

  const formatDuration = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>📞 Fake Call</h1>
        <p>Simulate an incoming call to exit an uncomfortable situation</p>
      </div>

      <div className="alert-banner alert-banner-warning">
        ⚠️ This is a simulated call interface only. It does not make real phone calls or impersonate real people.
      </div>

      {/* Incoming Call Screen */}
      {calling && (
        <div className="fake-call-screen">
          <div style={{ textAlign: 'center' }}>
            <div className="fake-call-avatar">{caller.emoji}</div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>{caller.name}</h2>
            <p style={{ opacity: 0.7, fontSize: '1rem' }}>Incoming call...</p>
            <p style={{ opacity: 0.5, fontSize: '0.875rem', marginTop: 8 }}>Ringing in {countdown}s</p>
          </div>
          <div style={{ display: 'flex', gap: 40 }}>
            <div style={{ textAlign: 'center' }}>
              <button className="call-action-btn call-decline" onClick={decline}>📵</button>
              <p style={{ marginTop: 8, fontSize: '0.875rem', opacity: 0.7 }}>Decline</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <button className="call-action-btn call-accept" onClick={() => { clearInterval(timerRef.current); setCalling(false); setInCall(true); startCallTimer(); }}>📞</button>
              <p style={{ marginTop: 8, fontSize: '0.875rem', opacity: 0.7 }}>Accept</p>
            </div>
          </div>
        </div>
      )}

      {/* In Call Screen */}
      {inCall && (
        <div className="fake-call-screen">
          <div style={{ textAlign: 'center' }}>
            <div className="fake-call-avatar">{caller.emoji}</div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>{caller.name}</h2>
            <p style={{ opacity: 0.7 }}>On call</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 8 }}>{formatDuration(callDuration)}</p>
          </div>
          <div>
            <button className="call-action-btn call-decline" onClick={endCall}>📵</button>
            <p style={{ textAlign: 'center', marginTop: 8, fontSize: '0.875rem', opacity: 0.7 }}>End Call</p>
          </div>
        </div>
      )}

      {/* Setup */}
      {!calling && !inCall && (
        <div className="card" style={{ marginTop: 20 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Setup Fake Call</h3>
          <div className="form-group">
            <label className="form-label">Caller Name</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {CALLERS.map(c => (
                <button key={c.name} className={`btn ${caller.name === c.name ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={() => setCaller(c)}>
                  {c.emoji} {c.name}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary btn-lg" style={{ marginTop: 8 }} onClick={startFakeCall}>
            📞 Simulate Incoming Call
          </button>
          <div className="divider" />
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 8 }}>⚡ Quick Exit</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 12 }}>
              Quickly navigate away from this page to a neutral page
            </p>
            <button className="btn btn-ghost" onClick={() => navigate('/resources')}>
              🚪 Quick Exit → Safety Resources
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FakeCall;

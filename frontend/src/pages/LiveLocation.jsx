import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import useGeolocation from '../hooks/useGeolocation';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './LiveLocation.css';

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

const LiveLocation = () => {
  const { location, error, watching, lastUpdated, getLocation, startWatching, stopWatching } = useGeolocation();
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    getLocation();
  }, []);

  useEffect(() => {
    if (!lastUpdated) return;
    const interval = setInterval(() => {
      const secs = Math.floor((Date.now() - lastUpdated.getTime()) / 1000);
      if (secs < 60) setTimeAgo(`${secs} seconds ago`);
      else setTimeAgo(`${Math.floor(secs / 60)} minutes ago`);
    }, 1000);
    return () => clearInterval(interval);
  }, [lastUpdated]);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>📍 Live Location</h1>
        <p>Track and share your real-time location</p>
      </div>

      {error && <div className="alert-banner alert-banner-danger">⚠️ {error}</div>}

      <div className="location-status-bar">
        <div className={`location-status-indicator ${watching ? 'status-watching' : ''}`}>
          {watching ? '🟢 Location Sharing Active' : '⚪ Location Sharing Inactive'}
        </div>
        {lastUpdated && <span className="location-last-updated">Last updated: {timeAgo}</span>}
      </div>

      {location && (
        <div className="grid-2" style={{ marginBottom: 20 }}>
          <div className="card">
            <div className="card-header"><h3 className="card-title">📊 Location Details</h3></div>
            <div className="location-details">
              <div className="location-detail-row"><span>Latitude</span><strong>{location.latitude.toFixed(6)}</strong></div>
              <div className="location-detail-row"><span>Longitude</span><strong>{location.longitude.toFixed(6)}</strong></div>
              <div className="location-detail-row"><span>Accuracy</span><strong>±{Math.round(location.accuracy)}m</strong></div>
              <div className="location-detail-row"><span>Timestamp</span><strong>{new Date(location.timestamp).toLocaleTimeString()}</strong></div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-sm" onClick={getLocation}>🔄 Refresh</button>
              {!watching ? (
                <button className="btn btn-success btn-sm" onClick={startWatching}>▶ Start Sharing</button>
              ) : (
                <button className="btn btn-danger btn-sm" onClick={stopWatching}>⏹ Stop Sharing</button>
              )}
              <a href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">🗺️ Open in Maps</a>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3 className="card-title">🔗 Share Location</h3></div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 12 }}>Share your current location link:</p>
            <div className="location-link-box">
              {`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
            </div>
            <button className="btn btn-outline btn-sm" style={{ marginTop: 8 }} onClick={() => navigator.clipboard?.writeText(`https://www.google.com/maps?q=${location.latitude},${location.longitude}`)}>
              📋 Copy Link
            </button>
          </div>
        </div>
      )}

      <div className="card map-container" style={{ height: 400 }}>
        {location ? (
          <MapContainer center={[location.latitude, location.longitude]} zoom={15} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='© OpenStreetMap contributors' />
            <Marker position={[location.latitude, location.longitude]}>
              <Popup>📍 Your current location<br />Accuracy: ±{Math.round(location.accuracy)}m</Popup>
            </Marker>
            <Circle center={[location.latitude, location.longitude]} radius={location.accuracy} color="#7c3aed" fillOpacity={0.1} />
          </MapContainer>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📍</div>
            <h3>Location not available</h3>
            <p>Click "Refresh" to get your current location</p>
            <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={getLocation}>Get Location</button>
          </div>
        )}
      </div>

      <div className="alert-banner alert-banner-info" style={{ marginTop: 16 }}>
        🔒 Your location is only shared when you explicitly choose to share it. We do not track you continuously without consent.
      </div>
    </div>
  );
};

export default LiveLocation;

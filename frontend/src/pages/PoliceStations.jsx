import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import api from '../services/api';
import PoliceCard from '../components/PoliceCard/PoliceCard';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import useGeolocation from '../hooks/useGeolocation';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

const PoliceStations = () => {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const { location, getLocation } = useGeolocation();

  const fetchStations = async (lat, lng) => {
    setLoading(true);
    try {
      const res = await api.get('/police', { params: { lat, lng } });
      setStations(res.data.data);
      setIsDemo(res.data.isDemo);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation().then(pos => {
      if (pos) fetchStations(pos.latitude, pos.longitude);
      else fetchStations(18.5204, 73.8567);
    });
  }, []);

  const center = location ? [location.latitude, location.longitude] : [18.5204, 73.8567];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>🚔 Nearby Police Stations</h1>
        <p>Find police stations near your current location</p>
      </div>

      <div className="alert-banner alert-banner-danger" style={{ marginBottom: 16 }}>
        🚨 In an emergency, call <strong>100</strong> (Police) or <strong>112</strong> (Emergency) immediately.
        These are informational links only — always call emergency services directly in a crisis.
      </div>

      {isDemo && <div className="alert-banner alert-banner-warning">📌 Showing demo data. Real data requires location API integration.</div>}

      <div className="card map-container" style={{ height: 300, marginBottom: 24 }}>
        <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='© OpenStreetMap contributors' />
          {location && <Marker position={[location.latitude, location.longitude]}><Popup>📍 Your Location</Popup></Marker>}
          {stations.map(s => (
            <Marker key={s.id} position={[s.lat, s.lng]}>
              <Popup>🚔 {s.name}<br />{s.address}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {loading ? <LoadingSpinner size="md" text="Finding nearby police stations..." /> : (
        <div className="grid-2">
          {stations.map(s => <PoliceCard key={s.id} station={s} />)}
        </div>
      )}
    </div>
  );
};

export default PoliceStations;

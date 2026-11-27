import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import api from '../services/api';
import HospitalCard from '../components/HospitalCard/HospitalCard';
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

const Hospitals = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const { location, getLocation } = useGeolocation();

  const fetchHospitals = async (lat, lng) => {
    setLoading(true);
    try {
      const res = await api.get('/hospitals', { params: { lat, lng } });
      setHospitals(res.data.data);
      setIsDemo(res.data.isDemo);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation().then(pos => {
      if (pos) fetchHospitals(pos.latitude, pos.longitude);
      else fetchHospitals(18.5204, 73.8567);
    });
  }, []);

  const center = location ? [location.latitude, location.longitude] : [18.5204, 73.8567];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>🏥 Nearby Hospitals</h1>
        <p>Find hospitals near your current location</p>
      </div>
      {isDemo && <div className="alert-banner alert-banner-warning">📌 Showing demo data. Real hospital data requires location API integration.</div>}

      <div className="card map-container" style={{ height: 300, marginBottom: 24 }}>
        <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='© OpenStreetMap contributors' />
          {location && <Marker position={[location.latitude, location.longitude]}><Popup>📍 Your Location</Popup></Marker>}
          {hospitals.map(h => (
            <Marker key={h.id} position={[h.lat, h.lng]}>
              <Popup>🏥 {h.name}<br />{h.address}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {loading ? <LoadingSpinner size="md" text="Finding nearby hospitals..." /> : (
        <div className="grid-2">
          {hospitals.map(h => <HospitalCard key={h.id} hospital={h} />)}
        </div>
      )}
    </div>
  );
};

export default Hospitals;

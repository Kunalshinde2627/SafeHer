import './PoliceCard.css';

const PoliceCard = ({ station }) => (
  <div className="police-card">
    {station.isDemo && <span className="demo-badge">Demo Data</span>}
    <div className="police-header">
      <span className="police-icon">🚔</span>
      <div>
        <h4 className="police-name">{station.name}</h4>
        <p className="police-distance">📏 {station.distance}</p>
      </div>
    </div>
    <div className="police-details">
      <p>📍 {station.address}</p>
      {station.phone && <p>📞 {station.phone}</p>}
    </div>
    <div className="police-actions">
      <a href="tel:100" className="btn btn-danger btn-sm">🚔 Call Police (100)</a>
      {station.phone && station.phone !== '100' && station.phone !== '1091' && (
        <a href={`tel:${station.phone}`} className="btn btn-ghost btn-sm">📞 Direct</a>
      )}
      <a href={station.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">🧭 Map</a>
    </div>
  </div>
);

export default PoliceCard;

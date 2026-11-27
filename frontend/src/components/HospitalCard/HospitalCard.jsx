import './HospitalCard.css';

const HospitalCard = ({ hospital }) => (
  <div className="hospital-card">
    {hospital.isDemo && <span className="demo-badge">Demo Data</span>}
    <div className="hospital-header">
      <span className="hospital-icon">🏥</span>
      <div>
        <h4 className="hospital-name">{hospital.name}</h4>
        <span className={`badge ${hospital.type === 'Government' ? 'badge-info' : 'badge-primary'}`}>{hospital.type}</span>
      </div>
    </div>
    <div className="hospital-details">
      <p>📍 {hospital.address}</p>
      <p>📏 {hospital.distance}</p>
      {hospital.phone && <p>📞 {hospital.phone}</p>}
      {hospital.emergency && <span className="badge badge-danger">🚨 Emergency</span>}
    </div>
    <div className="hospital-actions">
      {hospital.phone && (
        <a href={`tel:${hospital.phone}`} className="btn btn-success btn-sm">📞 Call</a>
      )}
      <a href={hospital.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">🧭 Directions</a>
    </div>
  </div>
);

export default HospitalCard;

import './AlertCard.css';

const statusBadge = { Active: 'badge-danger', Resolved: 'badge-success', Cancelled: 'badge-gray' };

const AlertCard = ({ alert, onResolve, onCancel }) => (
  <div className={`alert-card ${alert.status === 'Active' ? 'alert-card-active' : ''}`}>
    <div className="alert-card-header">
      <div>
        <span className={`badge ${statusBadge[alert.status]}`}>
          {alert.status === 'Active' ? '🔴' : alert.status === 'Resolved' ? '✅' : '⭕'} {alert.status}
        </span>
        <p className="alert-time">{new Date(alert.createdAt).toLocaleString()}</p>
      </div>
      <div className="alert-coords">
        <span>📍 {parseFloat(alert.latitude).toFixed(4)}, {parseFloat(alert.longitude).toFixed(4)}</span>
      </div>
    </div>
    {alert.address && <p className="alert-address">🏠 {alert.address}</p>}
    <div className="alert-card-actions">
      <a href={alert.mapUrl || `https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">🗺️ View Map</a>
      {alert.status === 'Active' && onResolve && (
        <button className="btn btn-success btn-sm" onClick={() => onResolve(alert._id)}>✅ Resolve</button>
      )}
      {alert.status === 'Active' && onCancel && (
        <button className="btn btn-ghost btn-sm" onClick={() => onCancel(alert._id)}>Cancel</button>
      )}
    </div>
  </div>
);

export default AlertCard;

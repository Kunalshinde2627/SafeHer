import './IncidentCard.css';

const severityBadge = { Low: 'badge-info', Medium: 'badge-warning', High: 'badge-danger', Critical: 'badge-danger' };
const statusBadge = { Pending: 'badge-warning', 'Under Review': 'badge-info', Investigating: 'badge-primary', Resolved: 'badge-success', Closed: 'badge-gray' };

const IncidentCard = ({ incident, onClick }) => (
  <div className="incident-card" onClick={() => onClick && onClick(incident)}>
    <div className="incident-header">
      <span className="incident-type">{incident.type}</span>
      <div className="incident-badges">
        <span className={`badge ${severityBadge[incident.severity]}`}>{incident.severity}</span>
        <span className={`badge ${statusBadge[incident.status]}`}>{incident.status}</span>
      </div>
    </div>
    <p className="incident-desc">{incident.description}</p>
    <div className="incident-footer">
      <span className="incident-date">📅 {new Date(incident.createdAt).toLocaleDateString()}</span>
      {incident.address && <span className="incident-location">📍 {incident.address}</span>}
    </div>
  </div>
);

export default IncidentCard;

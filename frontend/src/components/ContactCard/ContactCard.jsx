import './ContactCard.css';

const ContactCard = ({ contact, onEdit, onDelete, onSetPrimary }) => (
  <div className={`contact-card ${contact.isPrimary ? 'contact-primary' : ''}`}>
    <div className="contact-avatar">
      {contact.name.charAt(0).toUpperCase()}
    </div>
    <div className="contact-info">
      <div className="contact-name">
        {contact.name}
        {contact.isPrimary && <span className="badge badge-primary">Primary</span>}
      </div>
      <div className="contact-detail">📱 {contact.mobile}</div>
      {contact.email && <div className="contact-detail">✉️ {contact.email}</div>}
      <div className="contact-detail">👥 {contact.relationship}</div>
    </div>
    <div className="contact-actions">
      {!contact.isPrimary && (
        <button className="btn btn-ghost btn-sm" onClick={() => onSetPrimary(contact._id)} title="Set as primary">⭐</button>
      )}
      <button className="btn btn-ghost btn-sm" onClick={() => onEdit(contact)}>✏️</button>
      <button className="btn btn-ghost btn-sm contact-delete" onClick={() => onDelete(contact._id)}>🗑️</button>
    </div>
  </div>
);

export default ContactCard;

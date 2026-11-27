import { useState, useEffect } from 'react';
import { contactService } from '../services/contactService';
import ContactCard from '../components/ContactCard/ContactCard';
import Modal from '../components/Modal/Modal';
import Toast, { useToast } from '../components/Toast/Toast';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';

const RELATIONSHIPS = ['Mother', 'Father', 'Sister', 'Brother', 'Husband', 'Wife', 'Friend', 'Colleague', 'Neighbor', 'Other'];

const defaultForm = { name: '', mobile: '', email: '', relationship: '', priority: 1, isPrimary: false };

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editContact, setEditContact] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const { toasts, removeToast, toast } = useToast();

  const fetchContacts = async () => {
    try {
      const res = await contactService.getContacts();
      setContacts(res.data.data);
    } catch (err) {
      toast.error('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchContacts(); }, []);

  const openAdd = () => { setEditContact(null); setForm(defaultForm); setModalOpen(true); };
  const openEdit = (contact) => { setEditContact(contact); setForm({ name: contact.name, mobile: contact.mobile, email: contact.email || '', relationship: contact.relationship, priority: contact.priority, isPrimary: contact.isPrimary }); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editContact) {
        await contactService.updateContact(editContact._id, form);
        toast.success('Contact updated successfully');
      } else {
        await contactService.addContact(form);
        toast.success('Contact added successfully');
      }
      setModalOpen(false);
      fetchContacts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save contact');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact?')) return;
    try {
      await contactService.deleteContact(id);
      setContacts(prev => prev.filter(c => c._id !== id));
      toast.success('Contact deleted');
    } catch (err) {
      toast.error('Failed to delete contact');
    }
  };

  const handleSetPrimary = async (id) => {
    try {
      await contactService.updateContact(id, { isPrimary: true });
      fetchContacts();
      toast.success('Primary contact updated');
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  return (
    <div className="page-content">
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div><h1>👥 Emergency Contacts</h1><p>Manage your trusted emergency contacts</p></div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Contact</button>
      </div>

      {loading ? <LoadingSpinner size="md" text="Loading contacts..." /> : (
        contacts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h3>No emergency contacts yet</h3>
            <p>Add trusted contacts who will be notified during an SOS alert</p>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={openAdd}>+ Add First Contact</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {contacts.map(c => (
              <ContactCard key={c._id} contact={c} onEdit={openEdit} onDelete={handleDelete} onSetPrimary={handleSetPrimary} />
            ))}
          </div>
        )
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editContact ? 'Edit Contact' : 'Add Emergency Contact'}>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="Contact name" />
            </div>
            <div className="form-group">
              <label className="form-label">Mobile Number *</label>
              <input className="form-input" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} required placeholder="10-digit number" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Relationship *</label>
              <select className="form-input form-select" value={form.relationship} onChange={e => setForm({ ...form, relationship: e.target.value })} required>
                <option value="">Select relationship</option>
                {RELATIONSHIPS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.isPrimary} onChange={e => setForm({ ...form, isPrimary: e.target.checked })} />
              <span className="form-label" style={{ margin: 0 }}>Set as Primary Contact</span>
            </label>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editContact ? 'Update Contact' : 'Add Contact'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Contacts;

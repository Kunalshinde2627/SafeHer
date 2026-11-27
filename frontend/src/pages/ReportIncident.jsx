import { useState, useEffect } from 'react';
import { incidentService } from '../services/incidentService';
import IncidentCard from '../components/IncidentCard/IncidentCard';
import Modal from '../components/Modal/Modal';
import Toast, { useToast } from '../components/Toast/Toast';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import useGeolocation from '../hooks/useGeolocation';

const TYPES = ['Harassment', 'Stalking', 'Threat', 'Unsafe Location', 'Domestic Safety', 'Online Harassment', 'Theft', 'Other'];
const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];

const defaultForm = { type: '', description: '', severity: 'Medium', address: '', incidentDate: new Date().toISOString().slice(0, 16) };

const ReportIncident = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailModal, setDetailModal] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [photo, setPhoto] = useState(null);
  const [saving, setSaving] = useState(false);
  const { toasts, removeToast, toast } = useToast();
  const { location, getLocation } = useGeolocation();

  useEffect(() => {
    incidentService.getIncidents().then(res => setIncidents(res.data.data)).catch(() => toast.error('Failed to load incidents')).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (location) { formData.append('latitude', location.latitude); formData.append('longitude', location.longitude); }
      if (photo) formData.append('photo', photo);
      const res = await incidentService.createIncident(formData);
      setIncidents(prev => [res.data.data, ...prev]);
      setModalOpen(false);
      setForm(defaultForm);
      setPhoto(null);
      toast.success('Incident reported successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to report incident');
    } finally {
      setSaving(false);
    }
  };

  const severityColor = { Low: 'badge-info', Medium: 'badge-warning', High: 'badge-danger', Critical: 'badge-danger' };
  const statusColor = { Pending: 'badge-warning', 'Under Review': 'badge-info', Investigating: 'badge-primary', Resolved: 'badge-success', Closed: 'badge-gray' };

  return (
    <div className="page-content">
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div><h1>📝 Incident Reports</h1><p>Report and track safety incidents</p></div>
        <button className="btn btn-primary" onClick={() => { getLocation(); setModalOpen(true); }}>+ Report Incident</button>
      </div>

      {loading ? <LoadingSpinner size="md" text="Loading incidents..." /> : (
        incidents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No incidents reported</h3>
            <p>Report a safety incident to keep a record</p>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setModalOpen(true)}>Report Incident</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {incidents.map(inc => <IncidentCard key={inc._id} incident={inc} onClick={setDetailModal} />)}
          </div>
        )
      )}

      {/* Report Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Report Safety Incident" size="lg">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Incident Type *</label>
              <select className="form-input form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} required>
                <option value="">Select type</option>
                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Severity</label>
              <select className="form-input form-select" value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}>
                {SEVERITIES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea className="form-input" rows={4} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required placeholder="Describe what happened..." style={{ resize: 'vertical' }} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Location / Address</label>
              <input className="form-input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Where did it happen?" />
            </div>
            <div className="form-group">
              <label className="form-label">Date & Time</label>
              <input className="form-input" type="datetime-local" value={form.incidentDate} onChange={e => setForm({ ...form, incidentDate: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Photo Evidence (optional)</label>
            <input className="form-input" type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={e => setPhoto(e.target.files[0])} />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>Accepted: JPG, PNG, WEBP — Max 5MB</p>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Submitting...' : 'Submit Report'}</button>
          </div>
        </form>
      </Modal>

      {/* Detail Modal */}
      {detailModal && (
        <Modal isOpen={!!detailModal} onClose={() => setDetailModal(null)} title="Incident Details" size="lg">
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              <span className={`badge ${severityColor[detailModal.severity]}`}>{detailModal.severity}</span>
              <span className={`badge ${statusColor[detailModal.status]}`}>{detailModal.status}</span>
              <span className="badge badge-gray">{detailModal.type}</span>
            </div>
            <p style={{ marginBottom: 12 }}>{detailModal.description}</p>
            {detailModal.address && <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 8 }}>📍 {detailModal.address}</p>}
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>📅 {new Date(detailModal.createdAt).toLocaleString()}</p>
            {detailModal.photo && (
              <div style={{ marginTop: 16 }}>
                <img src={detailModal.photo} alt="Incident" style={{ maxWidth: '100%', borderRadius: 8 }} />
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ReportIncident;

import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Toast, { useToast } from '../components/Toast/Toast';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const Profile = () => {
  const { user, updateUser } = useAuth();
  const { toasts, removeToast, toast } = useToast();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    api.get('/users/profile').then(res => {
      setProfile(res.data.data);
    }).catch(() => toast.error('Failed to load profile')).finally(() => setLoading(false));
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      ['name', 'mobile', 'address', 'bloodGroup', 'dateOfBirth', 'emergencyMedicalInfo'].forEach(k => {
        if (profile[k]) formData.append(k, profile[k]);
      });
      if (photoFile) formData.append('profilePhoto', photoFile);
      const res = await api.put('/users/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setProfile(res.data.data);
      updateUser({ name: res.data.data.name, profilePhoto: res.data.data.profilePhoto });
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) return toast.error('Passwords do not match');
    setPwSaving(true);
    try {
      await api.put('/users/change-password', { currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      toast.success('Password changed successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwSaving(false);
    }
  };

  if (loading) return <LoadingSpinner size="md" text="Loading profile..." />;

  const avatarSrc = photoPreview || profile?.profilePhoto;

  return (
    <div className="page-content">
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="page-header"><h1>👤 My Profile</h1><p>Manage your personal information and security</p></div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        <button className={`btn ${activeTab === 'profile' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setActiveTab('profile')}>Profile</button>
        <button className={`btn ${activeTab === 'password' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setActiveTab('password')}>Change Password</button>
      </div>

      {activeTab === 'profile' && profile && (
        <form onSubmit={handleSave}>
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 700, overflow: 'hidden' }}>
                  {avatarSrc ? <img src={avatarSrc} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : profile.name?.charAt(0).toUpperCase()}
                </div>
              </div>
              <div>
                <h3 style={{ fontWeight: 700 }}>{profile.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{profile.email}</p>
                <label className="btn btn-ghost btn-sm" style={{ marginTop: 8, cursor: 'pointer' }}>
                  📷 Change Photo
                  <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
                </label>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" value={profile.name || ''} onChange={e => setProfile({ ...profile, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Mobile Number</label>
                <input className="form-input" value={profile.mobile || ''} onChange={e => setProfile({ ...profile, mobile: e.target.value })} placeholder="10-digit number" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" value={profile.email || ''} disabled style={{ opacity: 0.6 }} />
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <input className="form-input" value={profile.address || ''} onChange={e => setProfile({ ...profile, address: e.target.value })} placeholder="Your address" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Blood Group</label>
                <select className="form-input form-select" value={profile.bloodGroup || ''} onChange={e => setProfile({ ...profile, bloodGroup: e.target.value })}>
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input className="form-input" type="date" value={profile.dateOfBirth ? profile.dateOfBirth.slice(0, 10) : ''} onChange={e => setProfile({ ...profile, dateOfBirth: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Emergency Medical Information</label>
              <textarea className="form-input" rows={3} value={profile.emergencyMedicalInfo || ''} onChange={e => setProfile({ ...profile, emergencyMedicalInfo: e.target.value })} placeholder="Allergies, medications, medical conditions..." style={{ resize: 'vertical' }} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </form>
      )}

      {activeTab === 'password' && (
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 20 }}>🔒 Change Password</h3>
          <form onSubmit={handlePasswordChange}>
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input className="form-input" type="password" value={pwForm.currentPassword} onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">New Password</label>
              <input className="form-input" type="password" value={pwForm.newPassword} onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })} required minLength={6} />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input className="form-input" type="password" value={pwForm.confirmPassword} onChange={e => setPwForm({ ...pwForm, confirmPassword: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary" disabled={pwSaving}>{pwSaving ? 'Changing...' : 'Change Password'}</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Profile;

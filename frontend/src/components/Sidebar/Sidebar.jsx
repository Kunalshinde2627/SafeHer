import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const navItems = [
  { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { to: '/emergency', icon: '🚨', label: 'Emergency SOS' },
  { to: '/live-location', icon: '📍', label: 'Live Location' },
  { to: '/contacts', icon: '👥', label: 'Emergency Contacts' },
  { to: '/hospitals', icon: '🏥', label: 'Hospitals' },
  { to: '/police', icon: '🚔', label: 'Police Stations' },
  { to: '/incidents', icon: '📝', label: 'Report Incident' },
  { to: '/alerts', icon: '📋', label: 'Alert History' },
  { to: '/checkin', icon: '💚', label: 'Safety Check-In' },
  { to: '/safety-timer', icon: '⏱', label: 'Safety Timer' },
  { to: '/fake-call', icon: '📞', label: 'Fake Call' },
  { to: '/resources', icon: '📚', label: 'Safety Resources' },
  { to: '/profile', icon: '👤', label: 'Profile' },
  { to: '/settings', icon: '⚙', label: 'Settings' }
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-logo">
          <span className="logo-icon">🛡️</span>
          <span className="logo-text">SafeHer</span>
        </div>

        {user && (
          <div className="sidebar-user">
            <div className="sidebar-avatar">
              {user.profilePhoto ? <img src={user.profilePhoto} alt={user.name} /> : user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="sidebar-user-info">
              <p className="sidebar-user-name">{user.name}</p>
              <p className="sidebar-user-email">{user.email}</p>
            </div>
          </div>
        )}

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={onClose}>
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </aside>
    </>
  );
};

export default Sidebar;

import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar/Sidebar';
import Navbar from './components/Navbar/Navbar';
import { PageLoader } from './components/LoadingSpinner/LoadingSpinner';

import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Emergency from './pages/Emergency';
import LiveLocation from './pages/LiveLocation';
import Contacts from './pages/Contacts';
import Hospitals from './pages/Hospitals';
import PoliceStations from './pages/PoliceStations';
import ReportIncident from './pages/ReportIncident';
import AlertHistory from './pages/AlertHistory';
import SafetyCheckIn from './pages/SafetyCheckIn';
import SafetyTimer from './pages/SafetyTimer';
import SafetyResources from './pages/SafetyResources';
import FakeCall from './pages/FakeCall';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminAlerts from './pages/AdminAlerts';
import AdminIncidents from './pages/AdminIncidents';

import './styles/global.css';
import './styles/responsive.css';

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Navbar onMenuToggle={() => setSidebarOpen(o => !o)} />
        <Outlet />
      </div>
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <PageLoader />;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <PageLoader />;
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

const App = () => (
  <BrowserRouter>
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
          <Route path="/reset-password/:token" element={<PublicRoute><ResetPassword /></PublicRoute>} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/alerts" element={<AdminAlerts />} />
          <Route path="/admin/incidents" element={<AdminIncidents />} />

          {/* Protected user routes */}
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/live-location" element={<LiveLocation />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/hospitals" element={<Hospitals />} />
            <Route path="/police" element={<PoliceStations />} />
            <Route path="/incidents" element={<ReportIncident />} />
            <Route path="/alerts" element={<AlertHistory />} />
            <Route path="/checkin" element={<SafetyCheckIn />} />
            <Route path="/safety-timer" element={<SafetyTimer />} />
            <Route path="/resources" element={<SafetyResources />} />
            <Route path="/fake-call" element={<FakeCall />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;

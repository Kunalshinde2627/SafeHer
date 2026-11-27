import { useState, useEffect } from 'react';
import { alertService } from '../services/alertService';
import AlertCard from '../components/AlertCard/AlertCard';
import Toast, { useToast } from '../components/Toast/Toast';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';

const FILTERS = ['All', 'Active', 'Resolved', 'Cancelled'];

const AlertHistory = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const { toasts, removeToast, toast } = useToast();

  const fetchAlerts = async (status) => {
    setLoading(true);
    try {
      const res = await alertService.getAlerts(status);
      setAlerts(res.data.data);
    } catch (err) {
      toast.error('Failed to load alerts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAlerts(filter); }, [filter]);

  const handleResolve = async (id) => {
    try {
      await alertService.resolveAlert(id);
      setAlerts(prev => prev.map(a => a._id === id ? { ...a, status: 'Resolved', resolvedAt: new Date() } : a));
      toast.success('Alert resolved');
    } catch (err) {
      toast.error('Failed to resolve alert');
    }
  };

  const handleCancel = async (id) => {
    try {
      await alertService.cancelAlert(id);
      setAlerts(prev => prev.map(a => a._id === id ? { ...a, status: 'Cancelled' } : a));
      toast.info('Alert cancelled');
    } catch (err) {
      toast.error('Failed to cancel alert');
    }
  };

  const counts = { All: alerts.length };

  return (
    <div className="page-content">
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="page-header">
        <h1>📋 Alert History</h1>
        <p>View and manage your SOS alert history</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {FILTERS.map(f => (
          <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {loading ? <LoadingSpinner size="md" text="Loading alerts..." /> : (
        alerts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No alerts found</h3>
            <p>{filter === 'All' ? 'You have not triggered any SOS alerts yet' : `No ${filter.toLowerCase()} alerts`}</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {alerts.map(alert => (
              <AlertCard key={alert._id} alert={alert} onResolve={alert.status === 'Active' ? handleResolve : null} onCancel={alert.status === 'Active' ? handleCancel : null} />
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default AlertHistory;

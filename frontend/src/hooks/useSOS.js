import { useState, useCallback } from 'react';
import { locationService } from '../services/locationService';
import { alertService } from '../services/alertService';

const useSOS = () => {
  const [sosState, setSosState] = useState('idle'); // idle | countdown | sending | active | error
  const [countdown, setCountdown] = useState(5);
  const [activeAlert, setActiveAlert] = useState(null);
  const [error, setError] = useState(null);

  const startCountdown = useCallback(() => {
    setSosState('countdown');
    setCountdown(5);
    let count = 5;
    const interval = setInterval(() => {
      count -= 1;
      setCountdown(count);
      if (count <= 0) {
        clearInterval(interval);
        sendSOS();
      }
    }, 1000);
    return interval;
  }, []);

  const sendSOS = useCallback(async () => {
    setSosState('sending');
    setError(null);
    try {
      const location = await locationService.getCurrentPosition();
      const mapUrl = locationService.generateMapUrl(location.latitude, location.longitude);
      const res = await alertService.triggerSOS({
        latitude: location.latitude,
        longitude: location.longitude,
        accuracy: location.accuracy,
        mapUrl
      });
      setActiveAlert(res.data.data.alert);
      setSosState('active');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setSosState('error');
    }
  }, []);

  const cancelSOS = useCallback(async (alertId) => {
    try {
      await alertService.cancelAlert(alertId);
      setActiveAlert(null);
      setSosState('idle');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }, []);

  const resolveAlert = useCallback(async (alertId) => {
    try {
      await alertService.resolveAlert(alertId);
      setActiveAlert(null);
      setSosState('idle');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }, []);

  const reset = useCallback(() => {
    setSosState('idle');
    setError(null);
    setCountdown(5);
  }, []);

  return { sosState, countdown, activeAlert, error, startCountdown, sendSOS, cancelSOS, resolveAlert, reset, setActiveAlert };
};

export default useSOS;

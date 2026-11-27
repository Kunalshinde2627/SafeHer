import { useState, useEffect, useCallback, useRef } from 'react';
import { locationService } from '../services/locationService';

const useGeolocation = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [watching, setWatching] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const watchIdRef = useRef(null);

  const getLocation = useCallback(async () => {
    setError(null);
    try {
      const pos = await locationService.getCurrentPosition();
      setLocation(pos);
      setLastUpdated(new Date());
      return pos;
    } catch (err) {
      setError(err.message);
      return null;
    }
  }, []);

  const startWatching = useCallback(() => {
    setError(null);
    watchIdRef.current = locationService.watchPosition(
      (pos) => { setLocation(pos); setLastUpdated(new Date()); },
      (err) => setError(err.message)
    );
    setWatching(true);
  }, []);

  const stopWatching = useCallback(() => {
    locationService.clearWatch(watchIdRef.current);
    watchIdRef.current = null;
    setWatching(false);
  }, []);

  useEffect(() => () => locationService.clearWatch(watchIdRef.current), []);

  return { location, error, watching, lastUpdated, getLocation, startWatching, stopWatching };
};

export default useGeolocation;

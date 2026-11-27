export const locationService = {
  getCurrentPosition: () => new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => resolve({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
        timestamp: pos.timestamp
      }),
      err => {
        const messages = {
          1: 'Location permission denied. Please allow location access.',
          2: 'Location unavailable. Please try again.',
          3: 'Location request timed out. Please try again.'
        };
        reject(new Error(messages[err.code] || 'Unable to get location'));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }),

  generateMapUrl: (lat, lng) => `https://www.google.com/maps?q=${lat},${lng}`,

  watchPosition: (onSuccess, onError) => {
    if (!navigator.geolocation) {
      onError(new Error('Geolocation not supported'));
      return null;
    }
    return navigator.geolocation.watchPosition(
      pos => onSuccess({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
        timestamp: pos.timestamp
      }),
      err => onError(new Error(err.message)),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  },

  clearWatch: (watchId) => {
    if (watchId) navigator.geolocation.clearWatch(watchId);
  }
};

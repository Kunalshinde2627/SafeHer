// Demo police stations data — replace with real API in production
const DEMO_POLICE = [
  { id: 1, name: 'City Police Station', address: 'Police Line, City Center', phone: '100', distance: '0.8 km', lat: 0.007, lng: -0.007 },
  { id: 2, name: 'Railway Police Station', address: 'Near Railway Station', phone: '0240-2222333', distance: '1.5 km', lat: -0.010, lng: 0.012 },
  { id: 3, name: 'Women Police Station', address: 'Civil Lines', phone: '1091', distance: '2.2 km', lat: 0.015, lng: 0.018 },
  { id: 4, name: 'Traffic Police HQ', address: 'Main Square', phone: '0240-3333444', distance: '3.0 km', lat: -0.020, lng: -0.015 }
];

const getNearbyPolice = async (req, res, next) => {
  try {
    const { lat, lng } = req.query;
    const stations = DEMO_POLICE.map(p => ({
      ...p,
      lat: parseFloat(lat || 18.5204) + p.lat,
      lng: parseFloat(lng || 73.8567) + p.lng,
      mapUrl: `https://www.google.com/maps?q=${parseFloat(lat || 18.5204) + p.lat},${parseFloat(lng || 73.8567) + p.lng}`,
      isDemo: true
    }));
    res.json({ success: true, data: stations, isDemo: true });
  } catch (error) {
    next(error);
  }
};

module.exports = { getNearbyPolice };

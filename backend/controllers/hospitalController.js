// Demo hospitals data — replace with real API (Overpass/Google Places) in production
const DEMO_HOSPITALS = [
  { id: 1, name: 'City General Hospital', address: 'MG Road, City Center', phone: '0240-2345678', distance: '1.2 km', type: 'Government', emergency: true, lat: 0.009, lng: 0.009 },
  { id: 2, name: 'Apollo Hospital', address: 'Station Road', phone: '0240-3456789', distance: '2.4 km', type: 'Private', emergency: true, lat: 0.018, lng: -0.005 },
  { id: 3, name: 'District Civil Hospital', address: 'Civil Lines', phone: '0240-4567890', distance: '3.1 km', type: 'Government', emergency: true, lat: -0.012, lng: 0.015 },
  { id: 4, name: 'Sunrise Medical Center', address: 'Nehru Nagar', phone: '0240-5678901', distance: '4.0 km', type: 'Private', emergency: false, lat: 0.025, lng: 0.020 }
];

const getNearbyHospitals = async (req, res, next) => {
  try {
    const { lat, lng } = req.query;
    const hospitals = DEMO_HOSPITALS.map(h => ({
      ...h,
      lat: parseFloat(lat || 18.5204) + h.lat,
      lng: parseFloat(lng || 73.8567) + h.lng,
      mapUrl: `https://www.google.com/maps?q=${parseFloat(lat || 18.5204) + h.lat},${parseFloat(lng || 73.8567) + h.lng}`,
      isDemo: true
    }));
    res.json({ success: true, data: hospitals, isDemo: true });
  } catch (error) {
    next(error);
  }
};

module.exports = { getNearbyHospitals };

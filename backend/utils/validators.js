const validator = require('validator');

const validateEmail = (email) => validator.isEmail(email);

const validateMobile = (mobile) => /^[6-9]\d{9}$/.test(mobile.replace(/\s/g, ''));

const validatePassword = (password) => {
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
};

const validateCoordinates = (lat, lng) => {
  const latitude = parseFloat(lat);
  const longitude = parseFloat(lng);
  return latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
};

module.exports = { validateEmail, validateMobile, validatePassword, validateCoordinates };

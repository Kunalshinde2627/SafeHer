let twilioClient = null;

const initTwilio = () => {
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    try {
      const twilio = require('twilio');
      twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
      return true;
    } catch (err) {
      console.log('Twilio initialization failed:', err.message);
      return false;
    }
  }
  return false;
};

const sendSOSSMS = async (mobile, user, alert) => {
  if (!initTwilio()) {
    console.log('SMS service unavailable — email notification sent.');
    return { success: false, reason: 'Twilio not configured' };
  }
  try {
    const mapUrl = `https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`;
    const message = `🚨 EMERGENCY SOS from ${user.name}! Location: ${mapUrl} Time: ${new Date().toLocaleString()}. Please help immediately!`;
    await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: mobile
    });
    return { success: true };
  } catch (error) {
    console.log('SMS service unavailable — email notification sent.');
    return { success: false, reason: error.message };
  }
};

module.exports = { sendSOSSMS };

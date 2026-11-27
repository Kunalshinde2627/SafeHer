const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

const sendSOSAlertEmail = async (contact, user, alert) => {
  const transporter = createTransporter();
  const mapUrl = `https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #dc2626, #991b1b); color: white; padding: 30px; text-align: center; }
        .header h1 { margin: 0; font-size: 28px; }
        .header p { margin: 8px 0 0; opacity: 0.9; }
        .body { padding: 30px; }
        .alert-box { background: #fef2f2; border: 2px solid #fca5a5; border-radius: 8px; padding: 20px; margin: 20px 0; }
        .info-row { display: flex; margin: 10px 0; }
        .info-label { font-weight: bold; color: #374151; min-width: 120px; }
        .info-value { color: #6b7280; }
        .map-btn { display: inline-block; background: #dc2626; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 20px 0; }
        .footer { background: #f9fafb; padding: 20px; text-align: center; color: #9ca3af; font-size: 12px; }
        .sos-badge { background: #dc2626; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚨 EMERGENCY SOS ALERT</h1>
          <p>This is an automated emergency notification from SafeHer</p>
        </div>
        <div class="body">
          <p>Dear <strong>${contact.name}</strong>,</p>
          <p><strong>${user.name}</strong> has triggered an emergency SOS alert and needs immediate assistance.</p>
          <div class="alert-box">
            <div class="info-row"><span class="info-label">👤 User:</span><span class="info-value">${user.name}</span></div>
            <div class="info-row"><span class="info-label">📱 Mobile:</span><span class="info-value">${user.mobile || 'Not provided'}</span></div>
            <div class="info-row"><span class="info-label">🕐 Time:</span><span class="info-value">${new Date(alert.createdAt).toLocaleString()}</span></div>
            <div class="info-row"><span class="info-label">📍 Latitude:</span><span class="info-value">${alert.latitude}</span></div>
            <div class="info-row"><span class="info-label">📍 Longitude:</span><span class="info-value">${alert.longitude}</span></div>
            ${alert.address ? `<div class="info-row"><span class="info-label">🏠 Address:</span><span class="info-value">${alert.address}</span></div>` : ''}
          </div>
          <center>
            <a href="${mapUrl}" class="map-btn">📍 View Location on Map</a>
          </center>
          <p style="color: #dc2626; font-weight: bold;">⚠️ Please contact ${user.name} immediately or call emergency services if needed.</p>
        </div>
        <div class="footer">
          <p>This alert was sent by SafeHer Women's Safety Portal</p>
          <p>Do not reply to this email. Contact emergency services if needed.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"SafeHer Emergency" <${process.env.EMAIL_USER}>`,
    to: contact.email,
    subject: `🚨 EMERGENCY SOS ALERT - ${user.name} needs help!`,
    html
  });
};

const sendPasswordResetEmail = async (email, resetUrl) => {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"SafeHer" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Password Reset Request - SafeHer',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #7c3aed;">Password Reset</h2>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetUrl}" style="background: #7c3aed; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; display: inline-block; margin: 16px 0;">Reset Password</a>
        <p style="color: #6b7280; font-size: 14px;">This link expires in 10 minutes. If you didn't request this, ignore this email.</p>
      </div>
    `
  });
};

const sendCheckInEmail = async (contact, user, checkIn) => {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"SafeHer" <${process.env.EMAIL_USER}>`,
    to: contact.email,
    subject: `💚 ${user.name} is Safe - SafeHer Check-In`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; background: #f0fdf4; border-radius: 12px;">
        <h2 style="color: #16a34a;">💚 Safety Check-In</h2>
        <p><strong>${user.name}</strong> has checked in and is safe.</p>
        <p style="color: #6b7280;">Time: ${new Date(checkIn.createdAt).toLocaleString()}</p>
        <p style="color: #6b7280; font-size: 12px;">Sent via SafeHer Women's Safety Portal</p>
      </div>
    `
  });
};

module.exports = { sendSOSAlertEmail, sendPasswordResetEmail, sendCheckInEmail };

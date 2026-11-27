const { sendSOSAlertEmail } = require('./emailService');
const { sendSOSSMS } = require('./smsService');
const Notification = require('../models/Notification');

const sendSOSNotifications = async (user, alert, contacts) => {
  const results = { email: [], sms: [] };

  for (const contact of contacts) {
    if (contact.email) {
      const notif = await Notification.create({
        userId: user._id,
        alertId: alert._id,
        type: 'Email',
        recipient: contact.email,
        status: 'Pending'
      });
      try {
        await sendSOSAlertEmail(contact, user, alert);
        notif.status = 'Sent';
        notif.sentAt = new Date();
        results.email.push({ contact: contact.name, status: 'Sent' });
      } catch (err) {
        notif.status = 'Failed';
        notif.errorMessage = err.message;
        results.email.push({ contact: contact.name, status: 'Failed' });
      }
      await notif.save();
    }

    if (contact.mobile) {
      const smsResult = await sendSOSSMS(contact.mobile, user, alert);
      const notif = await Notification.create({
        userId: user._id,
        alertId: alert._id,
        type: 'SMS',
        recipient: contact.mobile,
        status: smsResult.success ? 'Sent' : 'Failed',
        sentAt: smsResult.success ? new Date() : undefined,
        errorMessage: smsResult.reason
      });
      results.sms.push({ contact: contact.name, status: notif.status });
    }
  }

  return results;
};

module.exports = { sendSOSNotifications };

require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Admin = require('../models/Admin');
const Contact = require('../models/Contact');
const Alert = require('../models/Alert');
const Incident = require('../models/Incident');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Promise.all([
      User.deleteMany({}),
      Admin.deleteMany({}),
      Contact.deleteMany({}),
      Alert.deleteMany({}),
      Incident.deleteMany({})
    ]);
    console.log('🗑️  Cleared existing seed data');

    const admin = await Admin.create({ name: 'Admin', email: 'admin@womenportal.com', password: 'admin123', role: 'admin' });
    console.log('👤 Admin created:', admin.email);

    const user = await User.create({
      name: 'Payal',
      email: 'payal@gmail.com',
      password: '123456',
      mobile: '9876543210',
      bloodGroup: 'O+',
      address: 'Ahmednagar, Maharashtra'
    });
    console.log('👤 User created:', user.email);

    const contacts = await Contact.insertMany([
      { userId: user._id, name: 'Mother', mobile: '9876543201', email: 'mother@example.com', relationship: 'Mother', priority: 1, isPrimary: true },
      { userId: user._id, name: 'Father', mobile: '9876543202', email: 'father@example.com', relationship: 'Father', priority: 2, isPrimary: false },
      { userId: user._id, name: 'Best Friend', mobile: '9876543203', email: 'friend@example.com', relationship: 'Friend', priority: 3, isPrimary: false }
    ]);
    console.log(`📞 ${contacts.length} contacts created`);

    const alert = await Alert.create({
      userId: user._id,
      latitude: 18.5204,
      longitude: 73.8567,
      accuracy: 15,
      address: 'Ahmednagar, Maharashtra',
      mapUrl: 'https://www.google.com/maps?q=18.5204,73.8567',
      status: 'Resolved',
      notificationStatus: { email: 'Sent', sms: 'Skipped' },
      resolvedAt: new Date()
    });
    console.log('🚨 Demo alert created');

    const incident = await Incident.create({
      userId: user._id,
      type: 'Harassment',
      description: 'Someone was following me near the bus stop.',
      severity: 'High',
      status: 'Pending',
      latitude: 18.5204,
      longitude: 73.8567,
      address: 'Bus Stop, Ahmednagar'
    });
    console.log('📝 Demo incident created');

    console.log('\n✅ Seed completed successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin Login:  admin@womenportal.com / admin123');
    console.log('User Login:   payal@gmail.com / 123456');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seed();

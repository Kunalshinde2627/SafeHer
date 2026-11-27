# 🛡️ SafeHer — Women's Safety Portal

A production-quality, full-stack Women's Safety Portal built with the **MERN Stack** (MongoDB, Express, React, Node.js).

---

## ✨ Features

- 🚨 **Emergency SOS** — One-tap SOS with 5-second countdown, GPS location capture, email/SMS notifications
- 📍 **Live Location Tracking** — Real-time location sharing via OpenStreetMap + Leaflet
- 👥 **Emergency Contacts** — Full CRUD with primary contact designation
- 🏥 **Nearby Hospitals** — Map-based hospital finder
- 🚔 **Nearby Police Stations** — Police station locator with direct call links
- 📝 **Incident Reporting** — Report harassment, stalking, threats with photo upload
- 📋 **Alert History** — Full SOS alert history with status filtering
- 💚 **Safety Check-In** — "I'm Safe" check-in with optional contact notification
- ⏱ **Safety Timer** — Timed safety check with SOS escalation
- 📞 **Fake Call** — Simulated incoming call to exit unsafe situations
- 📚 **Safety Resources** — Educational safety tips and helplines
- 🌙 **Dark/Light Mode** — Theme switching with localStorage persistence
- 👤 **User Profile** — Complete profile with photo upload
- 🔐 **Admin Panel** — Full admin dashboard with user/alert/incident management
- 🔒 **Secure Auth** — JWT + bcrypt, password reset via email

---

## 🛠 Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, Leaflet |
| Backend | Node.js, Express.js, MVC architecture |
| Database | MongoDB, Mongoose ODM |
| Auth | JWT, bcrypt |
| Email | Nodemailer |
| SMS | Twilio (optional) |
| Maps | OpenStreetMap + Leaflet |
| File Upload | Multer |
| Security | Helmet, CORS, Rate Limiting, Mongo Sanitize |

---

## 📁 Folder Structure

```
safeher/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth, error, upload, rate limit
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routers
│   ├── services/        # Email, SMS, notifications
│   ├── seed/            # Database seeder
│   ├── uploads/         # Uploaded files
│   ├── utils/           # Token generator, validators
│   ├── server.js
│   └── .env
└── frontend/
    └── src/
        ├── components/  # Reusable UI components
        ├── context/     # AuthContext, ThemeContext
        ├── hooks/       # useGeolocation, useSOS
        ├── pages/       # All page components
        ├── services/    # API service layer
        └── styles/      # Global CSS, variables, responsive
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm

### 1. Clone / Download the project

```bash
cd safeher
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy the environment file:
```bash
copy .env.example .env
```

Edit `.env` with your values (see Environment Variables section below).

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

---

## 🗄️ MongoDB Setup

**Option A — Local MongoDB:**
1. Install MongoDB Community Edition
2. Start MongoDB: `mongod`
3. Set `MONGO_URI=mongodb://127.0.0.1:27017/womens_safety_portal` in `.env`

**Option B — MongoDB Atlas:**
1. Create a free cluster at mongodb.com/atlas
2. Get your connection string
3. Set `MONGO_URI=mongodb+srv://...` in `.env`

---

## ⚙️ Environment Variables

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/womens_safety_portal
JWT_SECRET=your_very_secure_secret_here
JWT_EXPIRES_IN=7d

# Email (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password

# Twilio (optional — leave blank to skip SMS)
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

> **Gmail App Password:** Go to Google Account → Security → 2-Step Verification → App Passwords → Generate

---

## 🌱 Seed Database

```bash
cd backend
npm run seed
```

This creates:
- Admin: `admin@womenportal.com` / `admin123`
- User: `payal@gmail.com` / `123456`
- 3 emergency contacts
- 1 demo SOS alert
- 1 demo incident

---

## ▶️ Running the Application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

Open: **http://localhost:5173**

---

## 🔑 Login Credentials (after seeding)

| Role | Email | Password |
|------|-------|----------|
| User | payal@gmail.com | 123456 |
| Admin | admin@womenportal.com | admin123 |

Admin panel: **http://localhost:5173/admin/login**

---

## 📮 Postman API Testing

### Authentication
```
POST /api/auth/register
Body: { "name": "Test", "email": "test@test.com", "password": "123456" }

POST /api/auth/login
Body: { "email": "payal@gmail.com", "password": "123456" }
```

### User Profile
```
GET  /api/users/profile          (Bearer token required)
PUT  /api/users/profile          (multipart/form-data)
PUT  /api/users/change-password
GET  /api/users/safety-status
```

### Emergency Contacts
```
GET    /api/contacts
POST   /api/contacts    Body: { "name": "Mom", "mobile": "9876543210", "relationship": "Mother" }
PUT    /api/contacts/:id
DELETE /api/contacts/:id
```

### SOS Alerts
```
POST /api/sos           Body: { "latitude": 18.5204, "longitude": 73.8567 }
GET  /api/sos           Query: ?status=Active
GET  /api/sos/active
GET  /api/sos/:id
PUT  /api/sos/:id/resolve
PUT  /api/sos/:id/cancel
```

### Hospitals & Police
```
GET /api/hospitals?lat=18.5204&lng=73.8567
GET /api/police?lat=18.5204&lng=73.8567
```

### Incidents
```
POST /api/incidents     (multipart/form-data with optional photo)
GET  /api/incidents
GET  /api/incidents/:id
PUT  /api/incidents/:id
```

### Check-In & Timer
```
POST /api/checkins      Body: { "sharedWithContacts": true }
GET  /api/checkins
POST /api/safety-timer  Body: { "duration": 30, "destination": "Home" }
GET  /api/safety-timer/active
PUT  /api/safety-timer/:id  Body: { "status": "Completed" }
```

### Admin
```
POST /api/admin/login           Body: { "email": "admin@womenportal.com", "password": "admin123" }
GET  /api/admin/dashboard
GET  /api/admin/users
GET  /api/admin/alerts?status=Active
GET  /api/admin/incidents
PUT  /api/admin/alerts/:id/resolve
PUT  /api/admin/incidents/:id/status  Body: { "status": "Resolved" }
DELETE /api/admin/incidents/:id
```

---

## 🗺️ Map Configuration

The app uses **OpenStreetMap + Leaflet** (free, no API key required).

For Google Maps integration, replace the `TileLayer` URL in map components with:
```
https://maps.googleapis.com/maps/api/js?key=YOUR_KEY
```

---

## 📧 Nodemailer Configuration

For Gmail:
1. Enable 2-Step Verification on your Google account
2. Generate an App Password (Google Account → Security → App Passwords)
3. Use the 16-character app password as `EMAIL_PASSWORD`

For other providers, update `EMAIL_HOST` and `EMAIL_PORT` accordingly.

---

## 📱 Twilio SMS (Optional)

1. Create a Twilio account at twilio.com
2. Get a phone number
3. Add credentials to `.env`:
```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1xxxxxxxxxx
```

If Twilio is not configured, the app continues working — only email notifications are sent.

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection failed | Ensure MongoDB is running: `mongod` |
| Port 5000 in use | Change `PORT` in `.env` |
| Location permission denied | Allow location in browser settings |
| Email not sending | Check Gmail App Password, not regular password |
| CORS error | Ensure `CLIENT_URL` in `.env` matches frontend URL |
| Leaflet map not showing | Check `index.html` has Leaflet CSS link |
| Seed fails | Ensure MongoDB is running before `npm run seed` |

---

## 🔒 Security Notes

- Passwords are hashed with bcrypt (12 rounds)
- JWT tokens expire in 7 days
- Rate limiting on auth (20 req/15min) and SOS (5 req/min) endpoints
- MongoDB injection sanitization via express-mongo-sanitize
- Helmet sets secure HTTP headers
- File uploads validated for type and size (max 5MB)
- Never commit `.env` to version control

---

## 📱 Future Improvements (Capacitor APK)

To package as Android APK:
```bash
cd frontend
npm run build
npx cap init SafeHer com.safeher.app
npx cap add android
npx cap copy
npx cap open android
```

---

## 🚀 Production Deployment

**Backend (Railway / Render / EC2):**
```bash
npm start
```
Set `NODE_ENV=production` and use MongoDB Atlas URI.

**Frontend (Vercel / Netlify):**
```bash
npm run build
# Deploy the dist/ folder
```
Set `VITE_API_URL` to your backend URL and update Vite proxy config.

---

Built with ❤️ for women's safety — SafeHer v1.0.0

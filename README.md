# 🛡️ SafeHer – Women's Safety Portal

**SafeHer** is a full-stack women's safety web application built using the MERN stack. It provides emergency assistance, location tracking, safety tools, and incident reporting features to help users stay safe.

## ✨ Features

- 🚨 **Emergency SOS:** One-tap SOS alert with countdown and GPS location capture.
- 📍 **Live Location Tracking:** Share and view location using maps.
- 👥 **Emergency Contacts:** Add, update, and delete emergency contacts.
- 🏥 **Nearby Hospitals:** Find nearby hospitals using location.
- 🚔 **Police Stations:** Locate nearby police stations.
- 📝 **Incident Reporting:** Report harassment, stalking, and other incidents with photo uploads.
- 📋 **Alert History:** View and manage SOS alert history.
- 💚 **Safety Check-In:** Send safety check-in updates.
- ⏱️ **Safety Timer:** Set a timer for safety monitoring.
- 📞 **Fake Call:** Simulated incoming call feature.
- 📚 **Safety Resources:** Access safety tips and emergency helplines.
- 🌙 **Dark & Light Mode:** Switch between application themes.
- 👤 **User Profile:** Manage personal profile information.
- 🔐 **Admin Dashboard:** Manage users, alerts, and incidents.
- 🔑 **Authentication:** Secure login and registration using JWT and bcrypt.

> Email and SMS notifications require the relevant service credentials to be configured. SMS functionality uses Twilio.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Maps | OpenStreetMap, Leaflet |
| Email | Nodemailer |
| SMS | Twilio (Optional) |
| File Upload | Multer |
| Security | Helmet, CORS, Rate Limiting |

## 📁 Project Structure

```text
SafeHer/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── services/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js (v18 or above)
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Kunalshinde2627/SafeHer.git
cd SafeHer
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create your environment file:

```bash
copy .env.example .env
```

Configure your MongoDB URI and other required credentials inside `backend/.env`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

### 4. Start the Backend

```bash
cd backend
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Start the Frontend

```bash
cd frontend
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔐 Environment Configuration

Configure the following variables in `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Important:** Never upload your `.env` file, passwords, API keys, or private credentials to GitHub.

## 🗄️ Database Setup

SafeHer uses MongoDB with Mongoose.

You can use:
- MongoDB Community Edition
- MongoDB Atlas

Add your MongoDB connection string to `MONGO_URI` in the backend environment file.

## 🚀 Deployment

The application can be deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

For production deployment, configure the environment variables and frontend API URL with the deployed backend address.

## 🔒 Security

- Password hashing using bcrypt.
- JWT-based authentication.
- Helmet security headers.
- CORS configuration.
- API rate limiting.
- MongoDB input sanitization.
- File upload validation.
- Environment variables for sensitive credentials.

## 🔮 Future Improvements

- Android application integration.
- Improved emergency notification system.
- Additional safety and location-sharing features.
- Enhanced real-time alert functionality.

## 👨‍💻 Author

**Kunal Shinde**

GitHub: [Kunalshinde2627](https://github.com/Kunalshinde2627)

## ❤️ About

SafeHer is developed with the goal of supporting women's safety through technology.

**Built with ❤️ using the MERN Stack.**
# Smart Transport System - Quick Start Guide

## 🚀 Quick Setup

### Option 1: Automatic Setup (Recommended)
```bash
# Run the automated setup script
run-app.bat
```

### Option 2: Manual Setup
```bash
# 1. Install dependencies
npm install

# 2. Setup database
npm run create-db
npm run seed-db

# 3. Start the application
npm run dev
```

## 🔑 Demo Login Credentials

### Admin Access
- **Email:** admin@example.com
- **Password:** admin123

### User Access
- **Email:** anjali@example.com
- **Password:** password123

## 🌐 Access URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5001

## ✨ Features Available

### User Dashboard
- ✅ Real-time vehicle tracking
- ✅ Live speed, battery, and driver score monitoring
- ✅ Digital wallet with transaction history
- ✅ Driver safety scoring with insurance discounts
- ✅ Live traffic alerts and charging station finder
- ✅ Multi-vehicle support
- ✅ Dark/Light theme toggle

### Admin Dashboard
- ✅ System-wide statistics (18K+ vehicles online)
- ✅ Real-time incident management
- ✅ Traffic violation monitoring
- ✅ Revenue tracking (₹45L+ daily)
- ✅ Live traffic speed monitoring
- ✅ User and vehicle management

### Technical Features
- ✅ JWT authentication with role-based access
- ✅ MySQL database with realistic sample data
- ✅ RESTful API architecture
- ✅ Responsive design with dark/light themes
- ✅ Real-time data updates
- ✅ Comprehensive error handling
- ✅ Network status monitoring

## 🛠️ Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill processes on ports 3000 and 5001
   npx kill-port 3000 5001
   ```

2. **Database connection error**
   ```bash
   # Recreate database
   npm run create-db
   npm run seed-db
   ```

3. **Missing dependencies**
   ```bash
   # Clean install
   rm -rf node_modules package-lock.json
   npm install
   ```

## 📱 Mobile Support

The application is fully responsive and works on:
- ✅ Desktop browsers
- ✅ Tablets
- ✅ Mobile devices
- ✅ Touch interfaces

## 🎨 Themes

- **Light Theme:** Clean, modern interface
- **Dark Theme:** Eye-friendly dark mode
- **Auto-switching:** Remembers your preference

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development servers
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run populate-data` - Add more sample data
- `npm run test-errors` - Test error handling

### Project Structure
```
src/
├── App.jsx          # Main application component
├── api.js           # API configuration and endpoints
├── main.jsx         # React entry point
└── index.css        # Tailwind CSS styles

server/
├── index.js         # Express server
├── database.js      # Database connection
└── models/          # Database models
```

## 🚗 Vehicle Types Supported

- **Electric Vehicles (EV):** Battery monitoring, charging stations
- **Internal Combustion Engine (ICE):** Fuel level monitoring
- **Multi-vehicle management:** Switch between vehicles seamlessly

## 💳 Payment Features

- **Digital Wallet:** Top-up and transaction history
- **Automatic Toll Payments:** Seamless highway tolls
- **Insurance Integration:** Pay-how-you-drive discounts
- **Transaction Tracking:** Detailed payment history

## 📊 Analytics & Insights

- **Driver Behavior Analysis:** Safety scoring system
- **Traffic Pattern Recognition:** Real-time traffic data
- **Revenue Analytics:** Comprehensive financial tracking
- **Performance Metrics:** System health monitoring

## 🔒 Security Features

- **JWT Authentication:** Secure token-based auth
- **Role-based Access:** User and admin permissions
- **Data Encryption:** Secure data transmission
- **Privacy Controls:** User data preferences

---

**Need Help?** Check the main README.md for detailed documentation.
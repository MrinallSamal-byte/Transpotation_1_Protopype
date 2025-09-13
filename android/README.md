# Smart Transport Android App

React Native Android application for the Smart Transport System.

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- Android Studio
- Android SDK (API 34)
- Java Development Kit (JDK 11+)

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start Metro bundler:
   ```bash
   npm start
   ```

3. Run on Android device/emulator:
   ```bash
   npm run android
   ```

### Features
- User authentication
- Real-time dashboard
- Live location tracking
- Digital wallet
- Vehicle management
- Charging station finder

### API Configuration
- Update API_BASE in App.js to your server URL
- For Android emulator: `http://10.0.2.2:5000/api`
- For physical device: `http://YOUR_IP:5000/api`

### Permissions
- Internet access
- Location services
- Camera (for QR scanning)

### Build APK
```bash
npm run build
```

The APK will be generated in `android/app/build/outputs/apk/release/`
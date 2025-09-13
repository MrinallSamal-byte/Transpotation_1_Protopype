# Smart Transport System - Android App

A comprehensive React Native Android application that mirrors all features of the Smart Transport System website, providing a complete mobile experience for vehicle tracking, toll payments, safety monitoring, and system administration.

## 📱 Features

### User Features
- **Dashboard**: Real-time vehicle statistics, live speed monitoring, battery status, driver scores
- **Live Map & Navigation**: Interactive maps, route planning, traffic alerts, charging station finder
- **Digital Wallet**: Balance management, transaction history, auto top-up, quick payments
- **Safety Monitoring**: Driver score tracking, safety metrics, achievements, emergency contacts
- **Profile Management**: Account settings, preferences, notification controls

### Admin Features
- **System Overview**: Real-time statistics, vehicle monitoring, revenue tracking
- **Traffic Monitor**: Live traffic data, speed monitoring, prediction analytics
- **Incident Management**: Real-time incident tracking, dispatch system, resolution workflow
- **Revenue Analytics**: Daily/monthly revenue, source breakdown, growth metrics
- **User Management**: User statistics, activity monitoring, account management
- **System Health**: Service monitoring, performance metrics, system events

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- React Native CLI
- Android Studio
- Android SDK (API level 21+)
- Java Development Kit (JDK 11)

### Installation Steps

1. **Clone and Navigate**
   ```bash
   cd "c:\AllinOneWebsite\Tech Vehicle\New folder\android"
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Android Setup**
   ```bash
   # Install Android dependencies
   cd android
   ./gradlew clean
   cd ..
   ```

4. **Link Native Dependencies**
   ```bash
   npx react-native link
   ```

5. **Start Metro Bundler**
   ```bash
   npm start
   # or
   yarn start
   ```

6. **Run on Android Device/Emulator**
   ```bash
   npm run android
   # or
   yarn android
   ```

## 📋 App Structure

```
android/
├── SmartTransportApp.js          # Main app component
├── components/
│   ├── AuthScreen.js             # Login/Signup
│   ├── DashboardScreen.js        # User dashboard
│   ├── MapScreen.js              # Navigation & maps
│   ├── WalletScreen.js           # Digital wallet
│   ├── SafetyScreen.js           # Safety monitoring
│   ├── ProfileScreen.js          # User profile
│   └── AdminDashboard.js         # Admin panel
├── styles/
│   ├── styles.js                 # Main styles
│   └── styles2.js                # Additional styles
├── utils/
│   ├── api.js                    # API configuration
│   ├── storage.js                # AsyncStorage helpers
│   └── permissions.js            # Device permissions
├── assets/
│   ├── icons/                    # App icons
│   └── images/                   # Images & graphics
└── android/                      # Native Android code
```

## 🔧 Configuration

### API Configuration
Update the API base URL in `SmartTransportApp.js`:
```javascript
const API_BASE = 'http://YOUR_SERVER_IP:5000/api';
```

### Permissions
The app requires the following permissions:
- **Location**: For GPS tracking and navigation
- **Camera**: For QR code scanning (toll payments)
- **Storage**: For offline data caching
- **Network**: For API communication
- **Sensors**: For driver behavior analysis

### Environment Variables
Create a `.env` file:
```
API_BASE_URL=http://10.0.2.2:5000/api
MAPS_API_KEY=your_google_maps_api_key
NOTIFICATION_KEY=your_firebase_key
```

## 📱 Screen Details

### 1. Authentication Screen
- **Login/Signup**: Email and password authentication
- **Demo Credentials**: 
  - Admin: `admin@example.com` / `admin123`
  - User: `anjali@example.com` / `password123`
- **Validation**: Input validation and error handling
- **Auto-login**: Remember user sessions

### 2. Dashboard Screen
- **Live Stats**: Real-time speed, distance, battery, driver score
- **Today's Activity**: Trip count, toll payments, wallet balance
- **Live Alerts**: Traffic updates, charging stations, incidents
- **Recent Transactions**: Latest toll payments and top-ups
- **Quick Actions**: Navigation, charging finder, trip history

### 3. Map & Navigation Screen
- **Interactive Map**: Real-time vehicle tracking
- **Route Planning**: Multiple route options with toll calculations
- **Traffic Layer**: Live traffic conditions and alerts
- **Charging Stations**: Nearby EV charging points with availability
- **POI Finder**: Fuel stations, rest areas, hospitals, police stations
- **Trip Mode**: Live trip tracking with ETA and speed monitoring

### 4. Digital Wallet Screen
- **Balance Management**: Current balance, transaction history
- **Auto Top-up**: Automatic balance refill settings
- **Quick Payments**: Toll, parking, fuel payments
- **Spending Analytics**: Monthly spending breakdown by category
- **Rewards**: Cashback offers and eco-driving bonuses
- **Multiple Vehicles**: Switch between different vehicle wallets

### 5. Safety Monitoring Screen
- **Driver Score**: Overall safety rating with circular progress
- **Safety Metrics**: Braking, speed control, cornering, acceleration
- **Driving Events**: Recent incidents with score impact
- **Achievements**: Safety milestones and progress tracking
- **Safety Tips**: Contextual driving advice based on behavior
- **Emergency Contacts**: Quick access to emergency services
- **Insurance Benefits**: Discount eligibility and savings calculator

### 6. Profile Management Screen
- **Account Info**: Name, email, phone number editing
- **Settings**: Notifications, privacy, payment methods
- **App Preferences**: Theme, language, units
- **Help & Support**: FAQ, contact support, tutorials
- **Logout**: Secure session termination

### 7. Admin Dashboard Screen
- **System Overview**: Vehicle count, revenue, incidents, users
- **Live Monitoring**: Real-time system statistics
- **Traffic Management**: Speed monitoring, congestion alerts
- **Incident Control**: Active incident tracking and dispatch
- **Revenue Analytics**: Daily/monthly revenue with growth metrics
- **User Management**: User statistics and activity monitoring
- **System Health**: Service status, performance metrics, events

## 🔄 Real-time Features

### Live Data Updates
- **Vehicle Tracking**: GPS coordinates updated every 3 seconds
- **Speed Monitoring**: Real-time speed with alerts for violations
- **Battery Status**: EV battery level with charging recommendations
- **Driver Score**: Dynamic scoring based on driving behavior
- **Traffic Conditions**: Live traffic data with route optimization

### Push Notifications
- **Traffic Alerts**: Congestion, accidents, road closures
- **Safety Warnings**: Speeding, harsh braking, rapid acceleration
- **Wallet Notifications**: Low balance, successful payments, top-ups
- **System Updates**: Maintenance, new features, important announcements

### Background Services
- **Location Tracking**: Continuous GPS monitoring (with user consent)
- **Sensor Data**: Accelerometer and gyroscope for safety analysis
- **Offline Mode**: Local data caching for limited connectivity
- **Auto-sync**: Data synchronization when connection restored

## 🛡️ Security Features

### Data Protection
- **JWT Authentication**: Secure token-based authentication
- **Encrypted Storage**: Sensitive data encrypted in AsyncStorage
- **API Security**: HTTPS communication with request signing
- **Session Management**: Automatic logout on inactivity

### Privacy Controls
- **Location Consent**: Explicit permission for GPS tracking
- **Data Minimization**: Only collect necessary information
- **User Control**: Granular privacy settings
- **Data Retention**: Configurable data retention policies

## 🧪 Testing

### Unit Tests
```bash
npm test
# or
yarn test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests
```bash
npm run test:e2e
```

### Performance Testing
```bash
npm run test:performance
```

## 📦 Building for Production

### Debug Build
```bash
npm run build-android-debug
```

### Release Build
```bash
npm run build-android
```

### Signing Configuration
Update `android/app/build.gradle` with your signing config:
```gradle
signingConfigs {
    release {
        storeFile file('your-release-key.keystore')
        storePassword 'your-store-password'
        keyAlias 'your-key-alias'
        keyPassword 'your-key-password'
    }
}
```

## 🔧 Troubleshooting

### Common Issues

1. **Metro Bundler Issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android Build Errors**
   ```bash
   cd android && ./gradlew clean && cd ..
   npx react-native run-android
   ```

3. **Permission Errors**
   - Check `android/app/src/main/AndroidManifest.xml`
   - Ensure all required permissions are declared

4. **Network Issues**
   - Update API_BASE URL for your network
   - Check firewall settings
   - Verify server is running

### Performance Optimization
- **Image Optimization**: Use WebP format for images
- **Bundle Size**: Analyze and reduce bundle size
- **Memory Management**: Proper cleanup of listeners and timers
- **Network Caching**: Implement proper caching strategies

## 📊 Analytics & Monitoring

### Crash Reporting
- **Crashlytics**: Automatic crash reporting
- **Error Boundaries**: Graceful error handling
- **Performance Monitoring**: App performance metrics

### User Analytics
- **Usage Tracking**: Feature usage statistics
- **Performance Metrics**: App load times, response times
- **User Behavior**: Navigation patterns, feature adoption

## 🚀 Deployment

### Google Play Store
1. **Prepare Release**: Build signed APK/AAB
2. **Store Listing**: App description, screenshots, metadata
3. **Testing**: Internal testing, alpha/beta releases
4. **Review Process**: Google Play review and approval

### Enterprise Distribution
- **Internal Distribution**: Company-specific deployment
- **MDM Integration**: Mobile device management compatibility
- **Custom Branding**: White-label customization options

## 🤝 Contributing

### Development Guidelines
- **Code Style**: Follow React Native best practices
- **Testing**: Write tests for new features
- **Documentation**: Update docs for changes
- **Pull Requests**: Use descriptive commit messages

### Feature Requests
- **GitHub Issues**: Submit feature requests
- **Community Discussion**: Join development discussions
- **Roadmap**: Check planned features and timeline

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

### Technical Support
- **Email**: support@smarttransport.com
- **Documentation**: [docs.smarttransport.com](https://docs.smarttransport.com)
- **Community**: [community.smarttransport.com](https://community.smarttransport.com)

### Emergency Support
- **24/7 Hotline**: +91-1800-SMART-HELP
- **Emergency Services**: Integrated 112 emergency calling
- **Roadside Assistance**: In-app roadside help request

---

**Smart Transport System Android App** - Revolutionizing transportation with intelligent mobile solutions. 🚗📱✨
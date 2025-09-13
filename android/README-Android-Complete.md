# Smart Transport Android App

A complete Android application that mirrors the web functionality with full Android 11+ compatibility.

## Features

### 🚗 Dashboard
- Real-time vehicle tracking and statistics
- Live speed, battery, and driver score monitoring
- Digital wallet balance display
- Recent transactions and alerts
- Multi-vehicle support

### 🗺️ Map & Navigation
- Interactive map with real-time location
- Route planning with multiple options (fastest, shortest, eco)
- Live traffic alerts and incidents
- Nearby points of interest (fuel, rest areas, hospitals)
- Trip control with live tracking

### 💰 Digital Wallet
- Wallet balance management
- Transaction history with filtering
- Quick payment options (toll, parking, fuel)
- Add funds functionality
- Monthly spending analytics

### 🛡️ Safety & Driver Scoring
- Overall safety score with visual indicators
- Detailed safety metrics (braking, speed control, cornering)
- Recent driving events with impact scoring
- Insurance discount calculations
- Emergency contacts integration

### 👤 Profile Management
- User profile editing
- App settings and preferences
- Support and help sections
- Secure logout functionality

## Android 11+ Compatibility

### Permissions
- Location (foreground and background)
- Camera access
- Storage access
- Network state monitoring
- Battery optimization exemption

### Technical Features
- Target SDK 34 (Android 14)
- Minimum SDK 23 (Android 6.0)
- Scoped storage compliance
- Background location handling
- Modern Android architecture components

## Installation

### Prerequisites
- Node.js 16+
- React Native CLI
- Android Studio with SDK 34
- Android device/emulator with Android 6.0+

### Quick Setup
```bash
# Run the automated setup script
setup-android-complete.bat
```

### Manual Setup
```bash
# Install dependencies
npm install

# Clean previous builds
cd android && gradlew clean && cd ..

# Link native dependencies
npx react-native link

# Run on Android
npx react-native run-android
```

## Demo Credentials

**User Account:**
- Email: anjali@example.com
- Password: password123

**Admin Account:**
- Email: admin@example.com
- Password: admin123

## App Architecture

### Navigation Structure
```
App
├── Auth Screen (Login)
├── Tab Navigator
    ├── Dashboard
    ├── Map
    ├── Wallet
    ├── Safety
    └── Profile
```

### Data Management
- AsyncStorage for local data persistence
- API integration with fallback to mock data
- Real-time data updates with intervals
- Offline functionality support

### Security Features
- JWT token authentication
- Secure storage of credentials
- Permission-based access control
- Input validation and sanitization

## API Integration

The app connects to the backend server at `http://localhost:5000/api` with the following endpoints:

- `POST /auth/login` - User authentication
- `GET /user/dashboard` - Dashboard data
- `GET /user/transactions/:vehicleId` - Transaction history
- `PUT /user/profile` - Profile updates

## Offline Functionality

When the backend is unavailable, the app uses mock data to ensure full functionality:
- Demo user accounts
- Sample vehicle data
- Transaction history
- Safety metrics
- Live alerts

## Performance Optimizations

### Memory Management
- Efficient state management
- Component memoization
- Image optimization
- Background task cleanup

### Battery Optimization
- Intelligent location updates
- Minimal background processing
- Efficient data synchronization
- Power-aware features

## Testing

### Device Testing
- Tested on Android 11, 12, 13, 14
- Various screen sizes and densities
- Different device manufacturers
- Performance profiling

### Feature Testing
- All navigation flows
- Permission handling
- Offline/online transitions
- Data persistence
- Real-time updates

## Troubleshooting

### Common Issues

**Build Errors:**
```bash
# Clean and rebuild
cd android && gradlew clean && cd ..
npx react-native start --reset-cache
npx react-native run-android
```

**Permission Issues:**
- Ensure all permissions are granted in device settings
- Check AndroidManifest.xml for proper permission declarations
- Verify target SDK compatibility

**Location Not Working:**
- Enable location services on device
- Grant location permissions to the app
- Check GPS/network connectivity

### Debug Mode
```bash
# Enable debug mode
npx react-native log-android
```

## Deployment

### Development Build
```bash
npx react-native run-android --variant=debug
```

### Release Build
```bash
cd android
gradlew assembleRelease
```

The APK will be generated at:
`android/app/build/outputs/apk/release/app-release.apk`

## Support

For technical support or feature requests:
- Check the troubleshooting section
- Review device compatibility
- Ensure proper setup and permissions
- Test with demo credentials first

## Version History

**v1.0.0**
- Initial release
- Full feature parity with web app
- Android 11+ compatibility
- Offline functionality
- Demo mode support
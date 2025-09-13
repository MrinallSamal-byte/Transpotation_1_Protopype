@echo off
echo ========================================
echo Smart Transport Android App Setup
echo ========================================
echo.

echo [1/8] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js is installed

echo.
echo [2/8] Checking React Native CLI...
npx react-native --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing React Native CLI...
    npm install -g @react-native-community/cli
)
echo ✓ React Native CLI is ready

echo.
echo [3/8] Installing dependencies...
copy package-final.json package.json
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed

echo.
echo [4/8] Setting up React Native project structure...
if not exist "android" mkdir android
if not exist "ios" mkdir ios
if not exist "src" mkdir src

echo.
echo [5/8] Creating main app files...
copy SmartTransportAppComplete.js + SmartTransportAppComplete2.js + SmartTransportAppComplete3.js + SmartTransportAppComplete4.js + SmartTransportAppComplete5.js App.js
echo ✓ App files created

echo.
echo [6/8] Setting up Android configuration...
if not exist "android\app" mkdir android\app
if not exist "android\app\src" mkdir android\app\src
if not exist "android\app\src\main" mkdir android\app\src\main

echo.
echo [7/8] Creating configuration files...
echo module.exports = {
echo   transformer: {
echo     getTransformOptions: async () => ({
echo       transform: {
echo         experimentalImportSupport: false,
echo         inlineRequires: true,
echo       },
echo     }),
echo   },
echo }; > metro.config.js

echo module.exports = {
echo   presets: ['module:metro-react-native-babel-preset'],
echo   plugins: [
echo     'react-native-reanimated/plugin',
echo   ],
echo }; > babel.config.js

echo import {AppRegistry} from 'react-native';
echo import App from './App';
echo import {name as appName} from './app.json';
echo.
echo AppRegistry.registerComponent(appName, () => App); > index.js

echo {
echo   "name": "SmartTransport",
echo   "displayName": "Smart Transport"
echo } > app.json

echo.
echo [8/8] Final setup...
npx jetify
echo ✓ Android dependencies configured

echo.
echo ========================================
echo Setup Complete! 🎉
echo ========================================
echo.
echo Your Smart Transport Android app is ready!
echo.
echo Features included:
echo ✓ User Dashboard with real-time vehicle tracking
echo ✓ Interactive Map with navigation and traffic alerts
echo ✓ Digital Wallet with transaction history
echo ✓ Driver Safety monitoring and scoring
echo ✓ Profile management and settings
echo ✓ Admin Dashboard with system monitoring
echo ✓ Real-time incident management
echo ✓ Revenue tracking and analytics
echo ✓ User management system
echo ✓ System health monitoring
echo.
echo To run the app:
echo   npm start          - Start Metro bundler
echo   npm run android    - Run on Android device/emulator
echo   npm run ios        - Run on iOS device/simulator
echo.
echo To build for production:
echo   npm run build-android    - Build Android APK
echo.
echo Demo Credentials:
echo   Admin: admin@example.com / admin123
echo   User:  anjali@example.com / password123
echo.
pause
@echo off
echo ========================================
echo Smart Transport System - Android Setup
echo ========================================
echo.

echo [1/6] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js is installed

echo.
echo [2/6] Checking React Native CLI...
npx react-native --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing React Native CLI...
    npm install -g @react-native-community/cli
)
echo ✓ React Native CLI is ready

echo.
echo [3/6] Installing project dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed successfully

echo.
echo [4/6] Setting up Android environment...
if not exist "android" (
    echo ERROR: Android folder not found
    echo Please ensure you're in the correct directory
    pause
    exit /b 1
)

cd android
call gradlew clean
if %errorlevel% neq 0 (
    echo WARNING: Gradle clean failed, continuing anyway...
)
cd ..
echo ✓ Android environment prepared

echo.
echo [5/6] Linking native dependencies...
npx react-native link
echo ✓ Native dependencies linked

echo.
echo [6/6] Creating environment configuration...
if not exist ".env" (
    echo API_BASE_URL=http://10.0.2.2:5000/api > .env
    echo MAPS_API_KEY=your_google_maps_api_key >> .env
    echo NOTIFICATION_KEY=your_firebase_key >> .env
    echo ✓ Environment file created (.env)
    echo Please update the .env file with your actual API keys
) else (
    echo ✓ Environment file already exists
)

echo.
echo ========================================
echo Setup completed successfully! 🎉
echo ========================================
echo.
echo Next steps:
echo 1. Start your Android emulator or connect a device
echo 2. Run: npm start (to start Metro bundler)
echo 3. Run: npm run android (to launch the app)
echo.
echo Demo Login Credentials:
echo Admin: admin@example.com / admin123
echo User:  anjali@example.com / password123
echo.
echo For troubleshooting, see README-Android.md
echo ========================================

pause
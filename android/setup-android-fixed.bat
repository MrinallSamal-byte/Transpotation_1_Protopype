@echo off
echo Setting up Smart Transport Android App - Fixed Version...

echo.
echo Step 1: Cleaning previous installations...
call npm cache clean --force
if exist node_modules rmdir /s /q node_modules

echo.
echo Step 2: Installing dependencies...
call npm install

echo.
echo Step 3: Cleaning Android build...
cd android
if exist .gradle rmdir /s /q .gradle
call gradlew clean
cd ..

echo.
echo Step 4: Linking native dependencies...
call npx react-native link

echo.
echo Step 5: Starting Metro bundler...
start "Metro" cmd /k "npx react-native start --reset-cache"

echo.
echo Step 6: Building and running the app...
timeout /t 10
call npx react-native run-android

echo.
echo Setup complete! The app should now be running on your Android device/emulator.
echo.
echo Fixed Features:
echo - Simplified, stable architecture
echo - Proper Android 11+ compatibility
echo - Essential navigation and UI
echo - Offline functionality with demo data
echo - Proper error handling
echo - Clean build configuration
echo.
echo Demo credentials:
echo User: anjali@example.com / password123
echo Admin: admin@example.com / admin123
echo.
pause
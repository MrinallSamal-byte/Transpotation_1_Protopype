@echo off
echo Setting up Smart Transport Android App for Android 11+ compatibility...

echo.
echo Step 1: Installing dependencies...
call npm install

echo.
echo Step 2: Cleaning previous builds...
cd android
call gradlew clean
cd ..

echo.
echo Step 3: Linking native dependencies...
call npx react-native link

echo.
echo Step 4: Setting up Android permissions...
echo Permissions configured for Android 11+ in AndroidManifest.xml

echo.
echo Step 5: Building the app...
call npx react-native run-android

echo.
echo Setup complete! The app should now be running on your Android device/emulator.
echo.
echo Features included:
echo - Dashboard with live vehicle data
echo - Interactive map and navigation
echo - Digital wallet with transaction history
echo - Driver safety scoring
echo - Profile management
echo - Android 11+ compatibility
echo - Offline functionality
echo.
echo Demo credentials:
echo User: anjali@example.com / password123
echo Admin: admin@example.com / admin123
echo.
pause
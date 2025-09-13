@echo off
echo Starting Smart Transport System...
echo.
echo Building the application...
call npm run build
echo.
echo Starting the server...
echo.
echo The application will be available at: http://localhost:5001
echo.
echo Demo Credentials:
echo Admin: admin@example.com / admin123
echo User: anjali@example.com / password123
echo.
node server/index.js
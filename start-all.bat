@echo off
echo ========================================
echo Starting EcoBazzer Full Stack Application
echo ========================================
echo.
echo Starting Backend (Spring Boot)...
start "EcoBazzer Backend" cmd /k start-backend.bat
echo.
timeout /t 5 /nobreak >nul
echo Starting Frontend (React)...
start "EcoBazzer Frontend" cmd /k start-frontend.bat
echo.
echo ========================================
echo Both servers are starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo ========================================

@echo off
echo Starting EcoBazzer Frontend...
echo.
cd ecobazzer-frontend
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)
echo.
echo Starting React development server...
call npm start

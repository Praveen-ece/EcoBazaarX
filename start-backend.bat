@echo off
echo Starting EcoBazzer Backend...
echo.
call mvnw.cmd clean install -DskipTests
if %errorlevel% neq 0 (
    echo Build failed! Please check the errors above.
    pause
    exit /b %errorlevel%
)
echo.
echo Starting Spring Boot application...
call mvnw.cmd spring-boot:run

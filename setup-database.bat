@echo off
echo ========================================
echo EcoBazzer Database Setup
echo ========================================
echo.
echo This will create the ecobazzer_db database
echo and initialize it with the schema.
echo.
echo MySQL Password: Prav@1234
echo.
pause
echo.
echo Running database schema...
mysql -u root -pPrav@1234 < database_schema.sql
if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo Database setup completed successfully!
    echo ========================================
    echo.
    echo Default admin account created:
    echo Username: admin
    echo Password: admin123
    echo.
) else (
    echo.
    echo ========================================
    echo Database setup failed!
    echo ========================================
    echo Please check:
    echo 1. MySQL is running
    echo 2. MySQL password is correct
    echo 3. MySQL bin directory is in PATH
    echo.
)
pause

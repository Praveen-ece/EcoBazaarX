# EcoBazzer - Quick Setup Guide

## Prerequisites
- Java 17 or higher
- Node.js and npm
- MySQL Server
- Maven (or use included mvnw.cmd)

## Quick Start (Automated)

### 1. Setup Database
Double-click: `setup-database.bat`

This will:
- Create the `ecobazzer_db` database
- Create all required tables
- Insert default admin user (username: admin, password: admin123)

### 2. Start Application
Double-click: `start-all.bat`

This will:
- Build and start the Spring Boot backend on http://localhost:8080
- Install dependencies and start React frontend on http://localhost:3000

## Manual Setup

### 1. Database Setup
```cmd
mysql -u root -pPrav@1234 < database_schema.sql
```

### 2. Backend Setup
```cmd
mvnw.cmd clean install
mvnw.cmd spring-boot:run
```

### 3. Frontend Setup
```cmd
cd ecobazzer-frontend
npm install
npm start
```

## Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:8080

## Default Credentials

- Admin Username: `admin`
- Admin Password: `admin123`

## Email Configuration (Optional)

For password reset functionality, update `src/main/resources/application.properties`:

```properties
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
```

For Gmail, generate an app-specific password from your Google Account settings.

## Troubleshooting

### MySQL Connection Issues
- Ensure MySQL is running
- Verify password in `application.properties` matches your MySQL root password
- Check if port 3306 is available

### Backend Build Issues
- Ensure Java 17+ is installed: `java -version`
- Clear Maven cache: `mvnw.cmd clean`

### Frontend Issues
- Clear node_modules: `rmdir /s /q node_modules` then `npm install`
- Clear npm cache: `npm cache clean --force`

## Project Structure

```
EcobazzerInfo/
├── src/                          # Backend source code
│   └── main/
│       ├── java/com/ecobazzer/  # Java packages
│       └── resources/            # Configuration files
├── ecobazzer-frontend/          # React frontend
│   └── src/                     # Frontend source code
├── database_schema.sql          # Database schema
├── setup-database.bat           # Database setup script
├── start-all.bat               # Start both servers
├── start-backend.bat           # Start backend only
├── start-frontend.bat          # Start frontend only
└── pom.xml                     # Maven configuration
```

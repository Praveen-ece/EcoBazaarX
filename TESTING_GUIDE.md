# Testing Guide for Ecobazzer Online Shopping Platform

## Prerequisites
- Java 17 or higher
- Node.js and npm
- MySQL database server
- A code editor (VSCode, IntelliJ, etc.)

## Backend Setup

1. **Database Setup**
   - Install MySQL server
   - Update `application.properties` with your MySQL credentials
   - The database schema will be automatically created by Spring Boot using JPA/Hibernate
   - Initial data (admin user) will be populated from `data.sql`

2. **Build and Run Backend**
   - Navigate to the backend project directory: `cd c:\Users\deepak\OneDrive\Desktop\EcobazzerInfo`
   - Build the project: `mvn clean install`
   - Run the application: `mvn spring-boot:run`

## Frontend Setup

1. **Install Dependencies**
   - Navigate to the frontend directory: `cd c:\Users\deepak\OneDrive\Desktop\EcobazzerInfo\ecobazzer-frontend`
   - Install dependencies: `npm install`

2. **Run the Application**
   - Start the React app: `npm start`
   - The application will run on `http://localhost:3000`

## Testing Authentication Flows

### 1. User Registration
- Go to `http://localhost:3000/register/user`
- Fill in the registration form (username, email, password)
- Submit the form
- Verify successful registration message

### 2. Seller Registration
- Go to `http://localhost:3000/register/seller`
- Fill in the registration form (username, email, password)
- Submit the form
- Verify successful registration message

### 3. Login
- Go to `http://localhost:3000/login`
- Enter valid credentials
- Verify successful login and redirection to dashboard

### 4. Forgot Password
- Go to `http://localhost:3000/forgot-password`
- Enter a registered email address
- Verify that a password reset email is sent
- Check the email for the reset link

### 5. Reset Password
- Click the reset link in the email
- Or go to `http://localhost:3000/reset-password?token=YOUR_TOKEN`
- Enter new password and confirm
- Verify successful password reset

### 6. Admin Access
- Use the default admin credentials: 
  - Username: `admin`
  - Password: `admin123`
- Access the admin endpoint at `http://localhost:8080/api/auth/admin`

## API Endpoints

### Authentication
- POST `/api/auth/register/user` - Register a new user
- POST `/api/auth/register/seller` - Register a new seller
- POST `/api/auth/login` - Authenticate user
- POST `/api/auth/forgot-password` - Request password reset
- POST `/api/auth/reset-password` - Reset password
- GET `/api/auth/admin` - Admin protected endpoint

## Troubleshooting

1. **Database Connection Issues**
   - Ensure MySQL server is running
   - Verify credentials in `application.properties`
   - Check if the database `ecobazzer_db` exists

2. **Frontend Cannot Connect to Backend**
   - Ensure backend is running on `http://localhost:8080`
   - Check CORS settings in Spring Boot application
   - Verify network connectivity

3. **Email Service Issues**
   - Ensure SMTP settings are configured in `application.properties`
   - Use app-specific passwords for Gmail
   - Enable "Less secure app access" or use OAuth

## Security Notes

- Passwords are encrypted using BCrypt
- JWT tokens are used for authentication
- Password reset tokens expire after 24 hours
- The default admin password should be changed in production
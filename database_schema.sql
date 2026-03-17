-- EcoBazzer Database Schema
-- Drop database if exists and create fresh
DROP DATABASE IF EXISTS ecobazzer_db;
CREATE DATABASE ecobazzer_db;
USE ecobazzer_db;

-- Users table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    enabled BOOLEAN DEFAULT TRUE,
    INDEX idx_username (username),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Password reset tokens table
CREATE TABLE password_reset_tokens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    token VARCHAR(255) NOT NULL UNIQUE,
    user_id BIGINT NOT NULL,
    expiry_date DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_token (token)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin user
-- Username: admin, Password: admin123 (BCrypt encoded)
INSERT INTO users (username, email, password, role, enabled) VALUES 
('admin', 'admin@ecobazzer.com', '$2a$10$/jmSXP2uSUc8xW5Ynw7/.ezdZE0Np.zt43o3qebEO.YHPRMlmqFG6', 'ADMIN', TRUE);

-- Display success message
SELECT 'Database schema created successfully!' AS Status;
SELECT 'Default admin user created - Username: admin, Password: admin123' AS Info;

-- Data initialization script for Ecobazzer Online Shopping Platform
-- This file will be executed by Spring Boot to initialize default data

-- Insert admin user (username: admin, password: admin123)
-- Note: The password is encoded using BCrypt with strength 10
INSERT IGNORE INTO users (username, email, password, role, enabled) VALUES 
('admin', 'admin@ecobazzer.com', '$2a$10$3P0UQjCGWU.ZfDuotpxjxO48YsnkAPkRSd9VLUFpXcavAIfxlRuYu', 'ADMIN', TRUE);
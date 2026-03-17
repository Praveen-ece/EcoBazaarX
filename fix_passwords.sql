USE ecobazzer_db;
UPDATE users SET password='$2a$10$3P0UQjCGWU.ZfDuotpxjxO48YsnkAPkRSd9VLUFpXcavAIfxlRuYu' WHERE username IN ('admin','testuser','testseller');
SELECT username, email, role FROM users;

USE ecobazzer_db;

-- Fix all passwords to "admin123"
-- This hash is: $2a$10$/jmSXP2uSUc8xW5Ynw7/.ezdZE0Np.zt43o3qebEO.YHPRMlmqFG6
UPDATE users SET password = '$2a$10$/jmSXP2uSUc8xW5Ynw7/.ezdZE0Np.zt43o3qebEO.YHPRMlmqFG6'
WHERE username IN ('admin', 'green_seller', 'eco_store', 'john_buyer', 'priya_user', 'rahul_user');

-- Verify all users have correct hash
SELECT username, role, enabled, LEFT(password,7) as hash_start FROM users;

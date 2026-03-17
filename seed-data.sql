-- ============================================
-- EcoBazzer Presentation Seed Data
-- Run this AFTER setup-database.bat
-- mysql -u root -pPrav@1234 ecobazzer_db < seed-data.sql
-- ============================================

USE ecobazzer_db;

-- ============================================
-- USERS (password for all = "admin123")
-- BCrypt hash of "admin123" - verified working
-- ============================================
INSERT IGNORE INTO users (username, email, password, role, enabled) VALUES
-- Sellers
('green_seller',  'green@ecobazzer.com',   '$2a$10$/jmSXP2uSUc8xW5Ynw7/.ezdZE0Np.zt43o3qebEO.YHPRMlmqFG6', 'SELLER', TRUE),
('eco_store',     'ecostore@ecobazzer.com','$2a$10$/jmSXP2uSUc8xW5Ynw7/.ezdZE0Np.zt43o3qebEO.YHPRMlmqFG6', 'SELLER', TRUE),
-- Users / Buyers
('john_buyer',    'john@example.com',      '$2a$10$/jmSXP2uSUc8xW5Ynw7/.ezdZE0Np.zt43o3qebEO.YHPRMlmqFG6', 'USER',   TRUE),
('priya_user',    'priya@example.com',     '$2a$10$/jmSXP2uSUc8xW5Ynw7/.ezdZE0Np.zt43o3qebEO.YHPRMlmqFG6', 'USER',   TRUE),
('rahul_user',    'rahul@example.com',     '$2a$10$/jmSXP2uSUc8xW5Ynw7/.ezdZE0Np.zt43o3qebEO.YHPRMlmqFG6', 'USER',   TRUE);

-- ============================================
-- PRODUCTS (linked to green_seller & eco_store)
-- ============================================
INSERT IGNORE INTO products (name, description, price, stock, category, image_url, seller_id, active, created_at) VALUES

-- green_seller products
('Bamboo Water Bottle',      'Eco-friendly reusable bamboo water bottle, 750ml. BPA-free and biodegradable.',         349.00, 120, 'Eco Products',  'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', (SELECT id FROM users WHERE username='green_seller'), TRUE, NOW()),
('Organic Cotton Tote Bag',  '100% organic cotton tote bag. Reusable, washable, and stylish for daily shopping.',      199.00, 200, 'Eco Products',  'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=400', (SELECT id FROM users WHERE username='green_seller'), TRUE, NOW()),
('Solar Lantern',            'Portable solar-powered LED lantern. Charges in 6 hours, lasts 8 hours.',                899.00,  45, 'Electronics',   'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', (SELECT id FROM users WHERE username='green_seller'), TRUE, NOW()),
('Recycled Notebook Set',    'Set of 3 notebooks made from 100% recycled paper. Ruled, plain, and dotted.',           249.00,  80, 'Books',         'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400', (SELECT id FROM users WHERE username='green_seller'), TRUE, NOW()),
('Neem Wood Comb',           'Handcrafted neem wood comb. Anti-static, anti-bacterial, gentle on scalp.',              89.00, 300, 'Home & Garden', 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400', (SELECT id FROM users WHERE username='green_seller'), TRUE, NOW()),

-- eco_store products
('Compost Bin (5L)',         'Compact kitchen compost bin with charcoal filter. Odour-free and easy to clean.',        599.00,  60, 'Home & Garden', 'https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=400', (SELECT id FROM users WHERE username='eco_store'), TRUE, NOW()),
('Beeswax Food Wraps (3pk)', 'Reusable beeswax food wraps, replace plastic cling film. Set of 3 sizes.',              379.00,  90, 'Eco Products',  'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400', (SELECT id FROM users WHERE username='eco_store'), TRUE, NOW()),
('Bamboo Toothbrush Set',    'Pack of 4 biodegradable bamboo toothbrushes with charcoal-infused bristles.',            149.00, 250, 'Eco Products',  'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400', (SELECT id FROM users WHERE username='eco_store'), TRUE, NOW()),
('Organic Green Tea (100g)', 'Premium Darjeeling organic green tea. No pesticides, hand-picked leaves.',               299.00, 150, 'Food',          'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', (SELECT id FROM users WHERE username='eco_store'), TRUE, NOW()),
('Hemp Yoga Mat',            'Non-slip yoga mat made from natural hemp and rubber. 6mm thick, 183cm long.',           1299.00,  30, 'Sports',        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400', (SELECT id FROM users WHERE username='eco_store'), TRUE, NOW()),
('Seed Starter Kit',         'Grow your own herbs! Kit includes 6 seed packets, pots, and organic soil.',             449.00,  70, 'Home & Garden', 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400', (SELECT id FROM users WHERE username='eco_store'), TRUE, NOW()),
('Recycled Glass Jar Set',   'Set of 5 airtight recycled glass storage jars. Perfect for pantry organisation.',        549.00,  55, 'Home & Garden', 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400', (SELECT id FROM users WHERE username='eco_store'), TRUE, NOW());

-- ============================================
-- ORDERS (various statuses for demo)
-- ============================================
INSERT IGNORE INTO orders (user_id, product_id, quantity, total_price, status, created_at) VALUES

-- john_buyer orders
((SELECT id FROM users WHERE username='john_buyer'),  (SELECT id FROM products WHERE name='Bamboo Water Bottle'),      2,  698.00, 'DELIVERED', DATE_SUB(NOW(), INTERVAL 10 DAY)),
((SELECT id FROM users WHERE username='john_buyer'),  (SELECT id FROM products WHERE name='Bamboo Toothbrush Set'),    1,  149.00, 'DELIVERED', DATE_SUB(NOW(), INTERVAL 8 DAY)),
((SELECT id FROM users WHERE username='john_buyer'),  (SELECT id FROM products WHERE name='Organic Green Tea (100g)'), 2,  598.00, 'SHIPPED',   DATE_SUB(NOW(), INTERVAL 3 DAY)),
((SELECT id FROM users WHERE username='john_buyer'),  (SELECT id FROM products WHERE name='Hemp Yoga Mat'),            1, 1299.00, 'CONFIRMED', DATE_SUB(NOW(), INTERVAL 1 DAY)),
((SELECT id FROM users WHERE username='john_buyer'),  (SELECT id FROM products WHERE name='Seed Starter Kit'),         1,  449.00, 'PENDING',   NOW()),

-- priya_user orders
((SELECT id FROM users WHERE username='priya_user'),  (SELECT id FROM products WHERE name='Organic Cotton Tote Bag'),  3,  597.00, 'DELIVERED', DATE_SUB(NOW(), INTERVAL 15 DAY)),
((SELECT id FROM users WHERE username='priya_user'),  (SELECT id FROM products WHERE name='Beeswax Food Wraps (3pk)'), 2,  758.00, 'DELIVERED', DATE_SUB(NOW(), INTERVAL 7 DAY)),
((SELECT id FROM users WHERE username='priya_user'),  (SELECT id FROM products WHERE name='Compost Bin (5L)'),         1,  599.00, 'SHIPPED',   DATE_SUB(NOW(), INTERVAL 2 DAY)),
((SELECT id FROM users WHERE username='priya_user'),  (SELECT id FROM products WHERE name='Recycled Notebook Set'),    2,  498.00, 'PENDING',   NOW()),

-- rahul_user orders
((SELECT id FROM users WHERE username='rahul_user'),  (SELECT id FROM products WHERE name='Solar Lantern'),            1,  899.00, 'DELIVERED', DATE_SUB(NOW(), INTERVAL 12 DAY)),
((SELECT id FROM users WHERE username='rahul_user'),  (SELECT id FROM products WHERE name='Neem Wood Comb'),           4,  356.00, 'CONFIRMED', DATE_SUB(NOW(), INTERVAL 4 DAY)),
((SELECT id FROM users WHERE username='rahul_user'),  (SELECT id FROM products WHERE name='Recycled Glass Jar Set'),   1,  549.00, 'PENDING',   NOW());

-- ============================================
-- Summary
-- ============================================
SELECT CONCAT('Users: ', COUNT(*)) AS Summary FROM users;
SELECT CONCAT('Products: ', COUNT(*)) AS Summary FROM products;
SELECT CONCAT('Orders: ', COUNT(*)) AS Summary FROM orders;

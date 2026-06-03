-- Create database
CREATE DATABASE online_food_ordering_db;
create database food;
-- Tables
CREATE TABLE customers (
    customer_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15) NOT NULL UNIQUE,
    address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE restaurants (
    restaurant_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15) NOT NULL UNIQUE,
    address TEXT NOT NULL,
    cuisine_type VARCHAR(50) NOT NULL,
    rating NUMERIC(2,1) DEFAULT 0.0
);

CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(50) NOT NULL UNIQUE,
    restaurant_id INT NOT NULL,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id)
);

CREATE TABLE menu_items (
    item_id SERIAL PRIMARY KEY,
    item_name VARCHAR(100) NOT NULL,
    description TEXT,
    price NUMERIC(8,2) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    category_id INT NOT NULL,
    restaurant_id INT NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories(category_id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id)
);

CREATE TABLE delivery_agents (
    agent_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    phone VARCHAR(15) NOT NULL UNIQUE,
    is_available BOOLEAN DEFAULT TRUE
);

CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL,
    restaurant_id INT NOT NULL,
    agent_id INT,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    total_amount NUMERIC(10,2) NOT NULL,
    delivery_address TEXT NOT NULL,
    placed_at TIMESTAMP DEFAULT NOW(),
    delivered_at TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id),
    FOREIGN KEY (agent_id) REFERENCES delivery_agents(agent_id)
);

CREATE TABLE order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price NUMERIC(8,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id)
);

CREATE TABLE payments (
    payment_id SERIAL PRIMARY KEY,
    order_id INT NOT NULL UNIQUE,
    payment_method VARCHAR(30) NOT NULL,
    payment_status VARCHAR(20) NOT NULL DEFAULT 'pending',
    amount NUMERIC(10,2) NOT NULL,
    paid_at TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);

CREATE TABLE reviews (
    review_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL,
    restaurant_id INT NOT NULL,
    order_id INT NOT NULL UNIQUE,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    reviewed_at TIMESTAMP DEFAULT NOW(),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id),
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);

-- INSERT customers
INSERT INTO customers (first_name, last_name, email, phone, address) VALUES
('John', 'Doe', 'john.doe@gmail.com', '9876543210', '12 Main St, Chennai'),
('Jane', 'Smith', 'jane.smith@gmail.com', '9876543211', '45 Park Ave, Chennai'),
('Mike', 'Brown', 'mike.brown@gmail.com', '9876543212', '78 Lake Rd, Bangalore'),
('Sara', 'Davis', 'sara.davis@gmail.com', '9876543213', '90 Hill St, Mumbai'),
('Tom', 'Wilson', 'tom.wilson@gmail.com', '9876543214', '33 Beach Rd, Hyderabad');

-- INSERT restaurants
INSERT INTO restaurants (name, email, phone, address, cuisine_type, rating) VALUES
('Spice Garden', 'spice@garden.com', '9444000001', '5 Anna Salai, Chennai', 'Indian', 4.5),
('Pizza Palace', 'info@pizzapalace.com', '9444000002', '10 MG Road, Bangalore', 'Italian', 4.2),
('Dragon Wok', 'hello@dragonwok.com', '9444000003', '22 Bandra, Mumbai', 'Chinese', 4.0);

-- INSERT categories
INSERT INTO categories (category_name, restaurant_id) VALUES
('Starters', 1),
('Main Course', 1),
('Pizzas', 2),
('Pasta', 2),
('Noodles', 3),
('Rice', 3);

-- INSERT menu_items
INSERT INTO menu_items (item_name, description, price, is_available, category_id, restaurant_id) VALUES
('Paneer Tikka', 'Grilled paneer with spices', 180.00, TRUE, 1, 1),
('Butter Chicken', 'Creamy tomato chicken curry', 320.00, TRUE, 2, 1),
('Dal Makhani', 'Slow cooked black lentils', 220.00, TRUE, 2, 1),
('Margherita Pizza', 'Classic tomato and cheese', 350.00, TRUE, 3, 2),
('Pepperoni Pizza', 'Spicy pepperoni with cheese', 420.00, TRUE, 3, 2),
('Penne Arrabbiata', 'Penne in spicy tomato sauce', 280.00, TRUE, 4, 2),
('Veg Hakka Noodles', 'Stir fried noodles', 200.00, TRUE, 5, 3),
('Chicken Fried Rice', 'Wok tossed fried rice', 250.00, TRUE, 6, 3);

-- INSERT delivery_agents
INSERT INTO delivery_agents (first_name, last_name, phone, is_available) VALUES
('Raj', 'Kumar', '9000000001', TRUE),
('Priya', 'Nair', '9000000002', TRUE),
('Arjun', 'Mehta', '9000000003', FALSE);

-- INSERT orders
INSERT INTO orders (customer_id, restaurant_id, agent_id, status, total_amount, delivery_address, placed_at, delivered_at) VALUES
(1, 1, 1, 'delivered', 500.00, '12 Main St, Chennai', '2024-06-01 12:00:00', '2024-06-01 12:45:00'),
(2, 2, 2, 'delivered', 770.00, '45 Park Ave, Chennai', '2024-06-02 13:00:00', '2024-06-02 13:50:00'),
(3, 3, 1, 'delivered', 450.00, '78 Lake Rd, Bangalore', '2024-06-03 14:00:00', '2024-06-03 14:40:00'),
(4, 1, 2, 'out_for_delivery', 540.00, '90 Hill St, Mumbai', '2024-06-04 15:00:00', NULL),
(5, 2, NULL, 'pending', 350.00, '33 Beach Rd, Hyderabad', '2024-06-05 16:00:00', NULL);

-- INSERT order_items
INSERT INTO order_items (order_id, item_id, quantity, unit_price) VALUES
(1, 1, 1, 180.00),
(1, 2, 1, 320.00),
(2, 4, 1, 350.00),
(2, 5, 1, 420.00),
(3, 7, 1, 200.00),
(3, 8, 1, 250.00),
(4, 2, 1, 320.00),
(4, 3, 1, 220.00),
(5, 4, 1, 350.00);

-- INSERT payments
INSERT INTO payments (order_id, payment_method, payment_status, amount, paid_at) VALUES
(1, 'UPI', 'completed', 500.00, '2024-06-01 12:01:00'),
(2, 'Credit Card', 'completed', 770.00, '2024-06-02 13:01:00'),
(3, 'Cash on Delivery', 'completed', 450.00, '2024-06-03 14:41:00'),
(4, 'UPI', 'completed', 540.00, '2024-06-04 15:01:00'),
(5, 'Debit Card', 'pending', 350.00, NULL);

-- INSERT reviews
INSERT INTO reviews (customer_id, restaurant_id, order_id, rating, comment) VALUES
(1, 1, 1, 5, 'Amazing food and quick delivery!'),
(2, 2, 2, 4, 'Pizza was great, slightly delayed.'),
(3, 3, 3, 4, 'Good noodles, will order again.');

-- UPDATE statements
UPDATE customers SET phone = '9111111111' WHERE customer_id = 1;
UPDATE menu_items SET price = 399.00 WHERE item_id = 5;
UPDATE orders SET status = 'delivered', delivered_at = NOW() WHERE order_id = 4;
UPDATE payments SET payment_status = 'completed', paid_at = NOW() WHERE order_id = 5;
UPDATE delivery_agents SET is_available = TRUE WHERE agent_id = 3;

-- DELETE statements
DELETE FROM reviews WHERE review_id = 3;
DELETE FROM order_items WHERE order_id = 5;
DELETE FROM payments WHERE order_id = 5;
DELETE FROM orders WHERE order_id = 5;
DELETE FROM customers WHERE customer_id = 5;

-- SELECT: View all customers
SELECT * FROM customers;

-- SELECT: View all restaurants
SELECT * FROM restaurants;

-- SELECT: View all menu items
SELECT * FROM menu_items;

-- SELECT: View all orders
SELECT * FROM orders;

-- SELECT: Order details with customer and restaurant
SELECT
    o.order_id,
    c.first_name || ' ' || c.last_name AS customer_name,
    r.name AS restaurant_name,
    o.status,
    o.total_amount,
    o.placed_at
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN restaurants r ON o.restaurant_id = r.restaurant_id
ORDER BY o.placed_at;

-- SELECT: Order items with menu details
SELECT
    oi.order_id,
    m.item_name,
    oi.quantity,
    oi.unit_price,
    (oi.quantity * oi.unit_price) AS subtotal
FROM order_items oi
JOIN menu_items m ON oi.item_id = m.item_id
ORDER BY oi.order_id;

-- SELECT: Payment summary
SELECT
    p.payment_id,
    o.order_id,
    c.first_name || ' ' || c.last_name AS customer_name,
    p.payment_method,
    p.payment_status,
    p.amount
FROM payments p
JOIN orders o ON p.order_id = o.order_id
JOIN customers c ON o.customer_id = c.customer_id;

-- SELECT: Reviews with customer and restaurant
SELECT
    rv.review_id,
    c.first_name || ' ' || c.last_name AS customer_name,
    r.name AS restaurant_name,
    rv.rating,
    rv.comment
FROM reviews rv
JOIN customers c ON rv.customer_id = c.customer_id
JOIN restaurants r ON rv.restaurant_id = r.restaurant_id;

-- SELECT: Total orders per restaurant
SELECT
    r.name AS restaurant_name,
    COUNT(o.order_id) AS total_orders,
    SUM(o.total_amount) AS total_revenue
FROM restaurants r
LEFT JOIN orders o ON r.restaurant_id = o.restaurant_id
GROUP BY r.restaurant_id, r.name
ORDER BY total_revenue DESC;

-- SELECT: Most ordered items
SELECT
    m.item_name,
    r.name AS restaurant_name,
    SUM(oi.quantity) AS total_ordered
FROM order_items oi
JOIN menu_items m ON oi.item_id = m.item_id
JOIN restaurants r ON m.restaurant_id = r.restaurant_id
GROUP BY m.item_id, m.item_name, r.name
ORDER BY total_ordered DESC;

-- SilliCat Cafe MySQL Database Schema & Seed Data

CREATE DATABASE IF NOT EXISTS sillicat_cafe_db;
USE sillicat_cafe_db;

-- 1. Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  icon VARCHAR(50) DEFAULT 'coffee',
  description VARCHAR(255)
);

-- 2. Menu Items Table
CREATE TABLE IF NOT EXISTS menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  is_available BOOLEAN DEFAULT TRUE,
  dietary_tags VARCHAR(255) DEFAULT '', -- e.g. "Vegan,Gluten-Free"
  prep_time_mins INT DEFAULT 5,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- 3. Customers Table
CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_number VARCHAR(50) NOT NULL UNIQUE,
  customer_id INT NOT NULL,
  customer_name VARCHAR(150) NOT NULL,
  customer_phone VARCHAR(50) NOT NULL,
  table_number VARCHAR(50) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  tax DECIMAL(10, 2) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status ENUM('Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled') DEFAULT 'Pending',
  payment_status VARCHAR(50) DEFAULT 'Paid at Counter',
  special_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- 5. Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  menu_item_id INT NOT NULL,
  item_name VARCHAR(150) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  customization VARCHAR(255) DEFAULT '',
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- SEED DATA
INSERT IGNORE INTO categories (id, name, slug, icon, description) VALUES
(1, 'Espresso & Hot Coffee', 'coffee', 'Coffee', 'Artisanal single-origin brews & rich espresso beverages'),
(2, 'Cold Brews & Iced Teas', 'cold-drinks', 'GlassWater', 'Chilled iced coffees, cold brews & refreshing teas'),
(3, 'Fresh Bakery & Pastries', 'bakery', 'Croissant', 'Oven-fresh croissants, muffins, & artisanal pastries'),
(4, 'Gourmet Sandwiches', 'sandwiches', 'Utensils', 'Fresh toasted paninis & healthy breakfast bagels');

INSERT IGNORE INTO menu_items (id, category_id, name, description, price, image_url, is_available, dietary_tags, prep_time_mins) VALUES
(1, 1, 'Artisan Vanilla Latte', 'Espresso layered with velvety steamed milk and Madagascar vanilla bean syrup.', 480.00, 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80', 1, 'Bestseller,Dairy Free Option', 4),
(2, 1, 'Double Shot Espresso', 'Rich, concentrated double espresso shot crafted from Ethiopian beans.', 320.00, 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80', 1, 'Vegan,Gluten-Free', 2),
(3, 1, 'Caramel Macchiato', 'Freshly steamed milk with vanilla, marked with espresso and drizzled with buttery caramel.', 520.00, 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80', 1, 'Bestseller', 5),
(4, 1, 'Flat White', 'Micro-foamed steamed milk poured over a rich double ristretto espresso shot.', 450.00, 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80', 1, '', 4),
(5, 2, 'Signature Nitro Cold Brew', 'Steeped for 20 hours, infused with nitrogen for a silky sweet texture and creamy head.', 550.00, 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80', 1, 'Bestseller,Vegan', 3),
(6, 2, 'Iced Matcha Green Tea Latte', 'Premium Japanese Uji matcha whisked with oat milk and served over ice.', 580.00, 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80', 1, 'Vegan,Superfood', 4),
(7, 2, 'Berry Hibiscus Iced Tea', 'Refreshing herbal hibiscus infusion with sweet berry puree and fresh mint.', 420.00, 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80', 1, 'Vegan,Gluten-Free', 3),
(8, 3, 'French Butter Croissant', 'Flaky, multi-layered classic croissant baked fresh daily with AOP French butter.', 390.00, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80', 1, 'Bestseller', 2),
(9, 3, 'Almond Chocolate Pain au Chocolat', 'Golden puff pastry filled with Belgian dark chocolate and roasted almond flakes.', 460.00, 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=600&q=80', 1, '', 2),
(10, 3, 'Wild Blueberry Muffin', 'Moist vanilla muffin bursting with fresh wild blueberries and a cinnamon crumble top.', 380.00, 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80', 1, '', 2),
(11, 3, 'Vegan Avocado Brownie', 'Fudgy dark chocolate brownie made naturally with Hass avocado and sea salt.', 420.00, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', 1, 'Vegan,Gluten-Free', 2),
(12, 4, 'Smoked Turkey & Avocado Panini', 'Smoked turkey breast, sliced avocado, swiss cheese, and pesto mayo on rustic sourdough.', 890.00, 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', 1, 'Bestseller', 8),
(13, 4, 'Caprese Mozzarella Bagel', 'Fresh mozzarella, vine tomatoes, fresh basil, and balsamic reduction on a toasted sesame bagel.', 780.00, 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', 1, 'Vegetarian', 6);

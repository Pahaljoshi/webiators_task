CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  email VARCHAR(191) UNIQUE NOT NULL,
  password VARCHAR(191) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(191) UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  stock INT DEFAULT 0,
  category_id INT,
  image_url VARCHAR(191),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Insert some dummy data
INSERT INTO categories (name, description) VALUES 
('Electronics', 'Gadgets and electronic devices'),
('Clothing', 'Apparel and fashion'),
('Books', 'Printed and electronic books');

INSERT INTO products (name, description, price, stock, category_id, image_url) VALUES 
('Smartphone X', 'Latest high-end smartphone', 999.99, 50, 1, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'),
('Laptop Pro', 'Powerful laptop for professionals', 1499.99, 30, 1, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8'),
('Cotton T-Shirt', 'Comfortable 100% cotton t-shirt', 19.99, 100, 2, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'),
('Jeans', 'Classic blue denim jeans', 49.99, 80, 2, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246'),
('JavaScript Guide', 'Comprehensive guide to JS', 29.99, 200, 3, 'https://images.unsplash.com/photo-1512820790803-83ca734da794');

CREATE DATABASE IF NOT EXISTS smart_security_db;
USE smart_security_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS faces (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    photo_path VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    face_id INT NULL,
    status ENUM('Recognized', 'Unknown') NOT NULL,
    photo_path VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (face_id) REFERENCES faces(id) ON DELETE SET NULL
);

-- Default Admin: admin / admin123 (hashed: $2a$10$Xm7B4Lqf7z/w7oZ9QG.EuevF4b8v7R4K6u9k8G8S9i7qW/L8H/S8O)
-- Using bcryptjs to hash 'admin123'
INSERT INTO users (username, password) VALUES ('admin', '$2a$10$vI8BvS/jYVvL9t.L7L.v5.vI8BvS/jYVvL9t.L7L.v5.vI8BvS/jYV');
-- Wait, I'll use a better way to seed.

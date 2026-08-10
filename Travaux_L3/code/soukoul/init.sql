-- Initialisation de la base de données Soukoul
CREATE DATABASE IF NOT EXISTS soukoul_dev;
USE soukoul_dev;

-- Table des utilisateurs
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    role ENUM('STUDENT', 'TEACHER', 'ADMIN') DEFAULT 'STUDENT',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des classes
CREATE TABLE classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    teacher_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertion de données de test
INSERT INTO users (email, hashed_password, first_name, last_name, role) VALUES
('admin@soukoul.com', '$2b$12$hashedpassword', 'Admin', 'User', 'ADMIN'),
('teacher@school.com', '$2b$12$hashedpassword', 'Marie', 'Dupont', 'TEACHER');

INSERT INTO classes (name, description, teacher_id) VALUES
('Mathématiques Terminale', 'Cours de mathématiques niveau terminale', 2),
('Histoire Première', 'Histoire de France première', 2);
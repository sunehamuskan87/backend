-- CREATE DATABASE student_management;
-- USE student_management;
-- SHOW DATABASES;

-- CREATE TABLE roles (
--     role_id INT AUTO_INCREMENT PRIMARY KEY,
--     role_name VARCHAR(50) NOT NULL UNIQUE
-- );

-- INSERT INTO roles (role_name)
-- VALUES
-- ('Admin'),
-- ('Teacher'),
-- ('Student')

-- SELECT * FROM roles;

-- CREATE TABLE users (
--     user_id INT AUTO_INCREMENT PRIMARY KEY,
--     full_name VARCHAR(100) NOT NULL,
--     email VARCHAR(100) NOT NULL UNIQUE,
--     password_hash VARCHAR(255) NOT NULL,
--     role_id INT NOT NULL,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     FOREIGN KEY (role_id)
--     REFERENCES roles(role_id) 
-- )

-- CREATE TABLE students (
--     student_id INT AUTO_INCREMENT PRIMARY KEY,
--     user_id INT NOT NULL UNIQUE,
--     enrollment_number VARCHAR(50) NOT NULL UNIQUE,
--     phone VARCHAR(15),
--     course VARCHAR(100) NOT NULL,
--     enrollment_date DATE NOT NULL,
--     address VARCHAR(255),
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     FOREIGN KEY (user_id)
--     REFERENCES users(user_id)
--     ON DELETE CASCADE
-- )

SHOW TABLES;
DESCRIBE roles;
DESCRIBE users;
DESCRIBE students;


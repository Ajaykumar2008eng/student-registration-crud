CREATE DATABASE IF NOT EXISTS student_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE student_db;

CREATE TABLE IF NOT EXISTS students (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  full_name  VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  phone      VARCHAR(15)  NOT NULL,
  dob        DATE         NOT NULL,
  gender     ENUM('Male','Female','Other') NOT NULL,
  course     VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO students (full_name, email, phone, dob, gender, course) VALUES
('Arun Kumar',  'arun@example.com',  '9876543210', '2002-05-14', 'Male',   'B.Tech Computer Science'),
('Priya Sharma','priya@example.com', '9123456780', '2001-11-02', 'Female', 'BCA');

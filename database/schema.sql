-- Utsav: Event and Festive Management System (MySQL 8)
CREATE DATABASE utsav_db;
USE utsav_db;

CREATE TABLE Users (
  user_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('Admin','Organiser','Attendee') NOT NULL
);

CREATE TABLE Events (
  event_id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL,
  event_type VARCHAR(50),
  event_date DATE NOT NULL,
  venue VARCHAR(150),
  capacity INT NOT NULL CHECK (capacity > 0),
  budget DECIMAL(10,2),
  organiser_id INT,
  FOREIGN KEY (organiser_id) REFERENCES Users(user_id)
);

CREATE TABLE Registrations (
  reg_id INT PRIMARY KEY AUTO_INCREMENT,
  event_id INT NOT NULL,
  user_id INT NOT NULL,
  reg_date DATE DEFAULT (CURRENT_DATE),
  UNIQUE (event_id, user_id),
  FOREIGN KEY (event_id) REFERENCES Events(event_id),
  FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Vendors (
  vendor_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50),
  phone VARCHAR(15)
);

CREATE TABLE EventVendor (
  event_id INT,
  vendor_id INT,
  PRIMARY KEY (event_id, vendor_id),
  FOREIGN KEY (event_id) REFERENCES Events(event_id),
  FOREIGN KEY (vendor_id) REFERENCES Vendors(vendor_id)
);

CREATE TABLE Expenses (
  expense_id INT PRIMARY KEY AUTO_INCREMENT,
  event_id INT NOT NULL,
  category VARCHAR(50),
  amount DECIMAL(10,2) NOT NULL,
  expense_date DATE,
  FOREIGN KEY (event_id) REFERENCES Events(event_id)
);

CREATE TABLE Tasks (
  task_id INT PRIMARY KEY AUTO_INCREMENT,
  event_id INT NOT NULL,
  description VARCHAR(200),
  status ENUM('Pending','Completed') DEFAULT 'Pending',
  FOREIGN KEY (event_id) REFERENCES Events(event_id)
);

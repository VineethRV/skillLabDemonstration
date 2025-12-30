-- Database setup for React MySQL Integration
-- Run these queries in MySQL Workbench

CREATE DATABASE react_mysql;

USE react_mysql;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  usn VARCHAR(255)
);

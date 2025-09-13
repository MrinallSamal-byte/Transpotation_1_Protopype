const mysql = require('mysql2/promise');
require('dotenv').config();

async function createDatabase() {
  let connection;
  
  try {
    // Connect without database
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || ''
    });
    
    console.log('Connected to MySQL server');
    
    // Create database
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'smart_transport'}`);
    await connection.query(`USE ${process.env.DB_NAME || 'smart_transport'}`);
    
    // Users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') DEFAULT 'user',
        phone VARCHAR(20),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_role (role)
      )
    `);
    
    // Vehicles table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS vehicles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        name VARCHAR(255) NOT NULL,
        plate VARCHAR(50) UNIQUE NOT NULL,
        type ENUM('EV', 'ICE') NOT NULL,
        model VARCHAR(100),
        year INT,
        driver_score INT DEFAULT 85,
        wallet_balance DECIMAL(10,2) DEFAULT 1000.00,
        lat DECIMAL(10,6),
        lng DECIMAL(10,6),
        status ENUM('active', 'inactive', 'maintenance') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX idx_user_id (user_id),
        INDEX idx_plate (plate)
      )
    `);
    
    // Transactions table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        vehicle_id INT NOT NULL,
        type ENUM('toll', 'topup', 'fine', 'parking', 'fuel') NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        location VARCHAR(255),
        description TEXT,
        status ENUM('pending', 'completed', 'failed') DEFAULT 'completed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
        INDEX idx_vehicle_id (vehicle_id),
        INDEX idx_type (type)
      )
    `);
    
    // Incidents table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS incidents (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type VARCHAR(100) NOT NULL,
        location VARCHAR(255) NOT NULL,
        description TEXT,
        severity ENUM('Low', 'Medium', 'High', 'Critical') NOT NULL,
        status ENUM('Active', 'Dispatched', 'Resolved') DEFAULT 'Active',
        reported_by INT,
        assigned_to VARCHAR(100),
        lat DECIMAL(10,6),
        lng DECIMAL(10,6),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (reported_by) REFERENCES users(id) ON DELETE SET NULL,
        INDEX idx_status (status),
        INDEX idx_severity (severity)
      )
    `);
    
    // Routes table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS routes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        start_location VARCHAR(255) NOT NULL,
        end_location VARCHAR(255) NOT NULL,
        distance DECIMAL(8,2),
        estimated_time INT,
        toll_amount DECIMAL(8,2) DEFAULT 0.00,
        status ENUM('active', 'inactive', 'maintenance') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Traffic data table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS traffic_data (
        id INT AUTO_INCREMENT PRIMARY KEY,
        route_id INT,
        current_speed DECIMAL(5,2),
        congestion_level ENUM('low', 'medium', 'high') DEFAULT 'low',
        vehicle_count INT DEFAULT 0,
        recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE,
        INDEX idx_route_id (route_id)
      )
    `);
    
    // Charging stations table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS charging_stations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        location VARCHAR(255) NOT NULL,
        lat DECIMAL(10,6) NOT NULL,
        lng DECIMAL(10,6) NOT NULL,
        total_slots INT DEFAULT 4,
        available_slots INT DEFAULT 4,
        charging_rate DECIMAL(5,2),
        price_per_unit DECIMAL(6,2),
        status ENUM('active', 'inactive', 'maintenance') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Violations table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS violations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        vehicle_id INT NOT NULL,
        type VARCHAR(100) NOT NULL,
        location VARCHAR(255) NOT NULL,
        fine_amount DECIMAL(8,2) NOT NULL,
        status ENUM('pending', 'paid', 'disputed') DEFAULT 'pending',
        violation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        due_date TIMESTAMP,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
        INDEX idx_vehicle_id (vehicle_id),
        INDEX idx_status (status)
      )
    `);
    
    // Toll booths table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS toll_booths (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        location VARCHAR(255) NOT NULL,
        route_id INT,
        lat DECIMAL(10,6),
        lng DECIMAL(10,6),
        toll_rate_car DECIMAL(6,2) DEFAULT 50.00,
        toll_rate_truck DECIMAL(6,2) DEFAULT 150.00,
        status ENUM('active', 'inactive', 'maintenance') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE SET NULL
      )
    `);
    
    // Vehicle tracking table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS vehicle_tracking (
        id INT AUTO_INCREMENT PRIMARY KEY,
        vehicle_id INT NOT NULL,
        lat DECIMAL(10,6) NOT NULL,
        lng DECIMAL(10,6) NOT NULL,
        speed DECIMAL(5,2) DEFAULT 0,
        battery_level INT,
        fuel_level INT,
        engine_status ENUM('on', 'off') DEFAULT 'off',
        recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
        INDEX idx_vehicle_id (vehicle_id),
        INDEX idx_recorded_at (recorded_at)
      )
    `);
    
    console.log('✅ Database and all tables created successfully');
    console.log('📊 Tables created:');
    console.log('   - users');
    console.log('   - vehicles');
    console.log('   - transactions');
    console.log('   - incidents');
    console.log('   - routes');
    console.log('   - traffic_data');
    console.log('   - charging_stations');
    console.log('   - violations');
    console.log('   - toll_booths');
    console.log('   - vehicle_tracking');
    
  } catch (error) {
    console.error('❌ Database creation failed:', error.message);
  } finally {
    if (connection) await connection.end();
  }
}

createDatabase();
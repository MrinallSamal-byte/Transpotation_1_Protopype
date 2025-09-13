const mysql = require('mysql2/promise');
const DatabaseManager = require('../database-manager');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Database initialization
const initDatabase = async () => {
  let connection;
  try {
    console.log('🔄 Connecting to database...');
    connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    
    // Create database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    await connection.query(`USE ${process.env.DB_NAME}`);
    
    console.log('🔄 Creating database tables...');
    
    // Users table with enhanced fields
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        address TEXT,
        city VARCHAR(100),
        state VARCHAR(100),
        pincode VARCHAR(10),
        license_number VARCHAR(50),
        license_expiry DATE,
        emergency_contact VARCHAR(20),
        date_of_birth DATE,
        role ENUM('user', 'admin') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    
    // Vehicles table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS vehicles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        name VARCHAR(255) NOT NULL,
        plate VARCHAR(50) UNIQUE NOT NULL,
        type ENUM('EV', 'ICE') NOT NULL,
        driver_score INT DEFAULT 85,
        wallet_balance DECIMAL(10,2) DEFAULT 1000.00,
        lat DECIMAL(10,6),
        lng DECIMAL(10,6),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);
    
    // Transactions table with enhanced types
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS transactions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        vehicle_id INT,
        type ENUM('toll', 'topup', 'fine', 'parking') NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        location VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
      )
    `);
    
    // Incidents table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS incidents (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type VARCHAR(100) NOT NULL,
        location VARCHAR(255) NOT NULL,
        severity ENUM('Low', 'Medium', 'High') NOT NULL,
        status ENUM('Active', 'Dispatched', 'Resolved') DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    console.log('✅ Database tables created successfully');
    
    // Check if we need to populate data
    const hasUsers = await DatabaseManager.checkDataExists('users', { role: 'user' });
    const hasVehicles = await DatabaseManager.checkDataExists('vehicles');
    const hasTransactions = await DatabaseManager.checkDataExists('transactions');
    
    if (!hasUsers || !hasVehicles || !hasTransactions) {
      console.log('🔄 Populating database with realistic demo data...');
      await DatabaseManager.populateRealisticData();
    } else {
      console.log('✅ Database already contains data - skipping population');
    }
    
    connection.release();
    console.log('✅ Database initialization completed successfully!');
    console.log('\n📋 Demo Credentials:');
    console.log('👤 Admin: admin@example.com / admin123');
    console.log('👤 User: anjali@example.com / password123');
    console.log('👤 Additional users: rajesh@example.com, priya@example.com, amit@example.com, sneha@example.com (all with password: password123)');
    console.log('\n🚗 Each user has multiple vehicles with realistic transaction history');
    
  } catch (error) {
    console.error('❌ Database initialization error:', error);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ Cannot connect to MySQL server. Please ensure MySQL is running.');
      console.error('💡 Try: net start mysql (Windows) or sudo service mysql start (Linux)');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('❌ Access denied. Please check your database credentials in .env file.');
      console.error('💡 Verify DB_USER and DB_PASSWORD in your .env file');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.error('❌ Database does not exist. Please create the database or check DB_NAME in .env file.');
      console.error('💡 Create database manually: CREATE DATABASE smart_transport;');
    }
    
    console.error('⚠️  Application will continue with limited functionality.');
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

module.exports = { pool, initDatabase, DatabaseManager };
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
  let connection;
  
  try {
    // Connect without database first
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || ''
    });
    
    console.log('Connected to MySQL server');
    
    // Read and execute schema
    const schemaPath = path.join(__dirname, 'server', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = schema.split(';').filter(stmt => stmt.trim());
    
    for (const statement of statements) {
      if (statement.trim()) {
        await connection.execute(statement);
      }
    }
    
    console.log('Database schema created successfully');
    console.log('Run "npm start" to start the application');
    
  } catch (error) {
    console.error('Database setup failed:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('MySQL server is not running. Please start MySQL service.');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('Access denied. Check your MySQL credentials in .env file.');
    }
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

setupDatabase();
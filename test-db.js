const mysql = require('mysql2/promise');
require('dotenv').config();

async function testConnection() {
  let connection;
  
  try {
    console.log('Testing database connection...');
    console.log('Host:', process.env.DB_HOST);
    console.log('User:', process.env.DB_USER);
    console.log('Database:', process.env.DB_NAME);
    
    // Test connection without database first
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });
    
    console.log('✅ MySQL server connection successful');
    
    // Check if database exists
    const [databases] = await connection.query('SHOW DATABASES');
    const dbExists = databases.some(db => db.Database === process.env.DB_NAME);
    
    if (dbExists) {
      console.log('✅ Database exists');
      
      // Connect to the database
      await connection.query(`USE ${process.env.DB_NAME}`);
      
      // Check tables
      const [tables] = await connection.query('SHOW TABLES');
      console.log('📊 Tables found:', tables.map(t => Object.values(t)[0]));
      
      // Check sample data
      try {
        const [users] = await connection.query('SELECT COUNT(*) as count FROM users');
        const [vehicles] = await connection.query('SELECT COUNT(*) as count FROM vehicles');
        const [transactions] = await connection.query('SELECT COUNT(*) as count FROM transactions');
        
        console.log('📈 Data counts:');
        console.log('   Users:', users[0].count);
        console.log('   Vehicles:', vehicles[0].count);
        console.log('   Transactions:', transactions[0].count);
      } catch (error) {
        console.log('⚠️ Could not check data counts:', error.message);
      }
      
    } else {
      console.log('❌ Database does not exist');
      console.log('💡 Run: npm run create-db');
    }
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('💡 MySQL server is not running. Please start MySQL service.');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('💡 Access denied. Check your credentials in .env file.');
    }
  } finally {
    if (connection) await connection.end();
  }
}

testConnection();
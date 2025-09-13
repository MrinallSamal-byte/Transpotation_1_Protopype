const mysql = require('mysql2/promise');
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

async function checkAllTransactions() {
  try {
    const connection = await pool.getConnection();
    
    // Get user ID for anjali@example.com
    const [users] = await connection.execute(
      'SELECT id FROM users WHERE email = ?',
      ['anjali@example.com']
    );
    
    if (users.length === 0) {
      console.log('User not found');
      connection.release();
      return;
    }
    
    const userId = users[0].id;
    
    // Get ALL transactions for user's vehicles
    const [allTransactions] = await connection.execute(
      'SELECT t.*, v.name as vehicle_name FROM transactions t JOIN vehicles v ON t.vehicle_id = v.id WHERE v.user_id = ? ORDER BY t.created_at DESC',
      [userId]
    );
    
    console.log(`Total transactions for user: ${allTransactions.length}`);
    
    // Group by type
    const byType = {};
    allTransactions.forEach(t => {
      if (!byType[t.type]) byType[t.type] = 0;
      byType[t.type]++;
    });
    
    console.log('\nTransactions by type:');
    Object.entries(byType).forEach(([type, count]) => {
      console.log(`- ${type.toUpperCase()}: ${count}`);
    });
    
    // Show recent 10 transactions with more details
    console.log('\nRecent 10 transactions:');
    allTransactions.slice(0, 10).forEach((t, i) => {
      console.log(`${i+1}. ${t.type.toUpperCase()}: ₹${t.amount} at ${t.location} (${t.vehicle_name}) - ${new Date(t.created_at).toLocaleString()}`);
    });
    
    connection.release();
    process.exit(0);
    
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkAllTransactions();
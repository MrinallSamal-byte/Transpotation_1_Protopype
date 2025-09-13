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

async function testTransactions() {
  try {
    const connection = await pool.getConnection();
    
    // Get user ID for anjali@example.com
    const [users] = await connection.execute(
      'SELECT id, name, email FROM users WHERE email = ?',
      ['anjali@example.com']
    );
    
    if (users.length === 0) {
      console.log('User anjali@example.com not found');
      connection.release();
      return;
    }
    
    const userId = users[0].id;
    console.log(`Found user: ${users[0].name} (ID: ${userId})`);
    
    // Get vehicles for this user
    const [vehicles] = await connection.execute(
      'SELECT id, name, plate, wallet_balance FROM vehicles WHERE user_id = ?',
      [userId]
    );
    
    console.log(`\nVehicles for user (${vehicles.length}):`);
    vehicles.forEach(v => {
      console.log(`- ${v.name} (${v.plate}) - Balance: ₹${v.wallet_balance}`);
    });
    
    // Get transactions for user's vehicles
    const [transactions] = await connection.execute(
      'SELECT * FROM transactions WHERE vehicle_id IN (SELECT id FROM vehicles WHERE user_id = ?) ORDER BY created_at DESC LIMIT 20',
      [userId]
    );
    
    console.log(`\nTransactions for user (${transactions.length}):`);
    transactions.forEach(t => {
      console.log(`- ${t.type.toUpperCase()}: ₹${t.amount} at ${t.location} (${new Date(t.created_at).toLocaleString()})`);
    });
    
    // Get transactions by vehicle
    for (const vehicle of vehicles) {
      const [vehicleTransactions] = await connection.execute(
        'SELECT * FROM transactions WHERE vehicle_id = ? ORDER BY created_at DESC LIMIT 10',
        [vehicle.id]
      );
      
      console.log(`\nTransactions for ${vehicle.name} (${vehicleTransactions.length}):`);
      vehicleTransactions.forEach(t => {
        console.log(`  - ${t.type.toUpperCase()}: ₹${t.amount} at ${t.location} (${new Date(t.created_at).toLocaleString()})`);
      });
    }
    
    connection.release();
    process.exit(0);
    
  } catch (error) {
    console.error('Error testing transactions:', error);
    process.exit(1);
  }
}

testTransactions();
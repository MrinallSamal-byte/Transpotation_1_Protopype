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

async function addUserTransactions() {
  try {
    const connection = await pool.getConnection();
    
    // Get user vehicles for anjali@example.com
    const [vehicles] = await connection.execute(
      'SELECT v.id FROM vehicles v JOIN users u ON v.user_id = u.id WHERE u.email = ?',
      ['anjali@example.com']
    );
    
    if (vehicles.length === 0) {
      console.log('No vehicles found for anjali@example.com');
      connection.release();
      return;
    }
    
    console.log(`Found ${vehicles.length} vehicles for anjali@example.com`);
    
    // Add recent transactions for each vehicle
    const transactionTypes = ['toll', 'topup', 'parking', 'fine'];
    const locations = [
      'NH-16 Bhubaneswar',
      'Cuttack Ring Road', 
      'Janpath Road',
      'Airport Road Toll Plaza',
      'KIIT Square Mall',
      'Esplanade One Mall',
      'Patia Toll Plaza',
      'Kalinga Stadium',
      'Master Canteen Square',
      'Vani Vihar Square',
      'Online Payment',
      'UPI Payment',
      'Mobile App Payment'
    ];
    
    const now = new Date();
    
    for (const vehicle of vehicles) {
      // Add 15-20 transactions per vehicle
      const numTransactions = 15 + Math.floor(Math.random() * 6);
      
      for (let i = 0; i < numTransactions; i++) {
        const type = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];
        let amount, location;
        
        // Set realistic amounts and locations based on type
        switch (type) {
          case 'toll':
            amount = 25 + Math.floor(Math.random() * 50); // 25-75
            location = locations[Math.floor(Math.random() * 10)]; // First 10 are physical locations
            break;
          case 'topup':
            amount = 500 + Math.floor(Math.random() * 1500); // 500-2000
            location = locations[10 + Math.floor(Math.random() * 3)]; // Last 3 are payment methods
            break;
          case 'parking':
            amount = 15 + Math.floor(Math.random() * 35); // 15-50
            location = locations[4 + Math.floor(Math.random() * 6)]; // Mall locations
            break;
          case 'fine':
            amount = 200 + Math.floor(Math.random() * 800); // 200-1000
            location = locations[Math.floor(Math.random() * 10)]; // Physical locations
            break;
        }
        
        // Create transaction date (last 30 days)
        const daysAgo = Math.floor(Math.random() * 30);
        const hoursAgo = Math.floor(Math.random() * 24);
        const minutesAgo = Math.floor(Math.random() * 60);
        
        const transactionDate = new Date(now);
        transactionDate.setDate(transactionDate.getDate() - daysAgo);
        transactionDate.setHours(transactionDate.getHours() - hoursAgo);
        transactionDate.setMinutes(transactionDate.getMinutes() - minutesAgo);
        
        await connection.execute(
          'INSERT INTO transactions (vehicle_id, type, amount, location, created_at) VALUES (?, ?, ?, ?, ?)',
          [vehicle.id, type, amount, location, transactionDate]
        );
      }
    }
    
    // Update wallet balances to reflect transactions
    for (const vehicle of vehicles) {
      const [transactions] = await connection.execute(
        'SELECT type, amount FROM transactions WHERE vehicle_id = ?',
        [vehicle.id]
      );
      
      let balance = 1000; // Starting balance
      for (const transaction of transactions) {
        if (transaction.type === 'topup') {
          balance += parseFloat(transaction.amount);
        } else {
          balance -= parseFloat(transaction.amount);
        }
      }
      
      // Ensure minimum balance
      if (balance < 100) {
        balance = 500 + Math.floor(Math.random() * 1000);
      }
      
      await connection.execute(
        'UPDATE vehicles SET wallet_balance = ? WHERE id = ?',
        [balance, vehicle.id]
      );
    }
    
    console.log(`Added ${vehicles.length * 15} transactions successfully!`);
    connection.release();
    process.exit(0);
    
  } catch (error) {
    console.error('Error adding user transactions:', error);
    process.exit(1);
  }
}

addUserTransactions();
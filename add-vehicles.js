const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'smart_transport',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function addMultipleVehicles() {
  try {
    const connection = await pool.getConnection();
    
    // Add additional vehicles for existing users to demonstrate multi-vehicle functionality
    const additionalVehicles = [
      // Additional vehicles for user ID 1 (Anjali)
      [1, 'Honda City', 'OD 05 XY 9876', 'ICE', 'Honda', 2020, 82, 875.50, 20.2961, 85.8245],
      [1, 'Mahindra XUV400', 'OD 07 EV 1234', 'EV', 'Mahindra', 2023, 91, 2150.25, 20.3012, 85.8190],
      
      // Additional vehicles for user ID 2 (Rajesh)
      [2, 'Maruti Swift', 'OD 03 MN 5432', 'ICE', 'Maruti', 2019, 78, 650.75, 20.2700, 85.8400],
      
      // Additional vehicles for user ID 3 (Priya)
      [3, 'Tata Tigor EV', 'OD 08 EV 7890', 'EV', 'Tata', 2022, 89, 1320.00, 20.3100, 85.8300],
      [3, 'Hyundai i20', 'OD 04 PQ 6789', 'ICE', 'Hyundai', 2021, 85, 980.25, 20.3050, 85.8250],
    ];
    
    console.log('Adding multiple vehicles for users...');
    
    for (const [user_id, name, plate, type, model, year, driver_score, wallet_balance, lat, lng] of additionalVehicles) {
      try {
        await connection.execute(
          'INSERT INTO vehicles (user_id, name, plate, type, model, year, driver_score, wallet_balance, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [user_id, name, plate, type, model, year, driver_score, wallet_balance, lat, lng]
        );
        console.log(`✓ Added ${name} (${plate}) for user ${user_id}`);
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          console.log(`- ${name} (${plate}) already exists, skipping...`);
        } else {
          console.error(`✗ Error adding ${name}:`, err.message);
        }
      }
    }
    
    // Add some transactions for the new vehicles
    const newTransactions = [
      [3, 'topup', 1000.00, 'Initial Top-up', new Date()],
      [4, 'topup', 500.00, 'Initial Top-up', new Date()],
      [5, 'topup', 2000.00, 'Initial Top-up', new Date()],
      [6, 'topup', 800.00, 'Initial Top-up', new Date()],
      [7, 'topup', 1200.00, 'Initial Top-up', new Date()],
      [3, 'toll', 45.00, 'NH-16 Toll Plaza', new Date(Date.now() - 2*60*60*1000)],
      [4, 'toll', 35.00, 'Cuttack Ring Road', new Date(Date.now() - 3*60*60*1000)],
      [5, 'toll', 55.00, 'Airport Road Toll', new Date(Date.now() - 4*60*60*1000)],
    ];
    
    console.log('\nAdding transactions for new vehicles...');
    
    for (const [vehicle_id, type, amount, location, created_at] of newTransactions) {
      try {
        await connection.execute(
          'INSERT INTO transactions (vehicle_id, type, amount, location, created_at) VALUES (?, ?, ?, ?, ?)',
          [vehicle_id, type, amount, location, created_at]
        );
        console.log(`✓ Added ${type} transaction for vehicle ${vehicle_id}`);
      } catch (err) {
        console.error(`✗ Error adding transaction:`, err.message);
      }
    }
    
    console.log('\n🎉 Multiple vehicles setup completed successfully!');
    console.log('\nNow users can:');
    console.log('- Select different vehicles in Dashboard, Wallet, and Safety pages');
    console.log('- View vehicle-specific analytics and transactions');
    console.log('- Manage multiple vehicles from the Profile > My Vehicles section');
    
    connection.release();
    process.exit(0);
    
  } catch (error) {
    console.error('Error setting up multiple vehicles:', error);
    process.exit(1);
  }
}

addMultipleVehicles();
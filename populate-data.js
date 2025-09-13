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

async function populateAdditionalData() {
  try {
    const connection = await pool.getConnection();
    
    // First, add additional vehicles for existing users to demonstrate multi-vehicle functionality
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
    
    for (const [user_id, name, plate, type, model, year, driver_score, wallet_balance, lat, lng] of additionalVehicles) {
      try {
        await connection.execute(
          'INSERT INTO vehicles (user_id, name, plate, type, model, year, driver_score, wallet_balance, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [user_id, name, plate, type, model, year, driver_score, wallet_balance, lat, lng]
        );
      } catch (err) {
        if (err.code !== 'ER_DUP_ENTRY') {
          console.error('Error adding vehicle:', err);
        }
      }
    }
    
    // Add more realistic transactions with recent timestamps for today's revenue
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of today
    
    const additionalTransactions = [
      // Today's transactions for revenue calculation - using new vehicle IDs
      [1, 'toll', 45.00, 'Kalinga Stadium Toll', new Date(today.getTime() + 8*60*60*1000)], // 8 AM today
      [2, 'toll', 35.00, 'Vani Vihar Square', new Date(today.getTime() + 9*60*60*1000)], // 9 AM today
      [3, 'toll', 55.00, 'Cuttack Ring Road', new Date(today.getTime() + 10*60*60*1000)], // 10 AM today
      [4, 'toll', 40.00, 'Patia Toll Plaza', new Date(today.getTime() + 11*60*60*1000)], // 11 AM today
      [5, 'toll', 65.00, 'NH-16 Express', new Date(today.getTime() + 12*60*60*1000)], // 12 PM today
      [6, 'toll', 50.00, 'Airport Road Toll', new Date(today.getTime() + 13*60*60*1000)], // 1 PM today
      [1, 'fine', 500.00, 'Speeding Violation - NH-16', new Date(today.getTime() + 14*60*60*1000)], // 2 PM today
      [2, 'fine', 250.00, 'Parking Violation - KIIT Square', new Date(today.getTime() + 15*60*60*1000)], // 3 PM today
      [3, 'fine', 1000.00, 'Red Light Violation - Janpath', new Date(today.getTime() + 16*60*60*1000)], // 4 PM today
      [4, 'toll', 75.00, 'Chandaka Industrial Estate', new Date(today.getTime() + 17*60*60*1000)], // 5 PM today
      [5, 'toll', 45.00, 'Bomikhal Flyover', new Date(today.getTime() + 18*60*60*1000)], // 6 PM today
      [6, 'fine', 300.00, 'Lane Violation - Ring Road', new Date(today.getTime() + 19*60*60*1000)], // 7 PM today
      
      // Recent past transactions for multiple vehicles
      [1, 'toll', 35.00, 'Vani Vihar Square', new Date(Date.now() - 4*60*60*1000)], // 4 hours ago
      [3, 'topup', 750.00, 'Mobile App Payment', new Date(Date.now() - 6*60*60*1000)], // 6 hours ago
      [4, 'toll', 40.00, 'Patia Toll Plaza', new Date(Date.now() - 1*24*60*60*1000)], // 1 day ago
      [5, 'topup', 1500.00, 'Bank Transfer', new Date(Date.now() - 2*24*60*60*1000)], // 2 days ago
      [6, 'toll', 60.00, 'Cuttack Bypass', new Date(Date.now() - 3*24*60*60*1000)], // 3 days ago
      [1, 'topup', 2000.00, 'Credit Card Payment', new Date(Date.now() - 4*24*60*60*1000)], // 4 days ago
      [2, 'toll', 45.00, 'Puri Highway Toll', new Date(Date.now() - 5*24*60*60*1000)], // 5 days ago
    ];
    
    for (const [vehicle_id, type, amount, location, created_at] of additionalTransactions) {
      await connection.execute(
        'INSERT INTO transactions (vehicle_id, type, amount, location, created_at) VALUES (?, ?, ?, ?, ?)',
        [vehicle_id, type, amount, location, created_at]
      );
    }
    
    // Add more recent incidents
    const additionalIncidents = [
      ['Road Construction', 'Bomikhal-Rasulgarh Road', 'Medium', 'Active', new Date(Date.now() - 30*60*1000)], // 30 mins ago
      ['Vehicle Fire', 'NH-16 near Khurda', 'High', 'Dispatched', new Date(Date.now() - 45*60*1000)], // 45 mins ago
      ['Traffic Signal Down', 'Master Canteen Square', 'Medium', 'Active', new Date(Date.now() - 1*60*60*1000)], // 1 hour ago
      ['Pothole Report', 'Jaydev Vihar Road', 'Low', 'Active', new Date(Date.now() - 2*60*60*1000)], // 2 hours ago
      ['Stalled Vehicle', 'Chandrasekharpur Flyover', 'Low', 'Resolved', new Date(Date.now() - 3*60*60*1000)], // 3 hours ago
    ];
    
    for (const [type, location, severity, status, created_at] of additionalIncidents) {
      await connection.execute(
        'INSERT INTO incidents (type, location, severity, status, created_at) VALUES (?, ?, ?, ?, ?)',
        [type, location, severity, status, created_at]
      );
    }
    
    console.log('Additional realistic data populated successfully!');
    console.log('- Added multiple vehicles per user for better demonstration');
    console.log('- Added transactions across all vehicles');
    console.log('- Added recent incidents for admin dashboard');
    connection.release();
    process.exit(0);
    
  } catch (error) {
    console.error('Error populating data:', error);
    process.exit(1);
  }
}

populateAdditionalData();
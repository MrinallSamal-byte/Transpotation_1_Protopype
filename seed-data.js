const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function seedData() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'smart_transport'
    });
    
    console.log('Seeding database with sample data...');
    
    // Insert admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    await connection.execute(
      'INSERT IGNORE INTO users (id, name, email, password, role) VALUES (1, ?, ?, ?, ?)',
      ['Admin User', 'admin@example.com', adminPassword, 'admin']
    );
    
    // Insert sample users
    const users = [
      [2, 'Anjali Sharma', 'anjali@example.com', 'password123'],
      [3, 'Rajesh Kumar', 'rajesh@example.com', 'password123'],
      [4, 'Priya Singh', 'priya@example.com', 'password123'],
      [5, 'Amit Patel', 'amit@example.com', 'password123'],
      [6, 'Sneha Reddy', 'sneha@example.com', 'password123']
    ];
    
    for (const [id, name, email, password] of users) {
      const hashedPassword = await bcrypt.hash(password, 12);
      await connection.execute(
        'INSERT IGNORE INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
        [id, name, email, hashedPassword, 'user']
      );
    }
    
    // Insert vehicles
    const vehicles = [
      [1, 2, 'Tata Nexon EV', 'OD 02 AB 1234', 'EV', 'Nexon EV', 2023, 88, 1250.75, 20.354, 85.818],
      [2, 2, 'Hyundai Creta', 'OD 01 C 5678', 'ICE', 'Creta', 2022, 76, 875.50, 20.27, 85.82],
      [3, 3, 'Mahindra XUV700', 'OD 05 XY 9876', 'ICE', 'XUV700', 2023, 82, 1100.25, 20.295, 85.824],
      [4, 4, 'MG ZS EV', 'OD 03 DE 4567', 'EV', 'ZS EV', 2023, 91, 2150.00, 20.312, 85.831],
      [5, 5, 'Maruti Swift', 'OD 07 FG 7890', 'ICE', 'Swift', 2021, 79, 650.75, 20.289, 85.815],
      [6, 6, 'Tata Harrier', 'OD 04 HI 2345', 'ICE', 'Harrier', 2022, 85, 980.50, 20.301, 85.829]
    ];
    
    for (const vehicle of vehicles) {
      await connection.execute(
        'INSERT IGNORE INTO vehicles (id, user_id, name, plate, type, model, year, driver_score, wallet_balance, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        vehicle
      );
    }
    
    // Insert routes
    const routes = [
      [1, 'NH-16 Bhubaneswar-Cuttack', 'Bhubaneswar', 'Cuttack', 25.5, 35, 65.00],
      [2, 'Puri-Konark Marine Drive', 'Puri', 'Konark', 35.2, 45, 40.00],
      [3, 'Janpath Road', 'Master Canteen', 'Vani Vihar', 8.5, 15, 0.00],
      [4, 'Kalinga Stadium Road', 'Kalinga Stadium', 'Patia', 12.3, 20, 0.00]
    ];
    
    for (const route of routes) {
      await connection.execute(
        'INSERT IGNORE INTO routes (id, name, start_location, end_location, distance, estimated_time, toll_amount) VALUES (?, ?, ?, ?, ?, ?, ?)',
        route
      );
    }
    
    // Insert toll booths
    const tollBooths = [
      [1, 'NH-16 Toll Plaza', 'NH-16, Bhubaneswar', 1, 20.354, 85.818, 65.00, 150.00],
      [2, 'Puri Marine Drive Toll', 'Puri-Konark Road', 2, 19.801, 85.831, 40.00, 100.00]
    ];
    
    for (const booth of tollBooths) {
      await connection.execute(
        'INSERT IGNORE INTO toll_booths (id, name, location, route_id, lat, lng, toll_rate_car, toll_rate_truck) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        booth
      );
    }
    
    // Insert charging stations
    const chargingStations = [
      [1, 'Kalinga Stadium Charging Hub', 'Kalinga Stadium, Bhubaneswar', 20.312, 85.831, 8, 6, 22.5, 8.50],
      [2, 'Patia EV Station', 'Patia Square, Bhubaneswar', 20.354, 85.818, 4, 3, 15.0, 7.00],
      [3, 'Cuttack Fast Charge', 'Cuttack Railway Station', 20.27, 85.82, 6, 4, 50.0, 12.00]
    ];
    
    for (const station of chargingStations) {
      await connection.execute(
        'INSERT IGNORE INTO charging_stations (id, name, location, lat, lng, total_slots, available_slots, charging_rate, price_per_unit) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        station
      );
    }
    
    // Insert sample transactions
    const transactions = [
      [1, 1, 'toll', 65.00, 'NH-16, Bhubaneswar'],
      [2, 1, 'topup', 500.00, 'Online Payment'],
      [3, 1, 'toll', 40.00, 'Puri-Konark Marine Drive'],
      [4, 2, 'toll', 55.00, 'Cuttack Ring Road'],
      [5, 2, 'topup', 300.00, 'Online Payment'],
      [6, 2, 'toll', 45.00, 'Janpath Road'],
      [7, 3, 'fine', 500.00, 'Speeding - NH-16'],
      [8, 4, 'toll', 70.00, 'Kalinga Stadium'],
      [9, 5, 'parking', 25.00, 'KIIT Square'],
      [10, 1, 'fine', 200.00, 'Illegal Parking'],
      [11, 2, 'parking', 30.00, 'Esplanade Mall']
    ];
    
    for (const transaction of transactions) {
      await connection.execute(
        'INSERT IGNORE INTO transactions (id, vehicle_id, type, amount, location) VALUES (?, ?, ?, ?, ?)',
        transaction
      );
    }
    
    // Insert incidents
    const incidents = [
      [1, 'Accident', 'NH-16 near Cuttack', 'Minor collision reported', 'High', 'Active', null, 'Traffic Police'],
      [2, 'Congestion', 'Vani Vihar Square', 'Heavy traffic due to construction', 'Medium', 'Active', null, 'Traffic Control'],
      [3, 'Road Debris', 'Pahala Flyover', 'Fallen tree blocking lane', 'Medium', 'Dispatched', null, 'Municipal Corp']
    ];
    
    for (const incident of incidents) {
      await connection.execute(
        'INSERT IGNORE INTO incidents (id, type, location, description, severity, status, reported_by, assigned_to) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        incident
      );
    }
    
    console.log('✅ Sample data inserted successfully');
    console.log('🔑 Demo Credentials:');
    console.log('   Admin: admin@example.com / admin123');
    console.log('   User: anjali@example.com / password123');
    
  } catch (error) {
    console.error('❌ Data seeding failed:', error.message);
  } finally {
    if (connection) await connection.end();
  }
}

seedData();
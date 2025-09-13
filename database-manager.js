const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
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

class DatabaseManager {
  static async checkDataExists(table, condition = {}) {
    const connection = await pool.getConnection();
    try {
      let query = `SELECT COUNT(*) as count FROM ${table}`;
      let values = [];
      
      if (Object.keys(condition).length > 0) {
        const conditions = Object.keys(condition).map(key => `${key} = ?`);
        query += ` WHERE ${conditions.join(' AND ')}`;
        values = Object.values(condition);
      }
      
      const [result] = await connection.execute(query, values);
      return result[0].count > 0;
    } finally {
      connection.release();
    }
  }

  static async ensureUser(userData) {
    const connection = await pool.getConnection();
    try {
      const { name, email, password, phone, address, city, state, pincode, license_number, license_expiry, emergency_contact, date_of_birth, role = 'user' } = userData;
      
      // Check if user exists
      const [existing] = await connection.execute('SELECT id FROM users WHERE email = ?', [email]);
      
      if (existing.length === 0) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await connection.execute(
          `INSERT INTO users (name, email, password, phone, address, city, state, pincode, license_number, license_expiry, emergency_contact, date_of_birth, role) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [name, email, hashedPassword, phone, address, city, state, pincode, license_number, license_expiry, emergency_contact, date_of_birth, role]
        );
        console.log(`✓ Created user: ${name} (${email})`);
        return result.insertId;
      } else {
        console.log(`- User already exists: ${name} (${email})`);
        return existing[0].id;
      }
    } finally {
      connection.release();
    }
  }

  static async ensureVehicle(vehicleData) {
    const connection = await pool.getConnection();
    try {
      const { user_id, name, plate, type, driver_score, wallet_balance, lat, lng } = vehicleData;
      
      // Check if vehicle exists by plate number
      const [existing] = await connection.execute('SELECT id FROM vehicles WHERE plate = ?', [plate]);
      
      if (existing.length === 0) {
        const [result] = await connection.execute(
          'INSERT INTO vehicles (user_id, name, plate, type, driver_score, wallet_balance, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [user_id, name, plate, type, driver_score, wallet_balance, lat, lng]
        );
        console.log(`✓ Created vehicle: ${name} (${plate})`);
        return result.insertId;
      } else {
        console.log(`- Vehicle already exists: ${name} (${plate})`);
        return existing[0].id;
      }
    } finally {
      connection.release();
    }
  }

  static async ensureTransaction(transactionData) {
    const connection = await pool.getConnection();
    try {
      const { vehicle_id, type, amount, location, created_at } = transactionData;
      
      // Check if similar transaction exists (same vehicle, type, amount, location within 1 minute)
      const checkTime = created_at || new Date();
      const timeBuffer = new Date(checkTime.getTime() - 60000); // 1 minute buffer
      
      const [existing] = await connection.execute(
        'SELECT id FROM transactions WHERE vehicle_id = ? AND type = ? AND amount = ? AND location = ? AND created_at > ?',
        [vehicle_id, type, amount, location, timeBuffer]
      );
      
      if (existing.length === 0) {
        const query = created_at 
          ? 'INSERT INTO transactions (vehicle_id, type, amount, location, created_at) VALUES (?, ?, ?, ?, ?)'
          : 'INSERT INTO transactions (vehicle_id, type, amount, location) VALUES (?, ?, ?, ?)';
        
        const values = created_at 
          ? [vehicle_id, type, amount, location, created_at]
          : [vehicle_id, type, amount, location];
        
        const [result] = await connection.execute(query, values);
        console.log(`✓ Created transaction: ${type} ₹${amount} for vehicle ${vehicle_id}`);
        return result.insertId;
      } else {
        console.log(`- Transaction already exists: ${type} ₹${amount} for vehicle ${vehicle_id}`);
        return existing[0].id;
      }
    } finally {
      connection.release();
    }
  }

  static async ensureIncident(incidentData) {
    const connection = await pool.getConnection();
    try {
      const { type, location, severity, status, created_at } = incidentData;
      
      // Check if similar incident exists (same type and location within 1 hour)
      const checkTime = created_at || new Date();
      const timeBuffer = new Date(checkTime.getTime() - 3600000); // 1 hour buffer
      
      const [existing] = await connection.execute(
        'SELECT id FROM incidents WHERE type = ? AND location = ? AND created_at > ?',
        [type, location, timeBuffer]
      );
      
      if (existing.length === 0) {
        const query = created_at 
          ? 'INSERT INTO incidents (type, location, severity, status, created_at) VALUES (?, ?, ?, ?, ?)'
          : 'INSERT INTO incidents (type, location, severity, status) VALUES (?, ?, ?, ?)';
        
        const values = created_at 
          ? [type, location, severity, status, created_at]
          : [type, location, severity, status];
        
        const [result] = await connection.execute(query, values);
        console.log(`✓ Created incident: ${type} at ${location}`);
        return result.insertId;
      } else {
        console.log(`- Incident already exists: ${type} at ${location}`);
        return existing[0].id;
      }
    } finally {
      connection.release();
    }
  }

  static async populateRealisticData() {
    console.log('🔄 Populating realistic data...');
    
    // Demo users with complete profiles
    const demoUsers = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        phone: '+91 98765 00000',
        address: 'Admin Office, Secretariat',
        city: 'Bhubaneswar',
        state: 'Odisha',
        pincode: '751001',
        license_number: 'OD1420110000000',
        license_expiry: '2030-12-31',
        emergency_contact: '+91 98765 00001',
        date_of_birth: '1980-01-01',
        role: 'admin'
      },
      {
        name: 'Anjali Sharma',
        email: 'anjali@example.com',
        password: 'password123',
        phone: '+91 98765 43210',
        address: '123 MIG Colony, Patia',
        city: 'Bhubaneswar',
        state: 'Odisha',
        pincode: '751024',
        license_number: 'OD1420110012345',
        license_expiry: '2027-03-15',
        emergency_contact: '+91 98765 43211',
        date_of_birth: '1992-05-15',
        role: 'user'
      },
      {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        password: 'password123',
        phone: '+91 87654 32109',
        address: '456 Saheed Nagar',
        city: 'Bhubaneswar',
        state: 'Odisha',
        pincode: '751007',
        license_number: 'OD1420110054321',
        license_expiry: '2026-08-20',
        emergency_contact: '+91 87654 32110',
        date_of_birth: '1988-11-22',
        role: 'user'
      },
      {
        name: 'Priya Singh',
        email: 'priya@example.com',
        password: 'password123',
        phone: '+91 76543 21098',
        address: '789 Khandagiri',
        city: 'Bhubaneswar',
        state: 'Odisha',
        pincode: '751030',
        license_number: 'OD1420110098765',
        license_expiry: '2028-01-10',
        emergency_contact: '+91 76543 21099',
        date_of_birth: '1995-07-08',
        role: 'user'
      },
      {
        name: 'Amit Patel',
        email: 'amit@example.com',
        password: 'password123',
        phone: '+91 65432 10987',
        address: '321 Cuttack Road',
        city: 'Bhubaneswar',
        state: 'Odisha',
        pincode: '751006',
        license_number: 'OD1420110087654',
        license_expiry: '2025-12-05',
        emergency_contact: '+91 65432 10988',
        date_of_birth: '1990-03-12',
        role: 'user'
      },
      {
        name: 'Sneha Reddy',
        email: 'sneha@example.com',
        password: 'password123',
        phone: '+91 54321 09876',
        address: '654 Kalinga Nagar',
        city: 'Bhubaneswar',
        state: 'Odisha',
        pincode: '751003',
        license_number: 'OD1420110076543',
        license_expiry: '2029-06-30',
        emergency_contact: '+91 54321 09877',
        date_of_birth: '1993-09-25',
        role: 'user'
      }
    ];

    // Create users and store their IDs
    const userIds = {};
    for (const userData of demoUsers) {
      const userId = await this.ensureUser(userData);
      userIds[userData.email] = userId;
    }

    // Demo vehicles
    const demoVehicles = [
      { user_email: 'anjali@example.com', name: 'Tata Nexon EV', plate: 'OD 02 AB 1234', type: 'EV', driver_score: 88, wallet_balance: 1250.75, lat: 20.354, lng: 85.818 },
      { user_email: 'anjali@example.com', name: 'Honda City', plate: 'OD 05 XY 9876', type: 'ICE', driver_score: 82, wallet_balance: 875.50, lat: 20.2961, lng: 85.8245 },
      { user_email: 'rajesh@example.com', name: 'Hyundai Creta', plate: 'OD 01 C 5678', type: 'ICE', driver_score: 76, wallet_balance: 875.50, lat: 20.27, lng: 85.82 },
      { user_email: 'rajesh@example.com', name: 'Maruti Swift', plate: 'OD 03 MN 5432', type: 'ICE', driver_score: 78, wallet_balance: 650.75, lat: 20.2700, lng: 85.8400 },
      { user_email: 'priya@example.com', name: 'Mahindra XUV700', plate: 'OD 05 XY 9877', type: 'ICE', driver_score: 82, wallet_balance: 1100.25, lat: 20.295, lng: 85.824 },
      { user_email: 'priya@example.com', name: 'Tata Tigor EV', plate: 'OD 08 EV 7890', type: 'EV', driver_score: 89, wallet_balance: 1320.00, lat: 20.3100, lng: 85.8300 },
      { user_email: 'amit@example.com', name: 'MG ZS EV', plate: 'OD 03 DE 4567', type: 'EV', driver_score: 91, wallet_balance: 2150.00, lat: 20.312, lng: 85.831 },
      { user_email: 'sneha@example.com', name: 'Maruti Swift Dzire', plate: 'OD 07 FG 7890', type: 'ICE', driver_score: 79, wallet_balance: 650.75, lat: 20.289, lng: 85.815 },
      { user_email: 'sneha@example.com', name: 'Tata Harrier', plate: 'OD 04 HI 2345', type: 'ICE', driver_score: 85, wallet_balance: 980.50, lat: 20.301, lng: 85.829 }
    ];

    // Create vehicles and store their IDs
    const vehicleIds = [];
    for (const vehicleData of demoVehicles) {
      const { user_email, ...vehicle } = vehicleData;
      vehicle.user_id = userIds[user_email];
      const vehicleId = await this.ensureVehicle(vehicle);
      vehicleIds.push(vehicleId);
    }

    // Generate realistic transactions for the last 30 days
    const today = new Date();
    const transactions = [];
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
      
      // Generate 3-8 transactions per day
      const dailyTransactions = Math.floor(Math.random() * 6) + 3;
      
      for (let j = 0; j < dailyTransactions; j++) {
        const vehicleId = vehicleIds[Math.floor(Math.random() * vehicleIds.length)];
        const transactionTypes = [
          { type: 'toll', amount: () => Math.floor(Math.random() * 50) + 25, locations: ['NH-16 Toll', 'Cuttack Ring Road', 'Puri Highway', 'Kalinga Stadium', 'Airport Road'] },
          { type: 'topup', amount: () => [500, 1000, 1500, 2000][Math.floor(Math.random() * 4)], locations: ['Online Payment', 'UPI Payment', 'Bank Transfer', 'Mobile App'] },
          { type: 'fine', amount: () => [200, 250, 500, 1000][Math.floor(Math.random() * 4)], locations: ['Speeding - NH-16', 'Red Light - Janpath', 'Parking - KIIT Square', 'Lane Violation'] },
          { type: 'parking', amount: () => Math.floor(Math.random() * 35) + 15, locations: ['Mall Parking', 'Airport Parking', 'Hospital Parking', 'Office Complex'] }
        ];
        
        const transactionType = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];
        const randomHour = Math.floor(Math.random() * 24);
        const randomMinute = Math.floor(Math.random() * 60);
        const transactionTime = new Date(date);
        transactionTime.setHours(randomHour, randomMinute, 0, 0);
        
        transactions.push({
          vehicle_id: vehicleId,
          type: transactionType.type,
          amount: transactionType.amount(),
          location: transactionType.locations[Math.floor(Math.random() * transactionType.locations.length)],
          created_at: transactionTime
        });
      }
    }

    // Add transactions
    for (const transaction of transactions) {
      await this.ensureTransaction(transaction);
    }

    // Generate realistic incidents
    const incidents = [
      { type: 'Accident', location: 'NH-16 near Cuttack', severity: 'High', status: 'Active' },
      { type: 'Congestion', location: 'Vani Vihar Square', severity: 'Medium', status: 'Active' },
      { type: 'Vehicle Breakdown', location: 'Chandaka Industrial Estate', severity: 'Low', status: 'Dispatched' },
      { type: 'Road Debris', location: 'Pahala Flyover', severity: 'Medium', status: 'Active' },
      { type: 'Traffic Signal Malfunction', location: 'Janpath-Rajpath Junction', severity: 'High', status: 'Active' },
      { type: 'Flooding', location: 'Bomikhal Underpass', severity: 'Medium', status: 'Resolved' },
      { type: 'Construction Work', location: 'Patia-Infocity Road', severity: 'Medium', status: 'Active' },
      { type: 'Road Construction', location: 'Bomikhal-Rasulgarh Road', severity: 'Medium', status: 'Active', created_at: new Date(Date.now() - 30*60*1000) },
      { type: 'Vehicle Fire', location: 'NH-16 near Khurda', severity: 'High', status: 'Dispatched', created_at: new Date(Date.now() - 45*60*1000) },
      { type: 'Traffic Signal Down', location: 'Master Canteen Square', severity: 'Medium', status: 'Active', created_at: new Date(Date.now() - 1*60*60*1000) },
      { type: 'Pothole Report', location: 'Jaydev Vihar Road', severity: 'Low', status: 'Active', created_at: new Date(Date.now() - 2*60*60*1000) },
      { type: 'Stalled Vehicle', location: 'Chandrasekharpur Flyover', severity: 'Low', status: 'Resolved', created_at: new Date(Date.now() - 3*60*60*1000) }
    ];

    for (const incident of incidents) {
      await this.ensureIncident(incident);
    }

    console.log('✅ Realistic data population completed!');
  }
}

module.exports = DatabaseManager;
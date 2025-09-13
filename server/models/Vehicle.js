const { pool } = require('../database');

class Vehicle {
  static async create(vehicleData) {
    const { user_id, name, plate, type, driver_score = 85, wallet_balance = 1000.00, lat, lng } = vehicleData;
    
    const [result] = await pool.execute(
      'INSERT INTO vehicles (user_id, name, plate, type, driver_score, wallet_balance, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [user_id, name, plate, type, driver_score, wallet_balance, lat, lng]
    );
    
    return result.insertId;
  }
  
  static async findById(id) {
    const [vehicles] = await pool.execute('SELECT * FROM vehicles WHERE id = ?', [id]);
    return vehicles[0] || null;
  }
  
  static async findByUserId(userId) {
    const [vehicles] = await pool.execute('SELECT * FROM vehicles WHERE user_id = ?', [userId]);
    return vehicles;
  }
  
  static async updateBalance(vehicleId, amount, operation = 'add') {
    const operator = operation === 'add' ? '+' : '-';
    await pool.execute(
      `UPDATE vehicles SET wallet_balance = wallet_balance ${operator} ? WHERE id = ?`,
      [amount, vehicleId]
    );
  }
}

module.exports = Vehicle;
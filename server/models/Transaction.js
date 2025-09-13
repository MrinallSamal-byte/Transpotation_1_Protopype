const { pool } = require('../database');

class Transaction {
  static async create(transactionData) {
    const { vehicle_id, type, amount, location } = transactionData;
    
    const [result] = await pool.execute(
      'INSERT INTO transactions (vehicle_id, type, amount, location) VALUES (?, ?, ?, ?)',
      [vehicle_id, type, amount, location]
    );
    
    return result.insertId;
  }
  
  static async findByVehicleId(vehicleId, limit = 10) {
    const [transactions] = await pool.execute(
      'SELECT * FROM transactions WHERE vehicle_id = ? ORDER BY created_at DESC LIMIT ?',
      [vehicleId, limit]
    );
    return transactions;
  }
  
  static async findByUserId(userId, limit = 10) {
    const [transactions] = await pool.execute(
      `SELECT t.*, v.plate FROM transactions t 
       JOIN vehicles v ON t.vehicle_id = v.id 
       WHERE v.user_id = ? 
       ORDER BY t.created_at DESC LIMIT ?`,
      [userId, limit]
    );
    return transactions;
  }
}

module.exports = Transaction;
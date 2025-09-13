const { pool } = require('../database');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const { 
      name, 
      email, 
      password, 
      role = 'user',
      phone = null,
      address = null,
      city = null,
      state = null,
      pincode = null,
      license_number = null,
      license_expiry = null,
      emergency_contact = null,
      date_of_birth = null
    } = userData;
    
    try {
      console.log(`🔄 Creating user account for future logins: ${name} (${email})`);
      
      // Hash password securely for storage
      const hashedPassword = await bcrypt.hash(password, 12);
      console.log(`✅ Password securely hashed for ${email}`);
      
      // Insert user with all available fields - PERSISTENT STORAGE
      const [result] = await pool.execute(
        `INSERT INTO users (
          name, email, password, role, phone, address, 
          city, state, pincode, license_number, license_expiry, 
          emergency_contact, date_of_birth
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          name, email, hashedPassword, role, phone, address,
          city, state, pincode, license_number, license_expiry,
          emergency_contact, date_of_birth
        ]
      );
      
      console.log(`✅ User successfully STORED IN DATABASE for future logins:`);
      console.log(`   - Name: ${name}`);
      console.log(`   - Email: ${email}`);
      console.log(`   - ID: ${result.insertId}`);
      console.log(`   - Role: ${role}`);
      console.log(`   - Password Hash: ${hashedPassword ? 'Stored' : 'Failed'}`);
      console.log(`   - 🔐 User can now login with email: ${email}`);
      
      return result.insertId;
    } catch (error) {
      console.error('❌ Error creating user in database:', error);
      console.error('❌ User data NOT stored - future logins will fail');
      throw error;
    }
  }
  
  static async findByEmail(email) {
    try {
      console.log(`🔍 Looking up user by email for login: ${email}`);
      const [users] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
      
      if (users[0]) {
        console.log(`✅ User found in database: ${users[0].name} (${users[0].email}) - ID: ${users[0].id}`);
        console.log(`✅ User data available for login - Created: ${users[0].created_at}`);
      } else {
        console.log(`❌ No user found with email: ${email}`);
      }
      
      return users[0] || null;
    } catch (error) {
      console.error('❌ Error finding user by email:', error);
      console.error('❌ Database lookup failed - login may not work');
      throw error;
    }
  }
  
  static async findById(id) {
    try {
      const [users] = await pool.execute('SELECT * FROM users WHERE id = ?', [id]);
      return users[0] || null;
    } catch (error) {
      console.error('❌ Error finding user by ID:', error);
      throw error;
    }
  }
  
  static async validatePassword(plainPassword, hashedPassword) {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      console.error('❌ Error validating password:', error);
      throw error;
    }
  }
  
  static async getAllUsers() {
    try {
      const [users] = await pool.execute('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
      return users;
    } catch (error) {
      console.error('❌ Error getting all users:', error);
      throw error;
    }
  }
  
  static async updateProfile(userId, profileData) {
    const { 
      name, 
      phone, 
      address, 
      city, 
      state, 
      pincode, 
      license_number, 
      license_expiry, 
      emergency_contact, 
      date_of_birth 
    } = profileData;
    
    try {
      const [result] = await pool.execute(
        `UPDATE users SET 
          name = ?, phone = ?, address = ?, city = ?, state = ?, 
          pincode = ?, license_number = ?, license_expiry = ?, 
          emergency_contact = ?, date_of_birth = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?`,
        [
          name, phone, address, city, state, pincode, 
          license_number, license_expiry, emergency_contact, 
          date_of_birth, userId
        ]
      );
      
      console.log(`✅ User profile updated: ID ${userId}`);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('❌ Error updating user profile:', error);
      throw error;
    }
  }
}

module.exports = User;
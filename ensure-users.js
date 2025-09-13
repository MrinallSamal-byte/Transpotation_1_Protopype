const DatabaseManager = require('./database-manager');
const { pool } = require('./server/database');

async function ensureAllUsers() {
  console.log('🔄 Ensuring all users are properly registered in database...');
  
  try {
    // Get current user count
    const connection = await pool.getConnection();
    const [userCount] = await connection.execute('SELECT COUNT(*) as count FROM users');
    const [adminCount] = await connection.execute('SELECT COUNT(*) as count FROM users WHERE role = "admin"');
    const [regularUserCount] = await connection.execute('SELECT COUNT(*) as count FROM users WHERE role = "user"');
    
    console.log(`📊 Current database status:`);
    console.log(`   Total users: ${userCount[0].count}`);
    console.log(`   Admin users: ${adminCount[0].count}`);
    console.log(`   Regular users: ${regularUserCount[0].count}`);
    
    // Ensure all demo users exist
    await DatabaseManager.populateRealisticData();
    
    // Get updated counts
    const [newUserCount] = await connection.execute('SELECT COUNT(*) as count FROM users');
    const [newAdminCount] = await connection.execute('SELECT COUNT(*) as count FROM users WHERE role = "admin"');
    const [newRegularUserCount] = await connection.execute('SELECT COUNT(*) as count FROM users WHERE role = "user"');
    
    console.log(`\n📊 Updated database status:`);
    console.log(`   Total users: ${newUserCount[0].count}`);
    console.log(`   Admin users: ${newAdminCount[0].count}`);
    console.log(`   Regular users: ${newRegularUserCount[0].count}`);
    
    // List all users for verification
    const [allUsers] = await connection.execute('SELECT id, name, email, role, created_at FROM users ORDER BY role DESC, created_at ASC');
    
    console.log(`\n👥 All registered users:`);
    allUsers.forEach((user, index) => {
      const roleIcon = user.role === 'admin' ? '👑' : '👤';
      console.log(`   ${index + 1}. ${roleIcon} ${user.name} (${user.email}) - ${user.role}`);
    });
    
    // Check vehicles per user
    const [vehicleStats] = await connection.execute(`
      SELECT u.name, u.email, COUNT(v.id) as vehicle_count 
      FROM users u 
      LEFT JOIN vehicles v ON u.id = v.user_id 
      WHERE u.role = 'user' 
      GROUP BY u.id, u.name, u.email 
      ORDER BY vehicle_count DESC
    `);
    
    console.log(`\n🚗 Vehicle ownership:`);
    vehicleStats.forEach((stat, index) => {
      console.log(`   ${index + 1}. ${stat.name}: ${stat.vehicle_count} vehicle(s)`);
    });
    
    // Check transaction activity
    const [transactionStats] = await connection.execute(`
      SELECT u.name, COUNT(t.id) as transaction_count, SUM(CASE WHEN t.type = 'topup' THEN t.amount ELSE 0 END) as total_topups
      FROM users u 
      LEFT JOIN vehicles v ON u.id = v.user_id 
      LEFT JOIN transactions t ON v.id = t.vehicle_id 
      WHERE u.role = 'user' 
      GROUP BY u.id, u.name 
      ORDER BY transaction_count DESC
    `);
    
    console.log(`\n💳 Transaction activity:`);
    transactionStats.forEach((stat, index) => {
      console.log(`   ${index + 1}. ${stat.name}: ${stat.transaction_count} transactions, ₹${stat.total_topups || 0} in top-ups`);
    });
    
    connection.release();
    
    console.log(`\n✅ All users are properly registered and have realistic data!`);
    console.log(`\n🔑 Demo Login Credentials:`);
    console.log(`   👑 Admin: admin@example.com / admin123`);
    console.log(`   👤 Users: anjali@example.com, rajesh@example.com, priya@example.com, amit@example.com, sneha@example.com`);
    console.log(`   🔒 All user passwords: password123`);
    
  } catch (error) {
    console.error('❌ Error ensuring users:', error);
  } finally {
    process.exit(0);
  }
}

// Run if called directly
if (require.main === module) {
  ensureAllUsers();
}

module.exports = ensureAllUsers;
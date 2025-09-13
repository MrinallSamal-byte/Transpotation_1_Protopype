const { pool } = require('./server/database');

async function verifySetup() {
  console.log('🔍 Verifying Smart Transport System setup...\n');
  
  try {
    const connection = await pool.getConnection();
    
    // Check tables exist
    const [tables] = await connection.execute("SHOW TABLES");
    const tableNames = tables.map(t => Object.values(t)[0]);
    
    console.log('📋 Database Tables:');
    const requiredTables = ['users', 'vehicles', 'transactions', 'incidents'];
    requiredTables.forEach(table => {
      const exists = tableNames.includes(table);
      console.log(`   ${exists ? '✅' : '❌'} ${table}`);
    });
    
    // Check users
    const [userStats] = await connection.execute(`
      SELECT 
        COUNT(*) as total_users,
        SUM(CASE WHEN role = 'admin' THEN 1 ELSE 0 END) as admin_count,
        SUM(CASE WHEN role = 'user' THEN 1 ELSE 0 END) as user_count
      FROM users
    `);
    
    console.log('\n👥 User Statistics:');
    console.log(`   Total Users: ${userStats[0].total_users}`);
    console.log(`   Admin Users: ${userStats[0].admin_count}`);
    console.log(`   Regular Users: ${userStats[0].user_count}`);
    
    // Check vehicles
    const [vehicleStats] = await connection.execute(`
      SELECT 
        COUNT(*) as total_vehicles,
        SUM(CASE WHEN type = 'EV' THEN 1 ELSE 0 END) as ev_count,
        SUM(CASE WHEN type = 'ICE' THEN 1 ELSE 0 END) as ice_count
      FROM vehicles
    `);
    
    console.log('\n🚗 Vehicle Statistics:');
    console.log(`   Total Vehicles: ${vehicleStats[0].total_vehicles}`);
    console.log(`   Electric Vehicles: ${vehicleStats[0].ev_count}`);
    console.log(`   ICE Vehicles: ${vehicleStats[0].ice_count}`);
    
    // Check transactions
    const [transactionStats] = await connection.execute(`
      SELECT 
        COUNT(*) as total_transactions,
        SUM(CASE WHEN type = 'toll' THEN 1 ELSE 0 END) as toll_count,
        SUM(CASE WHEN type = 'topup' THEN 1 ELSE 0 END) as topup_count,
        SUM(CASE WHEN type = 'fine' THEN 1 ELSE 0 END) as fine_count,
        SUM(CASE WHEN type = 'parking' THEN 1 ELSE 0 END) as parking_count
      FROM transactions
    `);
    
    console.log('\n💳 Transaction Statistics:');
    console.log(`   Total Transactions: ${transactionStats[0].total_transactions}`);
    console.log(`   Toll Payments: ${transactionStats[0].toll_count}`);
    console.log(`   Wallet Top-ups: ${transactionStats[0].topup_count}`);
    console.log(`   Traffic Fines: ${transactionStats[0].fine_count}`);
    console.log(`   Parking Fees: ${transactionStats[0].parking_count}`);
    
    // Check incidents
    const [incidentStats] = await connection.execute(`
      SELECT 
        COUNT(*) as total_incidents,
        SUM(CASE WHEN status = 'Active' THEN 1 ELSE 0 END) as active_count,
        SUM(CASE WHEN status = 'Dispatched' THEN 1 ELSE 0 END) as dispatched_count,
        SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) as resolved_count
      FROM incidents
    `);
    
    console.log('\n🚨 Incident Statistics:');
    console.log(`   Total Incidents: ${incidentStats[0].total_incidents}`);
    console.log(`   Active: ${incidentStats[0].active_count}`);
    console.log(`   Dispatched: ${incidentStats[0].dispatched_count}`);
    console.log(`   Resolved: ${incidentStats[0].resolved_count}`);
    
    // Check data integrity
    const [dataIntegrity] = await connection.execute(`
      SELECT 
        (SELECT COUNT(*) FROM users WHERE role = 'user') as users_with_role,
        (SELECT COUNT(DISTINCT user_id) FROM vehicles) as users_with_vehicles,
        (SELECT COUNT(DISTINCT vehicle_id) FROM transactions) as vehicles_with_transactions
    `);
    
    console.log('\n🔍 Data Integrity:');
    console.log(`   Users with role: ${dataIntegrity[0].users_with_role}`);
    console.log(`   Users with vehicles: ${dataIntegrity[0].users_with_vehicles}`);
    console.log(`   Vehicles with transactions: ${dataIntegrity[0].vehicles_with_transactions}`);
    
    // Recent activity
    const [recentActivity] = await connection.execute(`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as transaction_count
      FROM transactions 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAYS)
      GROUP BY DATE(created_at)
      ORDER BY date DESC
      LIMIT 7
    `);
    
    console.log('\n📊 Recent Activity (Last 7 Days):');
    recentActivity.forEach(activity => {
      console.log(`   ${activity.date}: ${activity.transaction_count} transactions`);
    });
    
    connection.release();
    
    // Overall status
    const isSetupComplete = 
      userStats[0].total_users >= 6 && 
      vehicleStats[0].total_vehicles >= 6 && 
      transactionStats[0].total_transactions >= 10 &&
      incidentStats[0].total_incidents >= 5;
    
    console.log(`\n${isSetupComplete ? '✅' : '❌'} Setup Status: ${isSetupComplete ? 'COMPLETE' : 'INCOMPLETE'}`);
    
    if (isSetupComplete) {
      console.log('\n🎉 Your Smart Transport System is ready!');
      console.log('   Run "npm start" to launch the application');
      console.log('   Visit http://localhost:5001 to access the system');
    } else {
      console.log('\n⚠️  Setup appears incomplete. Run "npm run setup-complete" to fix.');
    }
    
  } catch (error) {
    console.error('❌ Verification failed:', error);
    console.log('\n🔧 Try running: npm run setup-complete');
  } finally {
    process.exit(0);
  }
}

// Run if called directly
if (require.main === module) {
  verifySetup();
}

module.exports = verifySetup;
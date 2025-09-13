const { initDatabase } = require('./server/database');
const ensureUsers = require('./ensure-users');

async function setupComplete() {
  console.log('🚀 Starting complete Smart Transport System setup...\n');
  
  try {
    // Step 1: Initialize database with tables
    console.log('📋 Step 1: Initializing database and creating tables...');
    await initDatabase();
    
    console.log('\n📋 Step 2: Ensuring all users are properly registered...');
    await ensureUsers();
    
    console.log('\n🎉 Setup completed successfully!');
    console.log('\n📝 What was set up:');
    console.log('   ✅ Database tables created');
    console.log('   ✅ Demo users registered with complete profiles');
    console.log('   ✅ Multiple vehicles per user');
    console.log('   ✅ Realistic transaction history (30 days)');
    console.log('   ✅ Active incidents for admin dashboard');
    console.log('   ✅ All data checks to prevent duplicates');
    
    console.log('\n🔧 Next steps:');
    console.log('   1. Run "npm start" to start the application');
    console.log('   2. Visit http://localhost:5001');
    console.log('   3. Login with demo credentials');
    
    console.log('\n🔑 Demo Credentials:');
    console.log('   👑 Admin: admin@example.com / admin123');
    console.log('   👤 Users: anjali@example.com, rajesh@example.com, priya@example.com, amit@example.com, sneha@example.com');
    console.log('   🔒 All user passwords: password123');
    
    console.log('\n💡 Features:');
    console.log('   🚗 Multi-vehicle support per user');
    console.log('   💳 Realistic transaction history');
    console.log('   📊 Admin dashboard with live stats');
    console.log('   🔒 Secure authentication');
    console.log('   📱 Responsive design');
    console.log('   ⚡ Real-time updates');
    
  } catch (error) {
    console.error('❌ Setup failed:', error);
    console.log('\n🔧 Troubleshooting:');
    console.log('   1. Ensure MySQL is running');
    console.log('   2. Check .env file configuration');
    console.log('   3. Verify database credentials');
    console.log('   4. Run "npm install" to install dependencies');
  }
}

// Run if called directly
if (require.main === module) {
  setupComplete().then(() => process.exit(0));
}

module.exports = setupComplete;
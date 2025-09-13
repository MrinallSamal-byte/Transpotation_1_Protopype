const axios = require('axios');

async function testAPITransactions() {
  try {
    // First login to get token
    console.log('Logging in as anjali@example.com...');
    const loginResponse = await axios.post('http://localhost:5001/api/login', {
      email: 'anjali@example.com',
      password: 'password123'
    });
    
    const token = loginResponse.data.token;
    console.log('Login successful!');
    
    // Test user dashboard API
    console.log('\nFetching user dashboard data...');
    const dashboardResponse = await axios.get('http://localhost:5001/api/user/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    const data = dashboardResponse.data;
    console.log(`\nDashboard API Response:`);
    console.log(`- Vehicles: ${data.vehicles.length}`);
    console.log(`- Recent Transactions: ${data.recentTransactions.length}`);
    
    if (data.recentTransactions.length > 0) {
      console.log('\nFirst 5 transactions:');
      data.recentTransactions.slice(0, 5).forEach((t, i) => {
        console.log(`  ${i+1}. ${t.type.toUpperCase()}: ₹${t.amount} at ${t.location} (Vehicle ID: ${t.vehicle_id})`);
      });
    } else {
      console.log('\n❌ No transactions found in API response!');
    }
    
    // Test individual vehicle transactions
    if (data.vehicles.length > 0) {
      const vehicleId = data.vehicles[0].id;
      console.log(`\nTesting transactions for vehicle ${vehicleId}...`);
      
      const vehicleTransactionsResponse = await axios.get(`http://localhost:5001/api/transactions/${vehicleId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      console.log(`Vehicle ${vehicleId} transactions: ${vehicleTransactionsResponse.data.length}`);
      if (vehicleTransactionsResponse.data.length > 0) {
        console.log('First 3 vehicle transactions:');
        vehicleTransactionsResponse.data.slice(0, 3).forEach((t, i) => {
          console.log(`  ${i+1}. ${t.type.toUpperCase()}: ₹${t.amount} at ${t.location}`);
        });
      }
    }
    
  } catch (error) {
    console.error('API Test Error:', error.response?.data || error.message);
  }
}

// Only run if server is running
testAPITransactions();
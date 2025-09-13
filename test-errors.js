/**
 * Error Handling Test Suite
 * Smart Transport System
 * 
 * This file contains test cases to demonstrate and validate
 * the comprehensive error handling implemented in the system.
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:5001/api';

// Test configuration
const testConfig = {
  timeout: 5000,
  validateStatus: () => true // Don't throw on HTTP error status
};

/**
 * Test Authentication Errors
 */
async function testAuthenticationErrors() {
  console.log('\n=== Testing Authentication Errors ===\n');

  // Test 1: Missing credentials
  console.log('1. Testing missing credentials...');
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {}, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 2: Invalid email format
  console.log('2. Testing invalid email format...');
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      email: 'invalid-email',
      password: 'password123'
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 3: Non-existent user
  console.log('3. Testing non-existent user...');
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      email: 'nonexistent@example.com',
      password: 'password123'
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 4: Wrong password
  console.log('4. Testing wrong password...');
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      email: 'admin@example.com',
      password: 'wrongpassword'
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 5: Password too short
  console.log('5. Testing password too short...');
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      email: 'admin@example.com',
      password: '12'
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }
}

/**
 * Test Signup Errors
 */
async function testSignupErrors() {
  console.log('\n=== Testing Signup Errors ===\n');

  // Test 1: Missing fields
  console.log('1. Testing missing fields...');
  try {
    const response = await axios.post(`${API_BASE_URL}/signup`, {
      name: 'Test User'
      // Missing email and password
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 2: Invalid name (too short)
  console.log('2. Testing invalid name (too short)...');
  try {
    const response = await axios.post(`${API_BASE_URL}/signup`, {
      name: 'A',
      email: 'test@example.com',
      password: 'password123'
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 3: Weak password
  console.log('3. Testing weak password...');
  try {
    const response = await axios.post(`${API_BASE_URL}/signup`, {
      name: 'Test User',
      email: 'test@example.com',
      password: '123'
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 4: Invalid email format
  console.log('4. Testing invalid email format...');
  try {
    const response = await axios.post(`${API_BASE_URL}/signup`, {
      name: 'Test User',
      email: 'invalid-email-format',
      password: 'password123'
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 5: Duplicate email
  console.log('5. Testing duplicate email...');
  try {
    const response = await axios.post(`${API_BASE_URL}/signup`, {
      name: 'Test User',
      email: 'admin@example.com', // This email should already exist
      password: 'differentpassword'
    }, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }
}

/**
 * Test Transaction Errors
 */
async function testTransactionErrors() {
  console.log('\n=== Testing Transaction Errors ===\n');

  // First, get a valid token
  let token = null;
  try {
    const loginResponse = await axios.post(`${API_BASE_URL}/login`, {
      email: 'admin@example.com',
      password: 'admin123'
    }, testConfig);
    
    if (loginResponse.status === 200) {
      token = loginResponse.data.token;
      console.log('Successfully logged in for transaction tests\n');
    } else {
      console.log('Failed to login for transaction tests\n');
      return;
    }
  } catch (error) {
    console.log(`Login failed: ${error.message}\n`);
    return;
  }

  const authConfig = {
    ...testConfig,
    headers: {
      'Authorization': `Bearer ${token}`
    }
  };

  // Test 1: Missing vehicle ID
  console.log('1. Testing missing vehicle ID...');
  try {
    const response = await axios.post(`${API_BASE_URL}/transactions`, {
      type: 'toll',
      amount: 100,
      location: 'Test Location'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 2: Invalid amount (negative)
  console.log('2. Testing invalid amount (negative)...');
  try {
    const response = await axios.post(`${API_BASE_URL}/transactions`, {
      vehicle_id: 1,
      type: 'toll',
      amount: -100,
      location: 'Test Location'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 3: Amount too high
  console.log('3. Testing amount too high...');
  try {
    const response = await axios.post(`${API_BASE_URL}/transactions`, {
      vehicle_id: 1,
      type: 'toll',
      amount: 60000,
      location: 'Test Location'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 4: Invalid transaction type
  console.log('4. Testing invalid transaction type...');
  try {
    const response = await axios.post(`${API_BASE_URL}/transactions`, {
      vehicle_id: 1,
      type: 'invalid_type',
      amount: 100,
      location: 'Test Location'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 5: Invalid vehicle ID
  console.log('5. Testing invalid vehicle ID...');
  try {
    const response = await axios.post(`${API_BASE_URL}/transactions`, {
      vehicle_id: 99999,
      type: 'toll',
      amount: 100,
      location: 'Test Location'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }
}

/**
 * Test Profile Update Errors
 */
async function testProfileUpdateErrors() {
  console.log('\n=== Testing Profile Update Errors ===\n');

  // First, get a valid token
  let token = null;
  try {
    const loginResponse = await axios.post(`${API_BASE_URL}/login`, {
      email: 'admin@example.com',
      password: 'admin123'
    }, testConfig);
    
    if (loginResponse.status === 200) {
      token = loginResponse.data.token;
      console.log('Successfully logged in for profile update tests\n');
    } else {
      console.log('Failed to login for profile update tests\n');
      return;
    }
  } catch (error) {
    console.log(`Login failed: ${error.message}\n`);
    return;
  }

  const authConfig = {
    ...testConfig,
    headers: {
      'Authorization': `Bearer ${token}`
    }
  };

  // Test 1: Missing name
  console.log('1. Testing missing name...');
  try {
    const response = await axios.put(`${API_BASE_URL}/user/profile`, {
      phone: '+91 98765 43210'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 2: Invalid name (too short)
  console.log('2. Testing invalid name (too short)...');
  try {
    const response = await axios.put(`${API_BASE_URL}/user/profile`, {
      name: 'A',
      phone: '+91 98765 43210'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 3: Invalid phone number
  console.log('3. Testing invalid phone number...');
  try {
    const response = await axios.put(`${API_BASE_URL}/user/profile`, {
      name: 'Test User',
      phone: '123'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 4: Invalid license number
  console.log('4. Testing invalid license number...');
  try {
    const response = await axios.put(`${API_BASE_URL}/user/profile`, {
      name: 'Test User',
      phone: '+91 98765 43210',
      licenseNumber: 'INVALID123'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 5: Expired license
  console.log('5. Testing expired license...');
  try {
    const response = await axios.put(`${API_BASE_URL}/user/profile`, {
      name: 'Test User',
      phone: '+91 98765 43210',
      licenseExpiry: '2020-01-01'
    }, authConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }
}

/**
 * Test Network Errors
 */
async function testNetworkErrors() {
  console.log('\n=== Testing Network Errors ===\n');

  // Test 1: Connection to non-existent server
  console.log('1. Testing connection to non-existent server...');
  try {
    const response = await axios.post('http://localhost:9999/api/login', {
      email: 'test@example.com',
      password: 'password123'
    }, { ...testConfig, timeout: 2000 });
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}`);
    console.log(`Error Code: ${error.code}\n`);
  }

  // Test 2: Timeout
  console.log('2. Testing request timeout...');
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      email: 'admin@example.com',
      password: 'admin123'
    }, { ...testConfig, timeout: 1 }); // Very short timeout
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}`);
    console.log(`Error Code: ${error.code}\n`);
  }
}

/**
 * Test Authorization Errors
 */
async function testAuthorizationErrors() {
  console.log('\n=== Testing Authorization Errors ===\n');

  // Test 1: No token provided
  console.log('1. Testing no token provided...');
  try {
    const response = await axios.get(`${API_BASE_URL}/user/dashboard`, testConfig);
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 2: Invalid token
  console.log('2. Testing invalid token...');
  try {
    const response = await axios.get(`${API_BASE_URL}/user/dashboard`, {
      ...testConfig,
      headers: {
        'Authorization': 'Bearer invalid_token_here'
      }
    });
    console.log(`Status: ${response.status}`);
    console.log(`Error: ${response.data.error}`);
    console.log(`Code: ${response.data.code}\n`);
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }

  // Test 3: Admin endpoint with user token
  console.log('3. Testing admin endpoint with user token...');
  try {
    // First get a user token
    const loginResponse = await axios.post(`${API_BASE_URL}/login`, {
      email: 'anjali@example.com',
      password: 'password123'
    }, testConfig);
    
    if (loginResponse.status === 200) {
      const userToken = loginResponse.data.token;
      
      // Try to access admin endpoint
      const response = await axios.get(`${API_BASE_URL}/admin/stats`, {
        ...testConfig,
        headers: {
          'Authorization': `Bearer ${userToken}`
        }
      });
      console.log(`Status: ${response.status}`);
      console.log(`Error: ${response.data.error}\n`);
    }
  } catch (error) {
    console.log(`Network Error: ${error.message}\n`);
  }
}

/**
 * Main test runner
 */
async function runAllTests() {
  console.log('🚀 Starting Error Handling Test Suite');
  console.log('=====================================');

  try {
    await testAuthenticationErrors();
    await testSignupErrors();
    await testTransactionErrors();
    await testProfileUpdateErrors();
    await testNetworkErrors();
    await testAuthorizationErrors();
  } catch (error) {
    console.error('Test suite failed:', error.message);
  }

  console.log('\n✅ Error Handling Test Suite Completed');
  console.log('=====================================');
}

// Run tests if this file is executed directly
if (require.main === module) {
  runAllTests().catch(console.error);
}

module.exports = {
  testAuthenticationErrors,
  testSignupErrors,
  testTransactionErrors,
  testProfileUpdateErrors,
  testNetworkErrors,
  testAuthorizationErrors,
  runAllTests
};
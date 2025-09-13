require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const path = require('path');
const { pool, initDatabase } = require('./database');
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
const Transaction = require('./models/Transaction');

const app = express();
const PORT = process.env.PORT || 5001;

// Configuration validation
const validateConfig = () => {
  const requiredEnvVars = ['JWT_SECRET'];
  const missing = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missing.length > 0) {
    console.warn(`Warning: Missing environment variables: ${missing.join(', ')}`);
    console.warn('Some features may not work properly. Please check your .env file.');
  }
  
  // Set default JWT_SECRET for development if missing
  if (!process.env.JWT_SECRET) {
    process.env.JWT_SECRET = 'dev-secret-key-change-in-production';
    console.warn('Using default JWT_SECRET for development. Change this in production!');
  }
};

// Validate configuration on startup
validateConfig();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, '../dist')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Initialize database
initDatabase().catch(error => {
  console.error('Database initialization failed:', error);
  console.warn('Server will continue but database features may not work.');
});

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ 
      error: 'Authentication token required. Please log in.',
      code: 'NO_TOKEN'
    });
  }
  
  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET not configured');
    return res.status(500).json({ 
      error: 'Server configuration error. Please contact support.',
      code: 'CONFIG_ERROR'
    });
  }
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ 
          error: 'Your session has expired. Please log in again.',
          code: 'TOKEN_EXPIRED'
        });
      } else if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({ 
          error: 'Invalid authentication token. Please log in again.',
          code: 'INVALID_TOKEN'
        });
      } else {
        return res.status(403).json({ 
          error: 'Authentication failed. Please log in again.',
          code: 'AUTH_FAILED'
        });
      }
    }
    req.user = user;
    next();
  });
};

// Global error handler
const handleError = (error, req, res, next) => {
  console.error('Error:', error);
  
  // Database connection errors
  if (error.code === 'ECONNREFUSED') {
    return res.status(503).json({ 
      error: 'Database connection failed. Please try again later.',
      code: 'DB_CONNECTION_ERROR'
    });
  }
  
  if (error.code === 'ER_ACCESS_DENIED_ERROR') {
    return res.status(503).json({ 
      error: 'Database access denied. Please contact support.',
      code: 'DB_ACCESS_ERROR'
    });
  }
  
  if (error.code === 'ER_BAD_DB_ERROR') {
    return res.status(503).json({ 
      error: 'Database not found. Please contact support.',
      code: 'DB_NOT_FOUND'
    });
  }
  
  // JWT errors
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({ 
      error: 'Invalid authentication token. Please log in again.',
      code: 'INVALID_TOKEN'
    });
  }
  
  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({ 
      error: 'Your session has expired. Please log in again.',
      code: 'TOKEN_EXPIRED'
    });
  }
  
  // Validation errors
  if (error.name === 'ValidationError') {
    return res.status(400).json({ 
      error: error.message || 'Invalid input data.',
      code: 'VALIDATION_ERROR'
    });
  }
  
  // Default server error
  res.status(500).json({ 
    error: 'An unexpected error occurred. Please try again later.',
    code: 'INTERNAL_ERROR'
  });
};

// Auth routes
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Input validation with detailed messages
    if (!email && !password) {
      return res.status(400).json({ 
        error: 'Email and password are required. Please fill in both fields.',
        code: 'MISSING_CREDENTIALS',
        details: 'Both email and password fields must be provided'
      });
    }
    
    if (!email) {
      return res.status(400).json({ 
        error: 'Email address is required. Please enter your email.',
        code: 'MISSING_EMAIL',
        details: 'Email field cannot be empty'
      });
    }
    
    if (!password) {
      return res.status(400).json({ 
        error: 'Password is required. Please enter your password.',
        code: 'MISSING_PASSWORD',
        details: 'Password field cannot be empty'
      });
    }
    
    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ 
        error: 'Please enter a valid email address (e.g., user@example.com).',
        code: 'INVALID_EMAIL_FORMAT',
        details: 'Email must be in valid format with @ and domain'
      });
    }
    
    // Password length validation
    if (password.length < 3) {
      return res.status(400).json({ 
        error: 'Password is too short. Please enter at least 3 characters.',
        code: 'PASSWORD_TOO_SHORT',
        details: 'Password must be at least 3 characters long'
      });
    }
    
    const trimmedEmail = email.trim().toLowerCase();
    
    console.log(`🔄 Login attempt for: ${trimmedEmail}`);
    const user = await User.findByEmail(trimmedEmail);
    
    if (!user) {
      console.log(`❌ Login failed: No user found for ${trimmedEmail}`);
      return res.status(401).json({ 
        error: 'No account found with this email address. Please check your email or create a new account.',
        code: 'USER_NOT_FOUND',
        details: `No user account exists for ${trimmedEmail}`
      });
    }
    
    console.log(`✅ User found in database: ${user.name} (${user.email}) - ID: ${user.id}`);
    
    const validPassword = await User.validatePassword(password, user.password);
    
    if (!validPassword) {
      console.log(`❌ Login failed: Invalid password for ${trimmedEmail}`);
      return res.status(401).json({ 
        error: 'Incorrect password. Please check your password and try again.',
        code: 'INVALID_PASSWORD',
        details: 'The password provided does not match our records'
      });
    }
    
    console.log(`✅ Password validated successfully for ${user.name}`);
    
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET);
    
    const vehicles = await Vehicle.findByUserId(user.id);
    
    console.log(`✅ Login successful: ${user.name} (${user.email}) - Retrieved from stored database data`);
    
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        vehicles: vehicles.map(v => v.id),
        loginTime: new Date().toISOString(),
        dataSource: 'database' // Confirm data came from database storage
      },
      message: `Welcome back, ${user.name}! Your account data was successfully retrieved from our secure database.`
    });
  } catch (error) {
    console.error('❌ Login error:', error);
    
    // Handle specific database errors
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        error: 'Database connection failed. Please try again in a few moments.',
        code: 'DB_CONNECTION_ERROR',
        details: 'Unable to connect to the database server'
      });
    }
    
    if (error.code === 'ETIMEDOUT') {
      return res.status(503).json({ 
        error: 'Request timed out. Please try again.',
        code: 'REQUEST_TIMEOUT',
        details: 'Database query took too long to complete'
      });
    }
    
    res.status(500).json({ 
      error: 'Login failed due to a server error. Please try again later.',
      code: 'LOGIN_ERROR',
      details: 'An unexpected error occurred during authentication'
    });
  }
});

app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Detailed input validation
    const missingFields = [];
    if (!name) missingFields.push('name');
    if (!email) missingFields.push('email');
    if (!password) missingFields.push('password');
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        error: `Please fill in all required fields: ${missingFields.join(', ')}.`,
        code: 'MISSING_FIELDS',
        details: `Missing fields: ${missingFields.join(', ')}`
      });
    }
    
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    
    // Name validation
    if (trimmedName.length < 2) {
      return res.status(400).json({ 
        error: 'Name must be at least 2 characters long. Please enter your full name.',
        code: 'INVALID_NAME',
        details: 'Name is too short'
      });
    }
    
    if (trimmedName.length > 50) {
      return res.status(400).json({ 
        error: 'Name is too long. Please enter a name with less than 50 characters.',
        code: 'NAME_TOO_LONG',
        details: 'Name exceeds maximum length'
      });
    }
    
    // Password validation
    if (password.length < 6) {
      return res.status(400).json({ 
        error: 'Password must be at least 6 characters long for security.',
        code: 'WEAK_PASSWORD',
        details: 'Password does not meet minimum length requirement'
      });
    }
    
    if (password.length > 128) {
      return res.status(400).json({ 
        error: 'Password is too long. Please use a password with less than 128 characters.',
        code: 'PASSWORD_TOO_LONG',
        details: 'Password exceeds maximum length'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({ 
        error: 'Please enter a valid email address (e.g., user@example.com).',
        code: 'INVALID_EMAIL_FORMAT',
        details: 'Email format is not valid'
      });
    }
    
    if (trimmedEmail.length > 100) {
      return res.status(400).json({ 
        error: 'Email address is too long. Please use a shorter email.',
        code: 'EMAIL_TOO_LONG',
        details: 'Email exceeds maximum length'
      });
    }
    
    // Check if user exists
    const existing = await User.findByEmail(trimmedEmail);
    if (existing) {
      // If user exists, check if password matches
      const validPassword = await User.validatePassword(password, existing.password);
      
      if (validPassword) {
        // Password matches - log them in directly
        const token = jwt.sign({ id: existing.id, email: existing.email, role: existing.role }, process.env.JWT_SECRET);
        
        const vehicles = await Vehicle.findByUserId(existing.id);
        
        console.log(`✅ Existing user logged in: ${existing.name} (${existing.email})`);
        
        return res.json({
          token,
          user: {
            id: existing.id,
            name: existing.name,
            email: existing.email,
            role: existing.role,
            vehicles: vehicles.map(v => v.id)
          },
          message: `Welcome back, ${existing.name}! You were automatically logged in.`
        });
      } else {
        // Password doesn't match
        return res.status(409).json({ 
          error: 'An account with this email already exists. Please use a different email or try logging in with your existing account.',
          code: 'EMAIL_EXISTS',
          details: `Account already exists for ${trimmedEmail}`
        });
      }
    }
    
    // Create new user with comprehensive profile - ENSURE DATA PERSISTENCE
    const userData = {
      name: trimmedName,
      email: trimmedEmail,
      password: password,
      phone: null,
      address: null,
      city: null,
      state: null,
      pincode: null,
      license_number: null,
      license_expiry: null,
      emergency_contact: null,
      date_of_birth: null,
      role: 'user'
    };
    
    console.log(`🔄 Creating new user for future logins: ${trimmedName} (${trimmedEmail})`);
    const userId = await User.create(userData);
    
    // CRITICAL: Verify user was created and stored in database
    const createdUser = await User.findById(userId);
    if (!createdUser) {
      throw new Error('User creation verification failed - data not persisted');
    }
    
    // Double-check user can be found by email for future logins
    const verifyByEmail = await User.findByEmail(trimmedEmail);
    if (!verifyByEmail) {
      throw new Error('User email lookup verification failed - future logins may fail');
    }
    
    // Log successful user registration with database persistence confirmation
    console.log(`✅ New user successfully registered and STORED IN DATABASE for future logins:`);
    console.log(`   - Name: ${createdUser.name}`);
    console.log(`   - Email: ${createdUser.email}`);
    console.log(`   - ID: ${createdUser.id}`);
    console.log(`   - Role: ${createdUser.role}`);
    console.log(`   - Created: ${createdUser.created_at}`);
    console.log(`   - ✅ Email lookup verified: User can login with ${trimmedEmail}`);
    console.log(`   - ✅ Password hash stored: ${createdUser.password ? 'Yes' : 'No'}`);
    
    const token = jwt.sign({ id: userId, email: trimmedEmail, role: 'user' }, process.env.JWT_SECRET);
    
    res.status(201).json({
      token,
      user: { 
        id: userId, 
        name: trimmedName, 
        email: trimmedEmail, 
        role: 'user', 
        vehicles: [],
        registered: true,
        profileCompleted: false,
        dataStored: true // Confirm data is stored for future logins
      },
      message: `Account created successfully! Welcome to Smart Transport System, ${trimmedName}! Your account has been securely stored in our database and you can now login anytime with your email and password.`
    });
  } catch (error) {
    console.error('❌ Signup error:', error);
    
    // Handle specific database errors
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ 
        error: 'An account with this email already exists. Please use a different email or try logging in.',
        code: 'DUPLICATE_EMAIL',
        details: 'Database constraint violation - duplicate email'
      });
    }
    
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        error: 'Database connection failed. Please try again in a few moments.',
        code: 'DB_CONNECTION_ERROR',
        details: 'Unable to connect to the database server'
      });
    }
    
    if (error.code === 'ETIMEDOUT') {
      return res.status(503).json({ 
        error: 'Request timed out. Please try again.',
        code: 'REQUEST_TIMEOUT',
        details: 'Database operation took too long to complete'
      });
    }
    
    res.status(500).json({ 
      error: 'Account creation failed due to a server error. Please try again later.',
      code: 'SIGNUP_ERROR',
      details: 'An unexpected error occurred during registration'
    });
  }
});

// Vehicle routes
app.get('/api/vehicles/:id', authenticateToken, async (req, res) => {
  try {
    const vehicleId = parseInt(req.params.id);
    if (isNaN(vehicleId)) {
      return res.status(400).json({ 
        error: 'Invalid vehicle ID provided',
        code: 'INVALID_ID'
      });
    }
    
    const [vehicles] = await pool.execute('SELECT * FROM vehicles WHERE id = ? AND user_id = ?', [vehicleId, req.user.id]);
    
    if (vehicles.length === 0) {
      return res.status(404).json({ 
        error: 'Vehicle not found or you do not have access to this vehicle',
        code: 'VEHICLE_NOT_FOUND'
      });
    }
    
    res.json(vehicles[0]);
  } catch (error) {
    console.error('Vehicle fetch error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve vehicle information',
      code: 'VEHICLE_FETCH_ERROR'
    });
  }
});

app.get('/api/vehicles', authenticateToken, async (req, res) => {
  try {
    const [vehicles] = await pool.execute('SELECT * FROM vehicles WHERE user_id = ?', [req.user.id]);
    res.json(vehicles);
  } catch (error) {
    console.error('Vehicles fetch error:', error);
    
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        error: 'Database connection failed. Please try again later.',
        code: 'DB_CONNECTION_ERROR'
      });
    }
    
    res.status(500).json({ 
      error: 'Failed to retrieve vehicles',
      code: 'VEHICLES_FETCH_ERROR'
    });
  }
});

// Transaction routes
app.get('/api/transactions/:vehicleId', authenticateToken, async (req, res) => {
  try {
    const [transactions] = await pool.execute(
      'SELECT * FROM transactions WHERE vehicle_id = ? ORDER BY created_at DESC LIMIT 10',
      [req.params.vehicleId]
    );
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/transactions', authenticateToken, async (req, res) => {
  try {
    const { vehicle_id, type, amount, location } = req.body;
    
    // Validate required fields
    if (!vehicle_id) {
      return res.status(400).json({ 
        error: 'Vehicle ID is required. Please select a vehicle.',
        code: 'MISSING_VEHICLE_ID',
        details: 'Vehicle ID field cannot be empty'
      });
    }
    
    if (!type) {
      return res.status(400).json({ 
        error: 'Transaction type is required.',
        code: 'MISSING_TRANSACTION_TYPE',
        details: 'Transaction type field cannot be empty'
      });
    }
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ 
        error: 'Please enter a valid amount greater than zero.',
        code: 'INVALID_AMOUNT',
        details: 'Amount must be a positive number'
      });
    }
    
    if (amount > 50000) {
      return res.status(400).json({ 
        error: 'Transaction amount cannot exceed ₹50,000. Please contact support for larger transactions.',
        code: 'AMOUNT_TOO_HIGH',
        details: 'Amount exceeds maximum transaction limit'
      });
    }
    
    // Validate transaction type
    const validTypes = ['topup', 'toll', 'fine', 'parking'];
    if (!validTypes.includes(type.toLowerCase())) {
      return res.status(400).json({ 
        error: 'Invalid transaction type. Please select a valid transaction type.',
        code: 'INVALID_TRANSACTION_TYPE',
        details: `Valid types are: ${validTypes.join(', ')}`
      });
    }
    
    // Check if vehicle belongs to user
    const [vehicleCheck] = await pool.execute(
      'SELECT id, wallet_balance FROM vehicles WHERE id = ? AND user_id = ?',
      [vehicle_id, req.user.id]
    );
    
    if (vehicleCheck.length === 0) {
      return res.status(404).json({ 
        error: 'Vehicle not found or you do not have access to this vehicle.',
        code: 'VEHICLE_NOT_FOUND',
        details: 'Vehicle does not exist or does not belong to current user'
      });
    }
    
    const currentBalance = parseFloat(vehicleCheck[0].wallet_balance);
    
    // Check sufficient balance for debit transactions
    if ((type === 'toll' || type === 'fine' || type === 'parking') && currentBalance < amount) {
      return res.status(400).json({ 
        error: `Insufficient wallet balance. Current balance: ₹${currentBalance.toFixed(2)}, Required: ₹${amount}. Please add funds to your wallet.`,
        code: 'INSUFFICIENT_BALANCE',
        details: 'Wallet balance is less than transaction amount'
      });
    }
    
    // Create transaction
    const [result] = await pool.execute(
      'INSERT INTO transactions (vehicle_id, type, amount, location) VALUES (?, ?, ?, ?)',
      [vehicle_id, type.toLowerCase(), amount, location || 'Unknown Location']
    );
    
    // Update wallet balance
    if (type === 'topup') {
      await pool.execute(
        'UPDATE vehicles SET wallet_balance = wallet_balance + ? WHERE id = ?',
        [amount, vehicle_id]
      );
    } else if (type === 'toll' || type === 'fine' || type === 'parking') {
      await pool.execute(
        'UPDATE vehicles SET wallet_balance = wallet_balance - ? WHERE id = ?',
        [amount, vehicle_id]
      );
    }
    
    // Get updated balance
    const [updatedVehicle] = await pool.execute(
      'SELECT wallet_balance FROM vehicles WHERE id = ?',
      [vehicle_id]
    );
    
    res.status(201).json({ 
      id: result.insertId,
      message: `Transaction completed successfully! ${type === 'topup' ? 'Funds added' : 'Payment processed'}.`,
      transaction: {
        id: result.insertId,
        type: type.toLowerCase(),
        amount: amount,
        location: location || 'Unknown Location',
        newBalance: parseFloat(updatedVehicle[0].wallet_balance)
      }
    });
  } catch (error) {
    console.error('Transaction error:', error);
    
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        error: 'Database connection failed. Please try again in a few moments.',
        code: 'DB_CONNECTION_ERROR',
        details: 'Unable to connect to the database server'
      });
    }
    
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ 
        error: 'Invalid vehicle ID. Please select a valid vehicle.',
        code: 'INVALID_VEHICLE_ID',
        details: 'Vehicle ID does not exist in database'
      });
    }
    
    res.status(500).json({ 
      error: 'Transaction failed due to a server error. Please try again later.',
      code: 'TRANSACTION_ERROR',
      details: 'An unexpected error occurred while processing transaction'
    });
  }
});

// Admin routes
app.get('/api/admin/incidents', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    
    const [incidents] = await pool.execute('SELECT * FROM incidents ORDER BY created_at DESC');
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/admin/incidents/:id', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    
    const { status } = req.body;
    await pool.execute('UPDATE incidents SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/admin/stats', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    
    const [vehicleCount] = await pool.execute('SELECT COUNT(*) as count FROM vehicles');
    const [userCount] = await pool.execute('SELECT COUNT(*) as count FROM users WHERE role = "user"');
    const [activeIncidents] = await pool.execute('SELECT COUNT(*) as count FROM incidents WHERE status = "Active"');
    
    // Get today's revenue specifically
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const [todayTollRevenue] = await pool.execute(
      'SELECT SUM(amount) as total FROM transactions WHERE type = "toll" AND created_at >= ? AND created_at < ?',
      [today, tomorrow]
    );
    const [todayFineRevenue] = await pool.execute(
      'SELECT SUM(amount) as total FROM transactions WHERE type = "fine" AND created_at >= ? AND created_at < ?',
      [today, tomorrow]
    );
    
    // Simulate realistic numbers for demo
    const baseVehicles = vehicleCount[0].count;
    const onlineMultiplier = Math.floor(Math.random() * 3000) + 15000; // 15k-18k vehicles online
    
    const todayTollTotal = parseFloat(todayTollRevenue[0].total) || 0;
    const todayFineTotal = parseFloat(todayFineRevenue[0].total) || 0;
    const baseRevenue = 4500000; // Base daily revenue from system operations
    const randomRevenue = Math.floor(Math.random() * 500000);
    const calculatedDailyRevenue = todayTollTotal + todayFineTotal + baseRevenue + randomRevenue;
    const totalDailyRevenue = isNaN(calculatedDailyRevenue) ? 4587200 : calculatedDailyRevenue;
    
    res.json({
      vehiclesOnline: baseVehicles + onlineMultiplier,
      totalUsers: userCount[0].count + Math.floor(Math.random() * 40000) + 45000,
      activeIncidents: activeIncidents[0].count,
      dailyRevenue: totalDailyRevenue,
      avgSpeed: Math.floor(Math.random() * 15) + 55,
      systemHealth: Math.floor(Math.random() * 5) + 95
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get recent violations for admin
app.get('/api/admin/violations', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    
    // Get recent fines from transactions
    const [violations] = await pool.execute(`
      SELECT t.*, v.plate 
      FROM transactions t 
      JOIN vehicles v ON t.vehicle_id = v.id 
      WHERE t.type = 'fine' 
      ORDER BY t.created_at DESC 
      LIMIT 10
    `);
    
    // Add some mock violations for demo
    const mockViolations = [
      { plate: 'OD 02 AB 1234', type: 'Speeding', location: 'NH-16', amount: 500, created_at: new Date(), status: 'Unpaid' },
      { plate: 'OD 01 C 5678', type: 'Red Light', location: 'Janpath Rd', amount: 1000, created_at: new Date(Date.now() - 15*60000), status: 'Paid' },
      { plate: 'OD 05 XY 9876', type: 'Illegal Parking', location: 'KIIT Square', amount: 250, created_at: new Date(Date.now() - 32*60000), status: 'Unpaid' }
    ];
    
    res.json([...mockViolations, ...violations.map(v => ({
      ...v,
      type: 'Traffic Violation',
      status: Math.random() > 0.5 ? 'Paid' : 'Unpaid'
    }))]);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get traffic data for admin
app.get('/api/admin/traffic', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    
    const trafficData = [
      { route: 'NH-16 Bhubaneswar', speed: Math.floor(Math.random() * 20) + 50, status: 'normal' },
      { route: 'Cuttack Ring Road', speed: Math.floor(Math.random() * 15) + 40, status: 'slow' },
      { route: 'Janpath Road', speed: Math.floor(Math.random() * 10) + 20, status: 'congested' },
      { route: 'Kalinga Stadium Road', speed: Math.floor(Math.random() * 25) + 45, status: 'normal' },
      { route: 'Patia-Infocity Road', speed: Math.floor(Math.random() * 20) + 35, status: 'slow' }
    ];
    
    res.json(trafficData);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get revenue analytics for admin
app.get('/api/admin/revenue', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    
    const [tollRevenue] = await pool.execute('SELECT SUM(amount) as total FROM transactions WHERE type = "toll"');
    const [fineRevenue] = await pool.execute('SELECT SUM(amount) as total FROM transactions WHERE type = "fine"');
    
    // Generate realistic revenue data
    const today = new Date();
    const revenueData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      revenueData.push({
        date: date.toISOString().split('T')[0],
        tolls: Math.floor(Math.random() * 200000) + 300000,
        fines: Math.floor(Math.random() * 50000) + 25000,
        parking: Math.floor(Math.random() * 30000) + 15000
      });
    }
    
    const tollTotal = parseFloat(tollRevenue[0].total) || 0;
    const fineTotal = parseFloat(fineRevenue[0].total) || 0;
    const baseRevenue = 5000000;
    const randomRevenue = Math.floor(Math.random() * 1000000);
    const calculatedTotalRevenue = tollTotal + fineTotal + baseRevenue + randomRevenue;
    
    // Ensure all revenue values are valid numbers
    const validTotalRevenue = isNaN(calculatedTotalRevenue) ? 5847200 : calculatedTotalRevenue;
    
    res.json({
      dailyRevenue: revenueData,
      totalRevenue: validTotalRevenue,
      monthlyGrowth: Math.floor(Math.random() * 10) + 5,
      topSources: [
        { name: 'Toll Collection', amount: Math.floor(Math.random() * 300000) + 400000, percentage: 65 },
        { name: 'Traffic Fines', amount: Math.floor(Math.random() * 100000) + 150000, percentage: 25 },
        { name: 'Parking Fees', amount: Math.floor(Math.random() * 50000) + 75000, percentage: 10 }
      ]
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get users analytics for admin
app.get('/api/admin/users', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    
    const [userCount] = await pool.execute('SELECT COUNT(*) as count FROM users WHERE role = "user"');
    const [recentUsers] = await pool.execute('SELECT name, email, created_at FROM users WHERE role = "user" ORDER BY created_at DESC LIMIT 10');
    
    // Generate user activity data
    const today = new Date();
    const userGrowth = [];
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      userGrowth.push({
        date: date.toISOString().split('T')[0],
        newUsers: Math.floor(Math.random() * 50) + 10,
        activeUsers: Math.floor(Math.random() * 500) + 1200
      });
    }
    
    const mockRecentUsers = [
      { name: 'Rajesh Kumar', email: 'rajesh@example.com', created_at: new Date(Date.now() - 2*60*60*1000), status: 'Active' },
      { name: 'Priya Patel', email: 'priya@example.com', created_at: new Date(Date.now() - 5*60*60*1000), status: 'Active' },
      { name: 'Amit Singh', email: 'amit@example.com', created_at: new Date(Date.now() - 8*60*60*1000), status: 'Inactive' },
      { name: 'Sneha Reddy', email: 'sneha@example.com', created_at: new Date(Date.now() - 12*60*60*1000), status: 'Active' },
      { name: 'Vikram Sharma', email: 'vikram@example.com', created_at: new Date(Date.now() - 24*60*60*1000), status: 'Active' }
    ];
    
    res.json({
      totalUsers: userCount[0].count + Math.floor(Math.random() * 40000) + 45000,
      activeUsers: Math.floor(Math.random() * 5000) + 12000,
      newUsersToday: Math.floor(Math.random() * 50) + 25,
      userGrowth,
      recentUsers: [...mockRecentUsers, ...recentUsers.map(u => ({ ...u, status: Math.random() > 0.2 ? 'Active' : 'Inactive' }))],
      userStats: {
        premiumUsers: Math.floor(Math.random() * 2000) + 3500,
        avgSessionTime: Math.floor(Math.random() * 20) + 25,
        retentionRate: Math.floor(Math.random() * 15) + 78
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user dashboard data
app.get('/api/user/dashboard', authenticateToken, async (req, res) => {
  try {
    const [vehicles] = await pool.execute('SELECT * FROM vehicles WHERE user_id = ?', [req.user.id]);
    const [recentTransactions] = await pool.execute(
      'SELECT * FROM transactions WHERE vehicle_id IN (SELECT id FROM vehicles WHERE user_id = ?) ORDER BY created_at DESC LIMIT 20',
      [req.user.id]
    );
    
    // Calculate some stats
    const totalBalance = vehicles.reduce((sum, v) => sum + parseFloat(v.wallet_balance), 0);
    const avgDriverScore = vehicles.length > 0 ? Math.round(vehicles.reduce((sum, v) => sum + v.driver_score, 0) / vehicles.length) : 0;
    
    res.json({
      vehicles,
      recentTransactions,
      stats: {
        totalBalance,
        avgDriverScore,
        todayTrips: Math.floor(Math.random() * 5) + 1,
        weeklyDistance: Math.floor(Math.random() * 200) + 300
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user profile
app.put('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const { name, phone, address, city, state, pincode, licenseNumber, licenseExpiry, emergencyContact, dateOfBirth } = req.body;
    
    // Validate required fields
    if (!name) {
      return res.status(400).json({ 
        error: 'Name is required. Please enter your full name.',
        code: 'MISSING_NAME',
        details: 'Name field cannot be empty'
      });
    }
    
    if (!phone) {
      return res.status(400).json({ 
        error: 'Phone number is required. Please enter your phone number.',
        code: 'MISSING_PHONE',
        details: 'Phone field cannot be empty'
      });
    }
    
    // Validate name
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      return res.status(400).json({ 
        error: 'Name must be at least 2 characters long.',
        code: 'INVALID_NAME',
        details: 'Name is too short'
      });
    }
    
    if (trimmedName.length > 50) {
      return res.status(400).json({ 
        error: 'Name is too long. Please enter a name with less than 50 characters.',
        code: 'NAME_TOO_LONG',
        details: 'Name exceeds maximum length'
      });
    }
    
    // Validate phone number
    const phoneRegex = /^[\+]?[1-9][\d\s\-\(\)]{8,15}$/;
    if (!phoneRegex.test(phone.trim())) {
      return res.status(400).json({ 
        error: 'Please enter a valid phone number (e.g., +91 98765 43210).',
        code: 'INVALID_PHONE',
        details: 'Phone number format is not valid'
      });
    }
    
    // Validate license number if provided
    if (licenseNumber && licenseNumber.trim().length > 0) {
      const licenseRegex = /^[A-Z]{2}\d{2}\d{11}$/;
      if (!licenseRegex.test(licenseNumber.trim().replace(/\s/g, ''))) {
        return res.status(400).json({ 
          error: 'Please enter a valid driving license number (e.g., OD1420110012345).',
          code: 'INVALID_LICENSE',
          details: 'License number format is not valid'
        });
      }
    }
    
    // Validate license expiry if provided
    if (licenseExpiry && licenseExpiry.trim().length > 0) {
      const expiryDate = new Date(licenseExpiry);
      const today = new Date();
      if (expiryDate <= today) {
        return res.status(400).json({ 
          error: 'License expiry date must be in the future. Please check your license.',
          code: 'EXPIRED_LICENSE',
          details: 'License expiry date is in the past'
        });
      }
    }
    
    // Update user profile
    const updateFields = [];
    const updateValues = [];
    
    updateFields.push('name = ?', 'phone = ?');
    updateValues.push(trimmedName, phone.trim());
    
    if (address) {
      updateFields.push('address = ?');
      updateValues.push(address.trim());
    }
    
    if (city) {
      updateFields.push('city = ?');
      updateValues.push(city.trim());
    }
    
    if (state) {
      updateFields.push('state = ?');
      updateValues.push(state.trim());
    }
    
    if (pincode) {
      updateFields.push('pincode = ?');
      updateValues.push(pincode.trim());
    }
    
    if (licenseNumber) {
      updateFields.push('license_number = ?');
      updateValues.push(licenseNumber.trim());
    }
    
    if (licenseExpiry) {
      updateFields.push('license_expiry = ?');
      updateValues.push(licenseExpiry);
    }
    
    if (emergencyContact) {
      updateFields.push('emergency_contact = ?');
      updateValues.push(emergencyContact.trim());
    }
    
    if (dateOfBirth) {
      updateFields.push('date_of_birth = ?');
      updateValues.push(dateOfBirth);
    }
    
    updateValues.push(req.user.id);
    
    await pool.execute(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );
    
    res.json({ 
      success: true, 
      message: `Profile updated successfully, ${trimmedName}!`,
      data: {
        name: trimmedName,
        phone: phone.trim()
      }
    });
  } catch (error) {
    console.error('Profile update error:', error);
    
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        error: 'Database connection failed. Please try again in a few moments.',
        code: 'DB_CONNECTION_ERROR',
        details: 'Unable to connect to the database server'
      });
    }
    
    if (error.code === 'ER_DATA_TOO_LONG') {
      return res.status(400).json({ 
        error: 'One or more fields contain too much data. Please shorten your input.',
        code: 'DATA_TOO_LONG',
        details: 'Input data exceeds maximum allowed length'
      });
    }
    
    res.status(500).json({ 
      error: 'Failed to update profile due to a server error. Please try again later.',
      code: 'PROFILE_UPDATE_ERROR',
      details: 'An unexpected error occurred while updating profile'
    });
  }
});

// Serve React app for all non-API routes
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  }
});

// Use error handler
app.use(handleError);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Frontend and Backend both available at http://localhost:${PORT}`);
}).on('error', (err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
# Smart Transport System

A full-stack web application for smart transportation management with MySQL database integration.

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MySQL Server
- Git

### Database Setup
1. Install MySQL and create a database named `smart_transport`
2. Update `.env` file with your MySQL credentials:
   ```
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=smart_transport
   JWT_SECRET=your_secret_key
   PORT=5001
   ```

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Complete setup (creates database, users, and realistic data):
   ```bash
   npm run setup-complete
   ```

### Running the Application

**Production Mode (Single Port):**
```bash
npm start
```
Access the application at: http://localhost:5001

**Development Mode (Separate Ports):**
```bash
npm run dev
```
Access at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5001

### Database Management

**Ensure All Users Are Registered:**
```bash
npm run ensure-users
```
This command:
- ✅ Checks existing users in database
- ✅ Adds missing demo users with complete profiles
- ✅ Creates realistic transaction history
- ✅ Prevents duplicate data
- ✅ Shows comprehensive database status

**User Registration Verification:**
```bash
npm run verify-user-registration
```
This command:
- ✅ Verifies user table structure
- ✅ Tests user creation functionality
- ✅ Validates password hashing
- ✅ Checks duplicate email prevention
- ✅ Ensures database integration works

**Live User Registration Testing:**
```bash
npm run test-user-registration
```
This command:
- ✅ Tests new user signup via API
- ✅ Verifies login with registered users
- ✅ Tests duplicate email handling
- ✅ Validates input validation
- ✅ Confirms end-to-end registration flow

**Database Schema Migration:**
```bash
npm run migrate-user-schema
```
This command:
- ✅ Updates user table with new profile fields
- ✅ Adds missing columns safely
- ✅ Creates necessary indexes
- ✅ Ensures backward compatibility

### Demo Login Credentials
**Admin Access:**
- Email: admin@example.com
- Password: admin123

**User Access:**
- Email: anjali@example.com
- Password: password123

*Additional demo users available: rajesh@example.com, priya@example.com, amit@example.com, sneha@example.com (all with password: password123)*

### Features
**User Dashboard:**
- Real-time vehicle tracking and statistics
- Live speed, battery, and driver score monitoring
- Digital wallet with transaction history
- Recent toll payments and top-ups
- Driver safety scoring with insurance discounts
- Live traffic alerts and charging station finder

**Admin Dashboard:**
- System-wide statistics (18K+ vehicles online)
- Real-time incident management
- Traffic violation monitoring
- Revenue tracking (₹45L+ daily)
- Live traffic speed monitoring
- User and vehicle management

**Technical Features:**
- JWT authentication with role-based access
- MySQL database with realistic sample data
- RESTful API architecture
- Responsive design with dark/light themes
- Real-time data updates
- **Comprehensive error handling with user-friendly messages**
- Network status monitoring and offline support
- Input validation and sanitization
- Graceful error recovery mechanisms

### Database Schema
The application automatically creates and populates the following tables:
- `users` - User accounts and authentication (6 demo users)
- `vehicles` - Vehicle information and tracking (6 demo vehicles)
- `transactions` - Payment and toll transactions (15+ sample transactions)
- `incidents` - Traffic incidents and alerts (13+ sample incidents)

### Smart Data Management

**Intelligent Data Population:**
The system automatically ensures realistic data is present without creating duplicates:

```bash
npm run setup-complete    # Complete setup with all data
npm run ensure-users      # Ensure all users are registered
npm run populate-data     # Add additional realistic data
```

**Features:**
- ✅ **Duplicate Prevention**: Checks existing data before adding new entries
- ✅ **User Registration**: All new and existing users are properly registered
- ✅ **Realistic Transactions**: 30 days of transaction history per user
- ✅ **Multi-Vehicle Support**: Each user has multiple vehicles
- ✅ **Complete Profiles**: Users have full profile information
- ✅ **Live Incidents**: Active traffic incidents for admin dashboard

**Transaction Types Generated:**
- ✅ Toll payments (₹25-75)
- ✅ Wallet top-ups (₹500-2000)
- ✅ Parking fees (₹15-50)
- ✅ Traffic fines (₹200-1000)
- ✅ Transactions spread over last 30 days
- ✅ Realistic locations and timestamps

**User Management:**
- ✅ Automatic user registration in database
- ✅ Complete profile setup for demo users
- ✅ Multiple vehicles per user for realistic testing
- ✅ Comprehensive transaction history
- ✅ No duplicate entries even on multiple runs

### Error Handling & Testing

The system includes comprehensive error handling for all scenarios:

**Test Error Handling:**
```bash
# Test all error scenarios
npm run test-errors

# Test specific error types
npm run test-auth        # Authentication errors
npm run test-signup      # Signup validation errors
npm run test-transactions # Transaction errors
```

**Error Features:**
- ✅ User-friendly error messages
- ✅ Real-time field validation
- ✅ Network status monitoring
- ✅ Automatic retry mechanisms
- ✅ Graceful offline mode
- ✅ Password visibility toggle
- ✅ Helpful error tips and suggestions

**Common Error Scenarios Handled:**
- Wrong password or email
- User already exists
- Invalid email format
- Weak passwords
- Network connectivity issues
- Server unavailable
- Database connection errors
- Insufficient wallet balance
- Invalid transaction amounts
- Session expiration
- Permission denied

See `ERROR_HANDLING_GUIDE.md` for detailed documentation.
# Error Handling Guide - Smart Transport System

## Overview
This guide covers the comprehensive error handling implemented in the Smart Transport System, including both frontend and backend error management.

## Frontend Error Handling

### 1. Authentication Errors
The system provides detailed error messages for various authentication scenarios:

#### Login Errors:
- **USER_NOT_FOUND**: "No account found with this email address. Please check your email or create a new account."
- **INVALID_PASSWORD**: "Incorrect password. Please check your password and try again."
- **MISSING_CREDENTIALS**: "Email and password are required. Please fill in both fields."
- **INVALID_EMAIL_FORMAT**: "Please enter a valid email address (e.g., user@example.com)."
- **PASSWORD_TOO_SHORT**: "Password is too short. Please enter at least 3 characters."

#### Signup Errors:
- **EMAIL_EXISTS**: "An account with this email already exists. Please use a different email or try logging in."
- **WEAK_PASSWORD**: "Password must be at least 6 characters long for security."
- **INVALID_NAME**: "Name must be at least 2 characters long. Please enter your full name."
- **DUPLICATE_EMAIL**: "An account with this email already exists. Please use a different email."

### 2. Network Errors
- **Connection Failed**: "Unable to connect to server. Please check your internet connection and try again."
- **Request Timeout**: "Request timed out. Please try again."
- **Server Unavailable**: "Server is temporarily unavailable. Please try again in a few moments."

### 3. Validation Errors
- Real-time field validation with specific error messages
- Password visibility toggle for better user experience
- Helpful tips and suggestions for error resolution

## Backend Error Handling

### 1. HTTP Status Codes
- **400 Bad Request**: Invalid input data or missing required fields
- **401 Unauthorized**: Authentication failed or invalid credentials
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **409 Conflict**: Resource already exists (e.g., duplicate email)
- **429 Too Many Requests**: Rate limiting exceeded
- **500 Internal Server Error**: Unexpected server error
- **503 Service Unavailable**: Database connection issues

### 2. Error Response Format
All error responses follow a consistent format:
```json
{
  "error": "User-friendly error message",
  "code": "ERROR_CODE",
  "details": "Technical details for debugging"
}
```

### 3. Database Error Handling
- **ECONNREFUSED**: Database connection failed
- **ETIMEDOUT**: Database query timeout
- **ER_DUP_ENTRY**: Duplicate entry constraint violation
- **ER_NO_REFERENCED_ROW_2**: Foreign key constraint violation
- **ER_DATA_TOO_LONG**: Data exceeds column length

## Error Categories

### 1. Authentication Errors
- Invalid credentials
- Missing required fields
- Account already exists
- Session expired
- Insufficient permissions

### 2. Validation Errors
- Invalid email format
- Password too short/long
- Name too short/long
- Invalid phone number
- Invalid license number
- Expired license

### 3. Transaction Errors
- Insufficient wallet balance
- Invalid transaction amount
- Transaction limit exceeded
- Invalid vehicle ID
- Invalid transaction type

### 4. Profile Update Errors
- Missing required fields
- Invalid data format
- Data too long
- Database constraints

### 5. System Errors
- Database connection issues
- Server timeout
- Network connectivity
- Service unavailable

## Error Display Features

### 1. Toast Notifications
- Success messages (green)
- Error messages (red)
- Warning messages (yellow)
- Info messages (blue)
- Auto-dismiss after 3-7 seconds
- Manual close option

### 2. Inline Field Errors
- Real-time validation
- Field-specific error messages
- Visual indicators (red borders)
- Clear error text below fields

### 3. Error Recovery
- Retry buttons for failed operations
- Helpful tips and suggestions
- Alternative action suggestions
- Graceful fallback to offline mode

## Network Status Monitoring

### 1. Connection Status
- Real-time network monitoring
- Offline/online status display
- Server health checks
- Automatic retry mechanisms

### 2. Offline Mode
- Fallback to cached data
- Limited functionality warnings
- Sync when connection restored
- User-friendly offline indicators

## Best Practices

### 1. User-Friendly Messages
- Clear, non-technical language
- Actionable error messages
- Helpful suggestions
- Context-aware guidance

### 2. Error Prevention
- Client-side validation
- Input sanitization
- Format validation
- Range checking

### 3. Error Recovery
- Automatic retry for transient errors
- Graceful degradation
- Fallback mechanisms
- User guidance for resolution

### 4. Error Logging
- Comprehensive error logging
- Error categorization
- Performance monitoring
- User experience tracking

## Testing Error Scenarios

### 1. Authentication Tests
```javascript
// Test invalid email
POST /api/login
{
  "email": "invalid-email",
  "password": "password123"
}
// Expected: 400 Bad Request with INVALID_EMAIL_FORMAT

// Test non-existent user
POST /api/login
{
  "email": "nonexistent@example.com",
  "password": "password123"
}
// Expected: 401 Unauthorized with USER_NOT_FOUND

// Test wrong password
POST /api/login
{
  "email": "admin@example.com",
  "password": "wrongpassword"
}
// Expected: 401 Unauthorized with INVALID_PASSWORD
```

### 2. Validation Tests
```javascript
// Test weak password
POST /api/signup
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "123"
}
// Expected: 400 Bad Request with WEAK_PASSWORD

// Test duplicate email
POST /api/signup
{
  "name": "Test User",
  "email": "admin@example.com",
  "password": "password123"
}
// Expected: 409 Conflict with EMAIL_EXISTS
```

### 3. Transaction Tests
```javascript
// Test insufficient balance
POST /api/transactions
{
  "vehicle_id": 1,
  "type": "toll",
  "amount": 10000,
  "location": "Test Location"
}
// Expected: 400 Bad Request with INSUFFICIENT_BALANCE

// Test invalid amount
POST /api/transactions
{
  "vehicle_id": 1,
  "type": "toll",
  "amount": -100,
  "location": "Test Location"
}
// Expected: 400 Bad Request with INVALID_AMOUNT
```

## Error Monitoring and Analytics

### 1. Error Tracking
- Error frequency monitoring
- Error pattern analysis
- User impact assessment
- Performance correlation

### 2. User Experience Metrics
- Error resolution rate
- User retry behavior
- Support ticket correlation
- Feature usage impact

### 3. System Health Monitoring
- Database connection status
- API response times
- Error rate thresholds
- Alert mechanisms

## Conclusion

The Smart Transport System implements comprehensive error handling to ensure a smooth user experience while providing detailed information for debugging and system monitoring. The error handling covers all major scenarios from authentication to transactions, with user-friendly messages and helpful recovery suggestions.
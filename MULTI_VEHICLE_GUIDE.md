# Multi-Vehicle Feature Guide

## Overview
The Smart Transport System now supports multiple vehicles per user, allowing users to manage and analyze different vehicles separately.

## Setup Instructions

### 1. Add Multiple Vehicles to Database
```bash
npm run add-vehicles
```

This command adds:
- **User 1 (Anjali)**: 3 vehicles total
  - Tata Nexon EV (existing)
  - Honda City (new)
  - Mahindra XUV400 EV (new)

- **User 2 (Rajesh)**: 2 vehicles total
  - Hyundai Creta (existing)
  - Maruti Swift (new)

- **User 3 (Priya)**: 2 vehicles total
  - Tata Tigor EV (new)
  - Hyundai i20 (new)

### 2. Test Multi-Vehicle Features

#### Login as Anjali (3 vehicles):
- Email: `anjali@example.com`
- Password: `password123`

#### Login as Rajesh (2 vehicles):
- Email: `rajesh@example.com`
- Password: `password123`

## Features Demonstrated

### 1. Dashboard Vehicle Selection
- **Location**: Dashboard page header
- **Functionality**: 
  - Dropdown selector appears when user has multiple vehicles
  - Switch between vehicles to view specific analytics
  - Real-time data updates based on selected vehicle
  - Vehicle-specific driver scores and wallet balances

### 2. Wallet Vehicle Management
- **Location**: Wallet page header
- **Functionality**:
  - Select vehicle to view its specific transactions
  - Vehicle-specific wallet balance display
  - Transaction history filtered by selected vehicle
  - Add funds to specific vehicle wallet

### 3. Safety Analysis per Vehicle
- **Location**: Safety page header
- **Functionality**:
  - Choose vehicle for driver score analysis
  - Vehicle-specific safety metrics
  - Individual driving event history
  - Per-vehicle insurance discount calculations

### 4. My Vehicles Section
- **Location**: Profile > My Vehicles tab
- **Functionality**:
  - Comprehensive view of all owned vehicles
  - Vehicle details: name, plate, type, status
  - Individual wallet balances and driver scores
  - Vehicle type indicators (EV/ICE with eco-friendly badges)
  - Quick actions: View Analytics, Edit vehicle
  - Add new vehicle option (coming soon)

## User Experience Improvements

### Visual Indicators
- **Vehicle Type Badges**: EV vehicles show green eco-friendly indicators
- **Status Indicators**: Active, Maintenance, Inactive status display
- **Driver Score Colors**: Green (85+), Yellow (70-84), Red (<70)
- **Vehicle Icons**: Different colors for EV (green) vs ICE (blue) vehicles

### Smart Defaults
- **Auto-Selection**: First vehicle automatically selected on login
- **Persistent Selection**: Selected vehicle remembered during session
- **Fallback Handling**: Graceful handling when no vehicles exist

### Enhanced Analytics
- **Vehicle-Specific Data**: All analytics filtered by selected vehicle
- **Comparative View**: Easy switching to compare vehicle performance
- **Transaction Isolation**: Each vehicle maintains separate transaction history
- **Balance Management**: Independent wallet balances per vehicle

## Technical Implementation

### Database Changes
- Enhanced vehicle table with additional fields
- Vehicle-specific transaction relationships
- User-vehicle ownership validation
- Multi-vehicle query optimization

### Frontend Enhancements
- Vehicle selector components across pages
- State management for selected vehicle
- Real-time data filtering by vehicle
- Responsive vehicle management interface

### API Improvements
- Vehicle ownership validation in all endpoints
- Vehicle-specific data filtering
- Enhanced error handling for multi-vehicle scenarios
- Optimized queries for better performance

## Testing Scenarios

### Test Case 1: Single Vehicle User
- Login with a user having only one vehicle
- Verify no vehicle selector appears
- Confirm all features work normally

### Test Case 2: Multi-Vehicle User
- Login with Anjali (3 vehicles)
- Test vehicle switching in Dashboard
- Verify wallet balances change per vehicle
- Check safety scores are vehicle-specific
- Navigate to Profile > My Vehicles

### Test Case 3: Vehicle Management
- View all vehicles in My Vehicles section
- Check vehicle details and status
- Test quick actions (View Analytics)
- Verify vehicle type indicators

### Test Case 4: Transaction Isolation
- Select different vehicles in Wallet page
- Verify transactions are filtered correctly
- Test adding funds to specific vehicle
- Check balance updates are vehicle-specific

## Future Enhancements

### Planned Features
- **Add Vehicle**: Complete vehicle registration flow
- **Edit Vehicle**: Modify vehicle details and settings
- **Vehicle Sharing**: Share vehicle access with family members
- **Fleet Management**: Business account multi-vehicle management
- **Vehicle Comparison**: Side-by-side vehicle performance analysis
- **Maintenance Tracking**: Vehicle-specific maintenance schedules
- **Insurance Integration**: Per-vehicle insurance management

### Advanced Analytics
- **Cross-Vehicle Analysis**: Compare performance across vehicles
- **Family Fleet Dashboard**: Household vehicle overview
- **Cost Analysis**: Per-vehicle operational cost tracking
- **Environmental Impact**: EV vs ICE environmental comparison
- **Usage Patterns**: Vehicle-specific usage analytics

## Troubleshooting

### Common Issues
1. **No Vehicle Selector**: User has only one vehicle (expected behavior)
2. **Empty Vehicle List**: Run `npm run add-vehicles` to populate data
3. **Transaction Not Showing**: Check vehicle selection in Wallet page
4. **Wrong Balance**: Ensure correct vehicle is selected

### Debug Commands
```bash
# Check vehicle count per user
npm run check-vehicles

# Reset vehicle data
npm run reset-vehicles

# Add sample transactions
npm run populate-data
```

## API Endpoints

### Vehicle Management
- `GET /api/vehicles` - Get user's vehicles
- `GET /api/vehicles/:id` - Get specific vehicle
- `GET /api/transactions/:vehicleId` - Get vehicle transactions
- `POST /api/transactions` - Create vehicle transaction

### User Dashboard
- `GET /api/user/dashboard` - Get multi-vehicle dashboard data
- Includes all vehicles and their respective data

This multi-vehicle feature significantly enhances the user experience by providing granular control and analysis capabilities for users with multiple vehicles.
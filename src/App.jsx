import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar } from 'recharts';
import { Car, Shield, AlertTriangle, Wallet, MapPin, Users, Zap, DollarSign, Settings, Sun, Moon, LayoutDashboard, User as UserIcon, LogOut, ChevronRight, ArrowUp, ArrowDown, BatteryCharging, Siren, Search, Activity, Globe, BrainCircuit, UserPlus, Clock, Lock, CheckCircle, TrendingUp, Target, Gift, Star } from 'lucide-react';

// Enhanced Mock Data with Realistic Numbers
const mockUsers = {
  'anjali@example.com': {
    name: 'Anjali Sharma',
    email: 'anjali@example.com',
    password: 'password123',
    role: 'user',
    vehicles: [101, 102],
    joinDate: '2023-03-15',
    totalTrips: 1247,
    totalDistance: 18650,
    carbonSaved: 2.4,
    achievements: ['Eco Driver', 'Safe Driver', '1000 Trips'],
    phone: '+91 98765 43210',
    address: 'Plot 123, Patia, Bhubaneswar, Odisha 751024',
    emergencyContact: '+91 87654 32109',
    licenseNumber: 'OD1420230045678',
    licenseExpiry: '2029-03-15',
    membershipTier: 'Premium',
    referralCode: 'ANJALI2023',
    totalSavings: 15420,
    insuranceDiscount: 15,
    loyaltyPoints: 2450,

    occupation: 'Software Engineer',
    company: 'Tech Solutions Pvt Ltd',
    preferredRoutes: ['Home to Office', 'Office to Mall', 'Weekend Trips'],
    drivingExperience: '8 years',
    favoriteDestinations: ['Puri Beach', 'Konark Temple', 'Chilika Lake'],
    monthlyBudget: 3500,
    ecoScore: 92,
    safetyRating: 4.8,
    communityRank: 15,
    streakDays: 45,
    lastLogin: '2024-12-07 09:30 AM'
  },
  'user@example.com': {
    name: 'Demo User',
    email: 'user@example.com',
    password: 'password123',
    role: 'user',
    vehicles: [101],
    joinDate: '2024-01-15',
    totalTrips: 456,
    totalDistance: 8920,
    carbonSaved: 1.2,
    achievements: ['New Driver', 'Safe Driver'],
    phone: '+91 98765 43211',
    address: 'Flat 45B, Saheed Nagar, Bhubaneswar, Odisha 751007',
    emergencyContact: '+91 87654 32110',
    licenseNumber: 'OD1420240012345',
    licenseExpiry: '2030-01-15',
    membershipTier: 'Standard',
    referralCode: 'DEMO2024',
    totalSavings: 3240,
    insuranceDiscount: 8,
    loyaltyPoints: 890,

    occupation: 'Marketing Executive',
    company: 'Creative Agency',
    preferredRoutes: ['Home to Office'],
    drivingExperience: '3 years',
    favoriteDestinations: ['City Mall', 'Airport'],
    monthlyBudget: 2000,
    ecoScore: 78,
    safetyRating: 4.2,
    communityRank: 156,
    streakDays: 12,
    lastLogin: '2024-12-07 08:15 AM'
  }
};

const mockAdmins = {
    'admin@example.com': {
        name: 'System Administrator',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
    }
};

const mockVehicles = {
  101: {
    name: 'Tata Nexon EV',
    plate: 'OD 02 AB 1234',
    type: 'EV',
    owner: 'Anjali Sharma',
    driverScore: 88,
    walletBalance: 1250.75,
    lat: 20.354, 
    lng: 85.818,
    year: 2023,
    mileage: 15420,
    lastService: '2024-11-15',
    insurance: 'Active',
    efficiency: 4.2,
    co2Saved: 1240,
    monthlyStats: {
      trips: 89,
      distance: 1456,
      avgSpeed: 42,
      fuelSaved: 87,
      tollsPaid: 340
    },
    driverScoreHistory: [
      { name: 'Jul', score: 82 }, { name: 'Aug', score: 85 }, { name: 'Sep', score: 83 },
      { name: 'Oct', score: 88 }, { name: 'Nov', score: 90 }, { name: 'Dec', score: 88 },
    ],
    weeklyDistance: [
      { day: 'Mon', distance: 45 }, { day: 'Tue', distance: 67 }, { day: 'Wed', distance: 23 },
      { day: 'Thu', distance: 89 }, { day: 'Fri', distance: 56 }, { day: 'Sat', distance: 34 }, { day: 'Sun', distance: 12 }
    ],
    speedProfile: [
      { time: '06:00', speed: 0 }, { time: '08:00', speed: 45 }, { time: '10:00', speed: 60 },
      { time: '12:00', speed: 35 }, { time: '14:00', speed: 50 }, { time: '16:00', speed: 40 },
      { time: '18:00', speed: 55 }, { time: '20:00', speed: 25 }, { time: '22:00', speed: 0 }
    ]
  },
  102: {
    name: 'Hyundai Creta',
    plate: 'OD 01 C 5678',
    type: 'ICE',
    owner: 'Anjali Sharma',
    driverScore: 76,
    walletBalance: 875.50,
    lat: 20.27,
    lng: 85.82,
    year: 2022,
    mileage: 28750,
    lastService: '2024-10-20',
    insurance: 'Active',
    efficiency: 16.8,
    co2Emitted: 890,
    monthlyStats: {
      trips: 67,
      distance: 1123,
      avgSpeed: 38,
      fuelUsed: 67,
      tollsPaid: 280
    },
    driverScoreHistory: [
      { name: 'Jul', score: 75 }, { name: 'Aug', score: 72 }, { name: 'Sep', score: 78 },
      { name: 'Oct', score: 75 }, { name: 'Nov', score: 79 }, { name: 'Dec', score: 76 },
    ],
    weeklyDistance: [
      { day: 'Mon', distance: 38 }, { day: 'Tue', distance: 52 }, { day: 'Wed', distance: 19 },
      { day: 'Thu', distance: 71 }, { day: 'Fri', distance: 43 }, { day: 'Sat', distance: 28 }, { day: 'Sun', distance: 8 }
    ],
    speedProfile: [
      { time: '06:00', speed: 0 }, { time: '08:00', speed: 40 }, { time: '10:00', speed: 55 },
      { time: '12:00', speed: 30 }, { time: '14:00', speed: 45 }, { time: '16:00', speed: 35 },
      { time: '18:00', speed: 50 }, { time: '20:00', speed: 20 }, { time: '22:00', speed: 0 }
    ]
  }
};

const mockWalletTransactions = [
  { id: 1, type: 'Toll', location: 'NH-16, Bhubaneswar', amount: -65.00, date: '2024-12-07 10:15 AM', category: 'Highway', method: 'Auto-debit', receipt: 'TXN001234', vehicle: 'OD 02 AB 1234', status: 'Completed', merchantId: 'NHAI_BBS_001' },
  { id: 2, type: 'Top-up', location: 'Online Payment', amount: 500.00, date: '2024-12-06 08:00 PM', category: 'Wallet', method: 'UPI', receipt: 'TXN001235', cashback: 25, status: 'Completed', upiId: 'anjali@paytm' },
  { id: 3, type: 'Toll', location: 'Puri-Konark Marine Drive', amount: -40.00, date: '2024-12-05 01:20 PM', category: 'Highway', method: 'Auto-debit', receipt: 'TXN001236', vehicle: 'OD 02 AB 1234', status: 'Completed', merchantId: 'NHAI_PKD_002' },
  { id: 4, type: 'Parking', location: 'City Center Mall', amount: -25.00, date: '2024-12-05 11:30 AM', category: 'Parking', method: 'QR Code', receipt: 'TXN001237', duration: '2h 15m', status: 'Completed', parkingSlot: 'B2-45' },
  { id: 5, type: 'Toll', location: 'NH-57, Khurda', amount: -80.00, date: '2024-12-04 09:05 AM', category: 'Highway', method: 'Auto-debit', receipt: 'TXN001238', vehicle: 'OD 01 C 5678', status: 'Completed', merchantId: 'NHAI_KDA_003' },
  { id: 6, type: 'Fine', location: 'Janpath Signal', amount: -200.00, date: '2024-12-03 07:45 PM', category: 'Violation', method: 'Auto-debit', receipt: 'TXN001239', violation: 'Signal Jump', vehicle: 'OD 02 AB 1234', status: 'Completed', challanNo: 'CH2024120301' },
  { id: 7, type: 'Charging', location: 'Tata Power Station', amount: -180.00, date: '2024-11-28 11:20 AM', category: 'Charging', method: 'Auto-debit', receipt: 'TXN001240', units: '22.5 kWh', duration: '45 min', status: 'Completed', chargerId: 'TP_BBS_001' },
  { id: 8, type: 'Top-up', location: 'UPI Payment', amount: 1000.00, date: '2024-12-01 09:15 AM', category: 'Wallet', method: 'UPI', receipt: 'TXN001241', cashback: 50, status: 'Completed', upiId: 'anjali@paytm' },
  { id: 9, type: 'Subscription', location: 'Premium Plan', amount: -299.00, date: '2024-11-30 12:00 PM', category: 'Service', method: 'Auto-debit', receipt: 'TXN001242', plan: 'Monthly Premium', status: 'Completed', validTill: '2024-12-30' },
  { id: 10, type: 'Refund', location: 'Cancelled Trip', amount: 45.00, date: '2024-11-29 03:30 PM', category: 'Refund', method: 'Auto-credit', receipt: 'TXN001243', reason: 'Trip cancelled', status: 'Completed', originalTxn: 'TXN001200' },
  { id: 11, type: 'Insurance', location: 'Vehicle Insurance', amount: -1200.00, date: '2024-11-25 09:00 AM', category: 'Insurance', method: 'Auto-debit', receipt: 'TXN001244', policy: 'Comprehensive', status: 'Completed', policyNo: 'POL2024110001' },
  { id: 12, type: 'Maintenance', location: 'Service Center', amount: -850.00, date: '2024-11-20 02:15 PM', category: 'Service', method: 'Card', receipt: 'TXN001245', service: 'Oil Change + Check', status: 'Completed', serviceId: 'SVC2024110020' },
  { id: 13, type: 'Reward', location: 'Eco Driving Bonus', amount: 100.00, date: '2024-11-18 06:00 PM', category: 'Reward', method: 'Auto-credit', receipt: 'TXN001246', achievement: 'Eco Driver', status: 'Completed', rewardType: 'Monthly Bonus' },
  { id: 14, type: 'Toll', location: 'Eastern Peripheral Expressway', amount: -95.00, date: '2024-11-15 08:45 AM', category: 'Highway', method: 'Auto-debit', receipt: 'TXN001247', vehicle: 'OD 02 AB 1234', status: 'Completed', merchantId: 'NHAI_EPE_004' },
  { id: 15, type: 'Fuel', location: 'Indian Oil Pump', amount: -2400.00, date: '2024-11-12 07:30 AM', category: 'Fuel', method: 'Card', receipt: 'TXN001248', liters: '40L', vehicle: 'OD 01 C 5678', status: 'Completed', pumpId: 'IOC_BBS_012' },
  { id: 16, type: 'Emergency', location: 'Roadside Assistance', amount: -150.00, date: '2024-11-10 03:45 PM', category: 'Service', method: 'Auto-debit', receipt: 'TXN001249', service: 'Tire Change', status: 'Completed', assistanceId: 'RSA2024111001' },
  { id: 17, type: 'Cashback', location: 'Monthly Reward', amount: 75.00, date: '2024-11-01 12:00 PM', category: 'Reward', method: 'Auto-credit', receipt: 'TXN001250', rewardType: 'Loyalty Points', status: 'Completed', pointsUsed: 750 },
  { id: 18, type: 'Toll', location: 'Bhubaneswar Bypass', amount: -35.00, date: '2024-10-28 07:30 AM', category: 'Highway', method: 'Auto-debit', receipt: 'TXN001251', vehicle: 'OD 02 AB 1234', status: 'Completed', merchantId: 'NHAI_BBP_005' },
  { id: 19, type: 'Parking', location: 'Airport Parking', amount: -120.00, date: '2024-10-25 06:15 AM', category: 'Parking', method: 'Card', receipt: 'TXN001252', duration: '8h 30m', status: 'Completed', parkingSlot: 'T1-A-123' },
  { id: 20, type: 'Fine', location: 'Speed Camera NH-16', amount: -500.00, date: '2024-10-20 02:20 PM', category: 'Violation', method: 'Auto-debit', receipt: 'TXN001253', violation: 'Over Speeding', vehicle: 'OD 01 C 5678', status: 'Completed', challanNo: 'CH2024102001' }
];

const mockSpendingAnalysis = {
  thisMonth: {
    total: 1840,
    categories: [
      { name: 'Tolls', amount: 520, percentage: 28.3, color: '#8884d8' },
      { name: 'Fuel/Charging', amount: 680, percentage: 37.0, color: '#82ca9d' },
      { name: 'Parking', amount: 340, percentage: 18.5, color: '#ffc658' },
      { name: 'Fines', amount: 200, percentage: 10.9, color: '#ff7300' },
      { name: 'Maintenance', amount: 100, percentage: 5.4, color: '#00ff88' }
    ]
  },
  lastSixMonths: [
    { month: 'Jul', amount: 1650 }, { month: 'Aug', amount: 1890 }, { month: 'Sep', amount: 1420 },
    { month: 'Oct', amount: 2100 }, { month: 'Nov', amount: 1780 }, { month: 'Dec', amount: 1840 }
  ]
};

const mockDrivingEvents = [
    { type: 'Harsh Braking', location: 'Janpath Rd', time: '10:12 AM', scoreImpact: -1, severity: 'Medium' },
    { type: 'Speeding', location: 'NH-16', time: '9:45 AM', details: '68km/h in a 60km/h zone', scoreImpact: -2, severity: 'High' },
    { type: 'Smooth Driving', location: 'Cuttack-Puri Rd', time: 'Yesterday', details: 'Consistent speed and braking', scoreImpact: +1, severity: 'Good' },
    { type: 'Eco Driving', location: 'Ring Road', time: '3 hours ago', details: 'Optimal acceleration pattern', scoreImpact: +2, severity: 'Excellent' },
    { type: 'Safe Following', location: 'Bomikhal Flyover', time: 'Yesterday 2:15 PM', details: 'Maintained safe distance', scoreImpact: +1, severity: 'Good' }
];

const mockSafetyMetrics = {
  weeklyScores: [
    { day: 'Mon', score: 85 }, { day: 'Tue', score: 88 }, { day: 'Wed', score: 82 },
    { day: 'Thu', score: 90 }, { day: 'Fri', score: 87 }, { day: 'Sat', score: 89 }, { day: 'Sun', score: 91 }
  ],
  behaviorBreakdown: [
    { behavior: 'Safe Speed', percentage: 92, color: '#22c55e' },
    { behavior: 'Smooth Braking', percentage: 85, color: '#3b82f6' },
    { behavior: 'Gentle Acceleration', percentage: 78, color: '#f59e0b' },
    { behavior: 'Safe Following', percentage: 88, color: '#8b5cf6' },
    { behavior: 'Signal Compliance', percentage: 95, color: '#06b6d4' }
  ]
};

const mockChargingStations = [
    { id: 1, name: 'Tata Power Charging', location: 'KIIT Square', available: 3, total: 5, type: 'Fast', lat: 20.354, lng: 85.818, distance: '1.2 km', price: '₹8/kWh', rating: 4.5 },
    { id: 2, name: 'ChargeZone', location: 'Esplanade One Mall', available: 1, total: 4, type: 'Standard', lat: 20.27, lng: 85.82, distance: '3.5 km', price: '₹6/kWh', rating: 4.2 },
    { id: 3, name: 'Ather Grid', location: 'Patia Market', available: 4, total: 6, type: 'Fast', lat: 20.348, lng: 85.825, distance: '2.8 km', price: '₹9/kWh', rating: 4.7 }
];

const mockTrafficAlerts = [
    { id: 1, type: 'Heavy Traffic', location: 'Cuttack Road', severity: 'High', eta: '+15 min' },
    { id: 2, type: 'Accident', location: 'Vani Vihar Square', severity: 'Medium', eta: '+8 min' },
    { id: 3, type: 'Road Work', location: 'Patia Flyover', severity: 'Low', eta: '+3 min' }
];

// Admin Mock Data
const mockAdminStats = {
  vehiclesOnline: 187650,
  activeIncidents: 12,
  dailyTollRevenue: 54321000,
  dailyFineRevenue: 854000,
  avgNetworkSpeed: 62,
  totalUsers: 245680,
  newRegistrations: 1247,
  systemUptime: 99.7,
  apiResponseTime: 145,
  dataProcessed: 2.4,
  co2Reduced: 15680,
  fuelSaved: 89450,
  accidentsPrevented: 23
};

const mockCityStats = [
  { city: 'Mumbai', vehicles: 45230, revenue: 12500000, incidents: 12, avgSpeed: 28 },
  { city: 'Delhi', vehicles: 38940, revenue: 11000000, incidents: 8, avgSpeed: 32 },
  { city: 'Bangalore', vehicles: 32150, revenue: 8900000, incidents: 6, avgSpeed: 35 },
  { city: 'Hyderabad', vehicles: 28760, revenue: 7500000, incidents: 4, avgSpeed: 42 },
  { city: 'Chennai', vehicles: 25680, revenue: 6800000, incidents: 5, avgSpeed: 38 },
  { city: 'Pune', vehicles: 22340, revenue: 6200000, incidents: 3, avgSpeed: 45 }
];

const mockTrafficData = [
    { time: '00:00', speed: 68, volume: 1200, congestion: 15 }, { time: '02:00', speed: 72, volume: 800, congestion: 8 },
    { time: '04:00', speed: 70, volume: 1500, congestion: 12 }, { time: '06:00', speed: 58, volume: 8500, congestion: 35 },
    { time: '08:00', speed: 32, volume: 15200, congestion: 78 }, { time: '10:00', speed: 45, volume: 12800, congestion: 55 },
    { time: '12:00', speed: 52, volume: 11200, congestion: 42 }, { time: '14:00', speed: 48, volume: 10800, congestion: 48 },
    { time: '16:00', speed: 38, volume: 14500, congestion: 68 }, { time: '18:00', speed: 28, volume: 16800, congestion: 85 },
    { time: '20:00', speed: 42, volume: 13200, congestion: 58 }, { time: '22:00', speed: 62, volume: 6800, congestion: 25 }
];

const mockRevenueAnalysis = {
  hourlyRevenue: [
    { hour: '00:00', toll: 120000, fine: 5000 }, { hour: '02:00', toll: 80000, fine: 2000 },
    { hour: '04:00', toll: 150000, fine: 8000 }, { hour: '06:00', toll: 450000, fine: 20000 },
    { hour: '08:00', toll: 1200000, fine: 80000 }, { hour: '10:00', toll: 950000, fine: 60000 },
    { hour: '12:00', toll: 850000, fine: 45000 }, { hour: '14:00', toll: 780000, fine: 38000 },
    { hour: '16:00', toll: 1100000, fine: 72000 }, { hour: '18:00', toll: 1350000, fine: 95000 },
    { hour: '20:00', toll: 980000, fine: 58000 }, { hour: '22:00', toll: 650000, fine: 32000 }
  ]
};

let mockIncidents = Array.from({ length: 25 }, (_, i) => ({
    id: `INC${String(i + 1).padStart(3, '0')}`,
    type: ['Accident', 'Congestion', 'Debris on Road', 'Vehicle Breakdown', 'Weather Alert', 'Road Work'][i % 6],
    location: ['NH-16 near Cuttack', 'Vani Vihar Square', 'Chandaka Industrial Estate', 'Pahala', 'Airport Road', 'Patia Flyover'][i % 6],
    severity: ['High', 'Medium', 'Low'][i % 3],
    reported: `${(i * 5) + 10} mins ago`,
    timestamp: new Date(Date.now() - ((i * 5) + 10) * 60000),
    status: ['Active', 'Resolved', 'In Progress'][i % 3],
    affectedVehicles: Math.floor(Math.random() * 500) + 50,
    estimatedClearance: `${Math.floor(Math.random() * 60) + 15} mins`,
    priority: ['Critical', 'High', 'Medium', 'Low'][i % 4]
}));

const PIE_COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

// Helper Components
const Card = ({ children, className = '' }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200/60 dark:border-gray-700/60 p-6 transition-all duration-200 hover:shadow-md ${className}`}>
    {children}
  </div>
);

const AnimatedNumber = ({ value }) => {
    const [currentValue, setCurrentValue] = useState(0);
    useEffect(() => {
        const animation = requestAnimationFrame(() => setCurrentValue(value));
        return () => cancelAnimationFrame(animation);
    }, [value]);
    return <span style={{ transition: 'all 0.5s ease-out' }}>{Math.round(value)}</span>;
};

const StatCard = ({ icon, title, value, unit, color, trend }) => {
    const Icon = icon;
    return (
      <Card className="hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">{title}</p>
            <div className="flex items-baseline">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {typeof value === 'number' ? <AnimatedNumber value={value} /> : value}
                <span className="text-lg font-normal text-gray-500 ml-1">{unit}</span>
                </p>
                {trend && (trend === 'up' ? <ArrowUp size={16} className="ml-2 text-emerald-500"/> : <ArrowDown size={16} className="ml-2 text-red-500"/>)}
            </div>
          </div>
          <div className={`p-2.5 rounded-lg ${color}`}>
            <Icon className="text-white" size={20} />
          </div>
        </div>
      </Card>
    );
};

// Enhanced User Dashboard
const EnhancedDashboard = ({ liveData, selectedVehicle, user }) => {
    const [activeWidget, setActiveWidget] = useState('overview');
    const [showQuickActions, setShowQuickActions] = useState(false);
    
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };
    
    const currentTrip = {
        startTime: '08:30 AM',
        startLocation: 'Home',
        destination: 'Office',
        estimatedArrival: '09:15 AM',
        progress: 65,
        remainingDistance: 4.2,
        currentRoute: 'NH-16 via Cuttack Road'
    };
    
    const todayStats = {
        tripsCompleted: 2,
        totalDistance: 28.5,
        avgSpeed: 42,
        fuelEfficiency: selectedVehicle.type === 'EV' ? 4.2 : 16.8,
        tollsPaid: 85,
        co2Impact: selectedVehicle.type === 'EV' ? -2.1 : 5.4
    };
    
    const recentAlerts = [
        { id: 1, type: 'maintenance', message: 'Service due in 500 km', priority: 'medium', time: '2h ago' },
        { id: 2, type: 'achievement', message: 'Eco Driver badge earned!', priority: 'low', time: '1d ago' },
        { id: 3, type: 'wallet', message: 'Low balance: ₹125 remaining', priority: 'high', time: '3h ago' },
        { id: 4, type: 'tire', message: 'Tire pressure low - Front left', priority: 'medium', time: '1h ago' },
        { id: 5, type: 'insurance', message: 'Insurance renewal in 15 days', priority: 'low', time: '4h ago' }
    ];
    
    const vehicleDiagnostics = {
        engine: { status: 'Good', temp: '92°C', oil: '85%' },
        battery: { status: selectedVehicle.type === 'EV' ? 'Excellent' : 'Good', voltage: selectedVehicle.type === 'EV' ? '400V' : '12.6V', health: '94%' },
        tires: { pressure: 'Normal', wear: '15%', lastCheck: '2 days ago' },
        brakes: { pads: '70%', fluid: 'Good', lastService: '3 months ago' }
    };
    
    const recentTrips = [
        { id: 1, from: 'Home', to: 'Office', distance: '12.5 km', duration: '28 min', cost: '₹45', time: '8:30 AM', score: 92 },
        { id: 2, from: 'Office', to: 'Mall', distance: '8.2 km', duration: '18 min', cost: '₹25', time: '6:15 PM', score: 88 },
        { id: 3, from: 'Mall', to: 'Home', distance: '15.1 km', duration: '32 min', cost: '₹55', time: '9:45 PM', score: 85 }
    ];
    
    const quickActions = [
        { id: 1, name: 'Pay Toll', icon: DollarSign, color: 'bg-blue-500', action: () => {} },
        { id: 2, name: 'Find Parking', icon: MapPin, color: 'bg-purple-500', action: () => {} },
        { id: 3, name: 'Add Funds', icon: Wallet, color: 'bg-green-500', action: () => {} },
        { id: 4, name: 'Emergency', icon: AlertTriangle, color: 'bg-red-500', action: () => {} }
    ];
    
    return (
        <>
            {/* Welcome Header */}
            <div className="mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{getGreeting()}, {user.name.split(' ')[0]}!</h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">Here's what's happening with your {selectedVehicle.name}</p>
                    </div>
                    <div className="flex items-center space-x-3 mt-4 md:mt-0">
                        <div className="flex items-center space-x-2 px-3 py-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm font-medium text-green-800 dark:text-green-300">Vehicle Online</span>
                        </div>
                        <button onClick={() => setShowQuickActions(!showQuickActions)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                            Quick Actions
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Quick Actions Dropdown */}
            {showQuickActions && (
                <Card className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {quickActions.map(action => {
                            const Icon = action.icon;
                            return (
                                <button key={action.id} onClick={action.action} className="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition">
                                    <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                                        <Icon className="text-white" size={20}/>
                                    </div>
                                    <span className="font-medium">{action.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </Card>
            )}
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 space-y-6">
                    {/* Live Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <StatCard icon={Car} title="Current Speed" value={liveData.speed} unit="km/h" color="bg-blue-500" trend={liveData.trend} />
                        <StatCard icon={MapPin} title="Today's Distance" value={todayStats.totalDistance.toFixed(1)} unit="km" color="bg-purple-500" />
                        {selectedVehicle.type === 'EV' ? 
                            <StatCard icon={Zap} title="Battery" value={liveData.evCharge || 80} unit="%" color="bg-teal-500" /> :
                            <StatCard icon={Car} title="Fuel Level" value={liveData.fuelLevel || 75} unit="%" color="bg-orange-500" />
                        }
                        <StatCard icon={Shield} title="Driver Score" value={selectedVehicle.driverScore} unit="/100" color="bg-green-500" />
                    </div>
                    
                    {/* Current Trip Status */}
                    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                                <Activity className="mr-2 text-blue-600" size={20}/>
                                Current Trip
                            </h3>
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-sm font-medium">In Progress</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Route</p>
                                <p className="font-semibold">{currentTrip.startLocation} → {currentTrip.destination}</p>
                                <p className="text-xs text-gray-500">{currentTrip.currentRoute}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Progress</p>
                                <div className="flex items-center space-x-3">
                                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{width: `${currentTrip.progress}%`}}></div>
                                    </div>
                                    <span className="text-sm font-semibold">{currentTrip.progress}%</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">{currentTrip.remainingDistance} km remaining</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">ETA</p>
                                <p className="text-2xl font-bold text-blue-600">{currentTrip.estimatedArrival}</p>
                                <p className="text-xs text-gray-500">Started at {currentTrip.startTime}</p>
                            </div>
                        </div>
                    </Card>
                    
                    {/* Charts Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Weekly Distance Trend</h3>
                                <div className="flex items-center space-x-2 text-sm text-gray-500">
                                    <span>Total: {selectedVehicle.weeklyDistance.reduce((sum, day) => sum + day.distance, 0)} km</span>
                                </div>
                            </div>
                            <ResponsiveContainer width="100%" height={200}>
                                <AreaChart data={selectedVehicle.weeklyDistance}>
                                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                                    <XAxis dataKey="day" />
                                    <YAxis />
                                    <Tooltip formatter={(value) => [`${value} km`, 'Distance']} />
                                    <Area type="monotone" dataKey="distance" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </Card>
                        
                        <Card>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Speed Profile Today</h3>
                                <div className="flex items-center space-x-2 text-sm text-gray-500">
                                    <span>Avg: {todayStats.avgSpeed} km/h</span>
                                </div>
                            </div>
                            <ResponsiveContainer width="100%" height={200}>
                                <LineChart data={selectedVehicle.speedProfile}>
                                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                                    <XAxis dataKey="time" />
                                    <YAxis />
                                    <Tooltip formatter={(value) => [`${value} km/h`, 'Speed']} />
                                    <Line type="monotone" dataKey="speed" stroke="#82ca9d" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>
                    
                    {/* Vehicle Diagnostics */}
                    <Card>
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center">
                            <Settings className="mr-2 text-blue-500" size={20}/>
                            Vehicle Health
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium">Engine</span>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        vehicleDiagnostics.engine.status === 'Good' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>{vehicleDiagnostics.engine.status}</span>
                                </div>
                                <p className="text-xs text-gray-500">Temp: {vehicleDiagnostics.engine.temp}</p>
                                <p className="text-xs text-gray-500">Oil: {vehicleDiagnostics.engine.oil}</p>
                            </div>
                            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium">Battery</span>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        vehicleDiagnostics.battery.status === 'Excellent' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>{vehicleDiagnostics.battery.status}</span>
                                </div>
                                <p className="text-xs text-gray-500">Voltage: {vehicleDiagnostics.battery.voltage}</p>
                                <p className="text-xs text-gray-500">Health: {vehicleDiagnostics.battery.health}</p>
                            </div>
                            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium">Tires</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Normal</span>
                                </div>
                                <p className="text-xs text-gray-500">Wear: {vehicleDiagnostics.tires.wear}</p>
                                <p className="text-xs text-gray-500">Checked: {vehicleDiagnostics.tires.lastCheck}</p>
                            </div>
                            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium">Brakes</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Good</span>
                                </div>
                                <p className="text-xs text-gray-500">Pads: {vehicleDiagnostics.brakes.pads}</p>
                                <p className="text-xs text-gray-500">Service: {vehicleDiagnostics.brakes.lastService}</p>
                            </div>
                        </div>
                    </Card>
                    
                    {/* Recent Trips */}
                    <Card>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                                <Clock className="mr-2 text-purple-500" size={20}/>
                                Recent Trips
                            </h3>
                            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All</button>
                        </div>
                        <div className="space-y-3">
                            {recentTrips.map(trip => (
                                <div key={trip.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                                            <MapPin className="text-purple-600 dark:text-purple-400" size={16}/>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm">{trip.from} → {trip.to}</p>
                                            <p className="text-xs text-gray-500">{trip.distance} • {trip.duration} • {trip.time}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-sm">{trip.cost}</p>
                                        <div className="flex items-center space-x-1">
                                            <Star className="text-yellow-500" size={12} fill="currentColor"/>
                                            <span className="text-xs">{trip.score}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    {/* Live Traffic Alerts */}
                    <Card>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                                <AlertTriangle className="mr-2 text-orange-500" size={20}/>
                                Live Traffic Alerts
                            </h2>
                            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {mockTrafficAlerts.map(alert => (
                                <div key={alert.id} className={`flex items-center p-4 rounded-lg border-l-4 ${
                                    alert.severity === 'High' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' : 
                                    alert.severity === 'Medium' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                                }`}>
                                    <AlertTriangle className={`mr-3 ${
                                        alert.severity === 'High' ? 'text-red-500' : 
                                        alert.severity === 'Medium' ? 'text-yellow-500' : 'text-blue-500'
                                    }`} size={20} />
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm">{alert.type}</p>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">{alert.location}</p>
                                        <p className="text-xs font-medium mt-1">Delay: {alert.eta}</p>
                                    </div>
                                    <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Avoid</button>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
                
                {/* Right Sidebar */}
                <div className="space-y-6">
                    {/* Vehicle Status */}
                    <Card>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Vehicle Status</h2>
                            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                                selectedVehicle.type === 'EV' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                            }`}>
                                {selectedVehicle.type === 'EV' ? 'Electric' : 'Petrol'}
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                        <Car className="text-blue-600 dark:text-blue-400" size={20}/>
                                    </div>
                                    <div>
                                        <p className="font-semibold">{selectedVehicle.name}</p>
                                        <p className="text-sm text-gray-500">{selectedVehicle.plate}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3">
                                <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-xl font-bold text-gray-900 dark:text-white">{selectedVehicle.year}</p>
                                    <p className="text-xs text-gray-500">Model Year</p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-xl font-bold text-gray-900 dark:text-white">{selectedVehicle.mileage.toLocaleString()}</p>
                                    <p className="text-xs text-gray-500">Total km</p>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Efficiency</span>
                                    <span className="font-semibold">{selectedVehicle.efficiency} {selectedVehicle.type === 'EV' ? 'km/kWh' : 'km/l'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Last Service</span>
                                    <span className="font-semibold">{selectedVehicle.lastService}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Insurance</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs font-medium">{selectedVehicle.insurance}</span>
                                </div>
                            </div>
                        </div>
                    </Card>
                    
                    {/* Wallet Balance */}
                    <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Wallet Balance</h2>
                            <Wallet size={24}/>
                        </div>
                        <p className="text-3xl font-bold mb-2">₹{selectedVehicle.walletBalance.toFixed(2)}</p>
                        <div className="flex items-center justify-between text-sm text-indigo-100 mb-4">
                            <span>Monthly Spend</span>
                            <span className="font-semibold">₹{selectedVehicle.monthlyStats.tollsPaid}</span>
                        </div>
                        <button className="w-full bg-white/20 hover:bg-white/30 text-white py-2.5 rounded-lg transition-all font-medium">
                            Add Funds
                        </button>
                    </Card>
                    
                    {/* Monthly Stats */}
                    <Card>
                        <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Monthly Performance</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                        <Car className="text-blue-600 dark:text-blue-400" size={20}/>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{selectedVehicle.monthlyStats.trips}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Trips</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-green-600 font-medium">+12%</p>
                                    <p className="text-xs text-gray-500">vs last month</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                                        <MapPin className="text-green-600 dark:text-green-400" size={20}/>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{selectedVehicle.monthlyStats.distance}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">km Distance</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-green-600 font-medium">+8%</p>
                                    <p className="text-xs text-gray-500">vs last month</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                                        <Shield className="text-purple-600 dark:text-purple-400" size={20}/>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{selectedVehicle.driverScore}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Driver Score</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-green-600 font-medium">+5 pts</p>
                                    <p className="text-xs text-gray-500">this month</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                    
                    {/* Recent Alerts */}
                    <Card>
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Notifications</h3>
                        <div className="space-y-3 max-h-80 overflow-y-auto">
                            {recentAlerts.map(alert => (
                                <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                                    alert.priority === 'high' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' :
                                    alert.priority === 'medium' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                                }`}>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start space-x-2">
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                                                alert.type === 'maintenance' ? 'bg-orange-500 text-white' :
                                                alert.type === 'achievement' ? 'bg-green-500 text-white' :
                                                alert.type === 'wallet' ? 'bg-red-500 text-white' :
                                                alert.type === 'tire' ? 'bg-yellow-500 text-white' : 'bg-blue-500 text-white'
                                            }`}>
                                                {alert.type === 'maintenance' ? '🔧' : alert.type === 'achievement' ? '🏆' : alert.type === 'wallet' ? '💰' : alert.type === 'tire' ? '🛞' : '📋'}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium">{alert.message}</p>
                                                <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                                            </div>
                                        </div>
                                        <button className="text-xs text-gray-400 hover:text-gray-600">×</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    {/* Eco Impact for EV */}
                    {selectedVehicle.type === 'EV' && (
                        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                                    <Zap className="text-white" size={20}/>
                                </div>
                                <h2 className="text-lg font-semibold text-green-800 dark:text-green-300">Eco Impact</h2>
                            </div>
                            <div className="space-y-4">
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-green-700 dark:text-green-400">{selectedVehicle.co2Saved}</p>
                                    <p className="text-sm text-green-600 dark:text-green-500">kg CO₂ Saved This Month</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-center text-sm">
                                    <div>
                                        <p className="text-xl font-bold text-green-700 dark:text-green-400">{Math.floor(selectedVehicle.co2Saved / 22)}</p>
                                        <p className="text-green-600 dark:text-green-500">Trees Equivalent</p>
                                    </div>
                                    <div>
                                        <p className="text-xl font-bold text-green-700 dark:text-green-400">₹{Math.floor(selectedVehicle.co2Saved * 2.3)}</p>
                                        <p className="text-green-600 dark:text-green-500">Fuel Money Saved</p>
                                    </div>
                                </div>
                                <div className="text-center p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                    <p className="text-sm font-medium text-green-800 dark:text-green-300">🌱 You're in the top 15% of eco-friendly drivers!</p>
                                </div>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </>
    );
};

// Enhanced Admin Overview with Real-time Updates
const EnhancedAdminOverview = ({ liveAdminData, incidents }) => {
    const [trafficPredictionData, setTrafficPredictionData] = useState([]);
    const [realTimeMetrics, setRealTimeMetrics] = useState({
        currentHour: new Date().getHours(),
        predictedVsActual: [],
        congestionHotspots: [],
        aiOptimizations: 0
    });
    
    // Generate realistic predicted vs actual traffic data
    useEffect(() => {
        const generateTrafficData = () => {
            const currentHour = new Date().getHours();
            const data = [];
            
            for (let i = 0; i < 24; i++) {
                const baseTraffic = i >= 7 && i <= 9 ? 85 : i >= 17 && i <= 19 ? 90 : i >= 10 && i <= 16 ? 60 : 30;
                const predicted = baseTraffic + Math.random() * 20 - 10;
                const actual = i <= currentHour ? predicted + Math.random() * 15 - 7.5 : null;
                
                data.push({
                    hour: `${i.toString().padStart(2, '0')}:00`,
                    predicted: Math.max(0, Math.round(predicted)),
                    actual: actual ? Math.max(0, Math.round(actual)) : null,
                    variance: actual ? Math.round(actual - predicted) : 0
                });
            }
            return data;
        };
        
        const generateCongestionHotspots = () => [
            { location: 'NH-16 Toll Plaza', severity: Math.floor(Math.random() * 40) + 60, vehicles: Math.floor(Math.random() * 500) + 200, eta: Math.floor(Math.random() * 20) + 10 },
            { location: 'Janpath Signal', severity: Math.floor(Math.random() * 30) + 40, vehicles: Math.floor(Math.random() * 300) + 150, eta: Math.floor(Math.random() * 15) + 5 },
            { location: 'Cuttack Bridge', severity: Math.floor(Math.random() * 50) + 70, vehicles: Math.floor(Math.random() * 400) + 300, eta: Math.floor(Math.random() * 25) + 15 },
            { location: 'Airport Road', severity: Math.floor(Math.random() * 35) + 45, vehicles: Math.floor(Math.random() * 250) + 100, eta: Math.floor(Math.random() * 12) + 8 },
            { location: 'Patia Flyover', severity: Math.floor(Math.random() * 25) + 35, vehicles: Math.floor(Math.random() * 200) + 80, eta: Math.floor(Math.random() * 10) + 5 }
        ];
        
        setTrafficPredictionData(generateTrafficData());
        setRealTimeMetrics(prev => ({
            ...prev,
            predictedVsActual: generateTrafficData(),
            congestionHotspots: generateCongestionHotspots(),
            aiOptimizations: Math.floor(Math.random() * 50) + 120
        }));
        
        // Update every 5 seconds
        const interval = setInterval(() => {
            setTrafficPredictionData(generateTrafficData());
            setRealTimeMetrics(prev => ({
                ...prev,
                predictedVsActual: generateTrafficData(),
                congestionHotspots: generateCongestionHotspots(),
                aiOptimizations: prev.aiOptimizations + Math.floor(Math.random() * 3)
            }));
        }, 5000);
        
        return () => clearInterval(interval);
    }, []);
    
    const liveFeed = [
        {type: 'incident', text: `Critical incident: ${incidents[0]?.type || 'Traffic jam'} on ${incidents[0]?.location || 'NH-16'}`, time: 'Just now', icon: Siren, color: 'text-red-500'},
        {type: 'ai', text: `AI optimized ${realTimeMetrics.aiOptimizations} routes, reducing congestion by 18%`, time: '1m ago', icon: BrainCircuit, color: 'text-blue-500'},
        {type: 'revenue', text: 'Daily revenue target exceeded by ₹2.3M', time: '3m ago', icon: DollarSign, color: 'text-green-500'},
        {type: 'alert', text: `Heavy traffic detected on ${realTimeMetrics.congestionHotspots[0]?.location || 'NH-16'}, rerouting ${realTimeMetrics.congestionHotspots[0]?.vehicles || 450} vehicles`, time: '5m ago', icon: AlertTriangle, color: 'text-yellow-500'},
        {type: 'system', text: 'New EV charging station online in Bhubaneswar', time: '8m ago', icon: Zap, color: 'text-teal-500'},
        {type: 'prediction', text: 'Traffic prediction accuracy: 94.2% (↑2.1%)', time: '12m ago', icon: Target, color: 'text-purple-500'},
    ];
    
    const totalRevenue = liveAdminData.dailyTollRevenue + liveAdminData.dailyFineRevenue;
    const currentAccuracy = trafficPredictionData.filter(d => d.actual !== null).reduce((acc, d) => {
        const accuracy = 100 - Math.abs(d.variance) / d.predicted * 100;
        return acc + Math.max(0, accuracy);
    }, 0) / trafficPredictionData.filter(d => d.actual !== null).length || 0;
    
    return (
    <div className="p-6 space-y-6">
        {/* Enhanced KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
             <StatCard icon={DollarSign} title="Daily Revenue" value={`₹${(totalRevenue/10000000).toFixed(1)}Cr`} unit="" color="bg-green-500" trend="up" />
             <StatCard icon={Car} title="Vehicles Online" value={`${(liveAdminData.vehiclesOnline/1000).toFixed(0)}K`} unit="" color="bg-blue-500" trend="up" />
             <StatCard icon={AlertTriangle} title="Active Incidents" value={incidents.filter(i=>i.status === 'Active').length} unit="" color="bg-red-500" />
             <StatCard icon={Zap} title="Network Speed" value={liveAdminData.avgNetworkSpeed} unit="km/h" color="bg-purple-500" trend="up" />
             <StatCard icon={Users} title="Total Users" value={`${(liveAdminData.totalUsers/1000).toFixed(0)}K`} unit="" color="bg-indigo-500" trend="up" />
             <StatCard icon={Target} title="AI Accuracy" value={currentAccuracy.toFixed(1)} unit="%" color="bg-teal-500" trend="up" />
        </div>
        
        {/* Predicted vs Actual Traffic */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Predicted vs Actual Traffic (24h)</h3>
                    <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <span>Predicted</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span>Actual</span>
                        </div>
                        <div className="px-2 py-1 bg-green-100 dark:bg-green-900/30 rounded-full text-green-800 dark:text-green-300 font-medium">
                            {currentAccuracy.toFixed(1)}% Accuracy
                        </div>
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={320}>
                    <LineChart data={trafficPredictionData}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                        <XAxis dataKey="hour" />
                        <YAxis label={{ value: 'Traffic Volume (%)', angle: -90, position: 'insideLeft' }} />
                        <Tooltip formatter={(value, name) => [
                            value ? `${value}%` : 'No data',
                            name === 'predicted' ? 'Predicted Traffic' : 'Actual Traffic'
                        ]} />
                        <Line type="monotone" dataKey="predicted" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" name="predicted" />
                        <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={3} name="actual" connectNulls={false} />
                    </LineChart>
                </ResponsiveContainer>
            </Card>
            
            <Card>
                 <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Activity className="mr-2 text-blue-500" size={20}/>
                    Live Event Feed
                 </h3>
                 <div className="space-y-3 max-h-80 overflow-y-auto">
                    {liveFeed.map((item, i) => { const Icon = item.icon;
                        return (
                            <div key={i} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                                <Icon className={`${item.color} flex-shrink-0 mt-0.5`} size={16}/>
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-sm">{item.text}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.time}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Card>
        </div>
        
        {/* Congestion Hotspots & AI Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <AlertTriangle className="mr-2 text-red-500" size={20}/>
                    Live Congestion Hotspots
                </h3>
                <div className="space-y-3">
                    {realTimeMetrics.congestionHotspots.map((hotspot, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center space-x-3">
                                <div className={`w-3 h-3 rounded-full ${
                                    hotspot.severity > 70 ? 'bg-red-500 animate-pulse' :
                                    hotspot.severity > 50 ? 'bg-yellow-500' : 'bg-green-500'
                                }`}></div>
                                <div>
                                    <p className="font-semibold text-sm">{hotspot.location}</p>
                                    <p className="text-xs text-gray-500">{hotspot.vehicles} vehicles affected</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    hotspot.severity > 70 ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                                    hotspot.severity > 50 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                                    'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                }`}>
                                    {hotspot.severity}% Congested
                                </div>
                                <p className="text-xs text-gray-500 mt-1">ETA: {hotspot.eta}min</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
            
            <Card>
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <BrainCircuit className="mr-2 text-purple-500" size={20}/>
                    AI Traffic Optimization
                </h3>
                <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold">Routes Optimized Today</span>
                            <span className="text-2xl font-bold text-purple-600">{realTimeMetrics.aiOptimizations}</span>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                            <p>• Average delay reduction: 23%</p>
                            <p>• Fuel savings: ₹2.4L</p>
                            <p>• CO₂ reduction: 1.8 tons</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                            <p className="text-2xl font-bold text-green-600">94.2%</p>
                            <p className="text-xs text-green-700 dark:text-green-400">Prediction Accuracy</p>
                        </div>
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                            <p className="text-2xl font-bold text-blue-600">18%</p>
                            <p className="text-xs text-blue-700 dark:text-blue-400">Congestion Reduced</p>
                        </div>
                    </div>
                    
                    <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                            <Target className="text-yellow-600" size={16}/>
                            <span className="font-semibold text-yellow-800 dark:text-yellow-300">Next Optimization</span>
                        </div>
                        <p className="text-sm text-yellow-700 dark:text-yellow-400">Analyzing Cuttack-Bhubaneswar corridor for peak hour optimization</p>
                    </div>
                </div>
            </Card>
        </div>
        
        {/* Revenue & Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
                <h3 className="text-lg font-semibold mb-4">Revenue Breakdown (Today)</h3>
                <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={mockRevenueAnalysis.hourlyRevenue}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`₹${(value/1000).toFixed(0)}K`, value > 500000 ? 'Toll Revenue' : 'Fine Revenue']} />
                        <Area type="monotone" dataKey="toll" stackId="1" stroke="#8884d8" fill="#8884d8" />
                        <Area type="monotone" dataKey="fine" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                    </AreaChart>
                </ResponsiveContainer>
            </Card>
            
            <Card>
                <h3 className="text-lg font-semibold mb-4">Top Performing Cities</h3>
                <div className="space-y-3">
                    {mockCityStats.slice(0, 6).map((city, i) => (
                        <div key={city.city} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                            <div className="flex items-center space-x-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                                    i === 0 ? 'bg-yellow-500' : i === 1 ? 'bg-gray-400' : i === 2 ? 'bg-orange-500' : 'bg-blue-500'
                                }`}>
                                    {i + 1}
                                </div>
                                <div>
                                    <p className="font-semibold">{city.city}</p>
                                    <p className="text-xs text-gray-500">{city.vehicles.toLocaleString()} vehicles</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-green-600">₹{(city.revenue/10000000).toFixed(1)}Cr</p>
                                <p className="text-xs text-gray-500">{city.avgSpeed} km/h avg</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    </div>
    )
};

// Authentication Components
const AuthPage = ({ onLogin, onSignup }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        const success = isLogin ? onLogin(email, password) : onSignup(name, email, password);
        if (!success) {
            setError(isLogin ? 'Invalid credentials.' : 'User already exists.');
        }
    };
    
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
             <Card className="w-full max-w-md shadow-xl border-0">
                 <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl mb-4">
                        <Shield size={32} className="text-white"/>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Smart Transport</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back</p>
                </div>
                
                <div className="relative h-[350px] overflow-hidden">
                    <form onSubmit={handleSubmit} className={`absolute top-0 left-0 w-full transition-transform duration-500 ease-in-out space-y-4 p-1 ${isLogin ? 'translate-x-0' : '-translate-x-full'}`}>
                        <h3 className="text-xl font-bold text-center mb-4">Sign In</h3>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email (anjali@example.com)" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition" required />
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (password123)" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition" required />
                        <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition font-semibold shadow-lg">Sign in</button>
                        <p className="text-center text-sm">Don't have an account? <button type="button" onClick={() => setIsLogin(false)} className="font-semibold text-indigo-500">Sign Up</button></p>
                    </form>
                    
                    <form onSubmit={handleSubmit} className={`absolute top-0 left-0 w-full transition-transform duration-500 ease-in-out space-y-4 p-1 ${isLogin ? 'translate-x-full' : 'translate-x-0'}`}>
                         <h3 className="text-xl font-bold text-center mb-4">Sign Up</h3>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition" required />
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition" required />
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition" required />
                        <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition font-semibold shadow-lg">Create Account</button>
                         <p className="text-center text-sm">Already have an account? <button type="button" onClick={() => setIsLogin(true)} className="font-semibold text-indigo-500">Sign In</button></p>
                    </form>
                </div>
                 {error && <p className="text-red-500 text-sm text-center mt-2">{error}</p>}
             </Card>
        </div>
    );
};

// Navigation Components
const UserSidebar = ({ activePage, setActivePage, onToggleTheme, isDarkMode, onLogout }) => {
    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard }, { name: 'Map', icon: MapPin },
        { name: 'Wallet', icon: Wallet }, { name: 'Safety', icon: Shield }, { name: 'Profile', icon: UserIcon },
    ];
    return (
      <div className="hidden md:flex flex-col w-64 p-6 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex-shrink-0">
          <div className="flex items-center mb-10">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                  <Shield size={24} className="text-white"/>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Smart Transport</h2>
          </div>
          <nav className="flex-grow">
              {navItems.map(item => {
                  const Icon = item.icon; const isActive = activePage === item.name;
                  return (
                      <button key={item.name} onClick={() => setActivePage(item.name)}
                          className={`w-full flex items-center p-3 my-1 rounded-xl text-left transition-all duration-200 ${isActive ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                          <Icon size={22} />
                          <span className="ml-4 font-semibold">{item.name}</span>
                      </button>
                  )
              })}
          </nav>
          <div className="p-2">
              <button onClick={onToggleTheme} className="w-full flex items-center p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                  {isDarkMode ? <Sun size={22}/> : <Moon size={22}/>}
                  <span className="ml-4 font-medium">Toggle Theme</span>
              </button>
              <button onClick={onLogout} className="w-full flex items-center p-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                  <LogOut size={22}/>
                  <span className="ml-4 font-semibold">Log Out</span>
              </button>
          </div>
      </div>
  )
};

const AdminSidebar = ({ activeView, setActiveView, onLogout }) => {
    const navItems = [
        { name: 'Overview', icon: LayoutDashboard }, 
        { name: 'Analytics', icon: TrendingUp },
        { name: 'Incidents', icon: AlertTriangle }, 
        { name: 'Vehicles', icon: Car },
        { name: 'Revenue', icon: DollarSign },
        { name: 'Users', icon: Users },
        { name: 'Settings', icon: Settings },
    ];
    return (
        <div className="w-64 bg-white dark:bg-gray-800 p-4 flex-col hidden md:flex border-r border-gray-200 dark:border-gray-700 flex-shrink-0">
            <div className="flex items-center mb-8 pl-2">
                 <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                     <Shield size={24} className="text-white"/>
                 </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Admin Panel</h2>
            </div>
            <nav className="flex-grow">
                <ul>{navItems.map(item => { const Icon = item.icon; const isActive = activeView === item.name;
                    return(<li key={item.name}><button onClick={() => setActiveView(item.name)} className={`w-full flex items-center p-3 my-1 rounded-lg transition-colors ${isActive ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                        <Icon size={20} /><span className="ml-4 font-medium">{item.name}</span>
                    </button></li>)})}}
                </ul>
            </nav>
            <div>
                 <button onClick={onLogout} className="w-full flex items-center p-3 rounded-lg text-red-500 hover:bg-red-500/10">
                  <LogOut size={22}/>
                  <span className="ml-4 font-semibold">Log Out</span>
              </button>
            </div>
        </div>
    );
};

// User Pages
const MapPage = ({ selectedVehicle }) => {
    const [activeTab, setActiveTab] = useState('live');
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [showTraffic, setShowTraffic] = useState(true);
    const [showSpeedCameras, setShowSpeedCameras] = useState(true);
    const [navigationMode, setNavigationMode] = useState(false);
    const [selectedPOI, setSelectedPOI] = useState(null);
    const [mapView, setMapView] = useState('standard');
    const [showWeatherLayer, setShowWeatherLayer] = useState(false);
    const [routePreferences, setRoutePreferences] = useState('balanced');
    const [searchQuery, setSearchQuery] = useState('');
    const [showSavedPlaces, setShowSavedPlaces] = useState(false);
    
    const mockRoutes = [
        { id: 1, name: 'Home to Office', distance: '12.5 km', time: '25 min', traffic: 'Medium', toll: '₹45', fuelCost: '₹85', speedCameras: 3, co2: '2.1 kg', difficulty: 'Easy', roadQuality: 'Good', elevation: '+45m' },
        { id: 2, name: 'Office to Mall', distance: '8.2 km', time: '18 min', traffic: 'Low', toll: '₹25', fuelCost: '₹55', speedCameras: 1, co2: '1.4 kg', difficulty: 'Easy', roadQuality: 'Excellent', elevation: '+12m' },
        { id: 3, name: 'Home to Airport', distance: '28.7 km', time: '45 min', traffic: 'High', toll: '₹120', fuelCost: '₹180', speedCameras: 7, co2: '4.8 kg', difficulty: 'Hard', roadQuality: 'Good', elevation: '+78m' },
        { id: 4, name: 'Fastest Route', distance: '11.8 km', time: '22 min', traffic: 'Medium', toll: '₹65', fuelCost: '₹78', speedCameras: 4, co2: '2.0 kg', difficulty: 'Medium', roadQuality: 'Good', elevation: '+32m' },
        { id: 5, name: 'Scenic Route', distance: '15.2 km', time: '35 min', traffic: 'Low', toll: '₹35', fuelCost: '₹95', speedCameras: 2, co2: '2.5 kg', difficulty: 'Easy', roadQuality: 'Excellent', elevation: '+65m' },
        { id: 6, name: 'Eco-Friendly Route', distance: '13.1 km', time: '28 min', traffic: 'Low', toll: '₹30', fuelCost: '₹65', speedCameras: 2, co2: '1.8 kg', difficulty: 'Easy', roadQuality: 'Good', elevation: '+25m' },
        { id: 7, name: 'Highway Express', distance: '16.5 km', time: '20 min', traffic: 'Medium', toll: '₹85', fuelCost: '₹95', speedCameras: 5, co2: '2.8 kg', difficulty: 'Medium', roadQuality: 'Excellent', elevation: '+15m' }
    ];
    
    const mockNearbyPOIs = [
        { id: 1, type: 'fuel', name: 'Indian Oil Petrol Pump', distance: '0.8 km', icon: '⛽', rating: 4.2, price: '₹102.5/L', open: true, services: ['Fuel', 'Air', 'Wash'], phone: '+91 98765 43210', hours: '24/7', offers: ['5% cashback on cards'] },
        { id: 2, type: 'parking', name: 'City Center Mall Parking', distance: '1.2 km', icon: '🅿️', rating: 4.0, price: '₹20/hr', open: true, services: ['Covered', 'Security', 'EV Charging'], phone: '+91 98765 43211', hours: '6 AM - 11 PM', capacity: '450 spots', available: '120 spots' },
        { id: 3, type: 'service', name: 'Tata Authorized Service', distance: '2.1 km', icon: '🔧', rating: 4.5, price: 'From ₹500', open: true, services: ['Repair', 'Maintenance', 'Parts'], phone: '+91 98765 43212', hours: '9 AM - 7 PM', speciality: 'EV & ICE vehicles' },
        { id: 4, type: 'hospital', name: 'AIIMS Bhubaneswar', distance: '3.5 km', icon: '🏥', rating: 4.8, price: 'Emergency 24/7', open: true, services: ['Emergency', 'OPD', 'Pharmacy'], phone: '108', hours: '24/7', speciality: 'Multi-specialty' },
        { id: 5, type: 'restaurant', name: 'Hotel Swosti Premium', distance: '1.8 km', icon: '🍽️', rating: 4.3, price: '₹800 for 2', open: true, services: ['Dining', 'Takeaway', 'Parking'], phone: '+91 98765 43213', hours: '11 AM - 11 PM', cuisine: 'Multi-cuisine' },
        { id: 6, type: 'atm', name: 'SBI ATM', distance: '0.5 km', icon: '🏧', rating: 4.1, price: 'Free', open: true, services: ['Cash', 'Balance', 'Mini Statement'], phone: '1800-425-3800', hours: '24/7', cash: 'Available' },
        { id: 7, type: 'shopping', name: 'Reliance Fresh', distance: '1.0 km', icon: '🛒', rating: 4.0, price: 'Grocery & More', open: true, services: ['Groceries', 'Home Delivery', 'Online Orders'], phone: '+91 98765 43214', hours: '8 AM - 10 PM', offers: ['10% off on ₹500+'] },
        { id: 8, type: 'bank', name: 'HDFC Bank Branch', distance: '1.5 km', icon: '🏦', rating: 4.2, price: 'Banking Services', open: true, services: ['Account', 'Loans', 'Cards'], phone: '+91 98765 43215', hours: '10 AM - 4 PM', facilities: ['Locker', 'ATM'] },
        { id: 9, type: 'pharmacy', name: 'Apollo Pharmacy', distance: '0.7 km', icon: '💊', rating: 4.4, price: 'Medicines & Health', open: true, services: ['Medicines', 'Health Check', 'Home Delivery'], phone: '+91 98765 43216', hours: '8 AM - 10 PM', offers: ['Free home delivery'] },
        { id: 10, type: 'gym', name: 'Gold\'s Gym', distance: '2.3 km', icon: '💪', rating: 4.6, price: '₹2000/month', open: true, services: ['Fitness', 'Personal Training', 'Group Classes'], phone: '+91 98765 43217', hours: '5 AM - 11 PM', facilities: ['Pool', 'Steam', 'Parking'], trialAvailable: true, lockers: 200, airConditioned: true },
        { id: 11, type: 'police', name: 'Traffic Police Station', distance: '1.3 km', icon: '👮', rating: 4.0, price: 'Public Service', open: true, services: ['Traffic Violations', 'License', 'Emergency'], phone: '100', hours: '24/7', onlineServices: true, fastTrack: 'Available' },
        { id: 12, type: 'school', name: 'DAV Public School', distance: '2.8 km', icon: '🏫', rating: 4.5, price: 'Education', open: true, services: ['Primary', 'Secondary', 'Transport'], phone: '+91 98765 43218', hours: '7 AM - 3 PM', affiliation: 'CBSE', transport: 'Available' },
        { id: 13, type: 'hotel', name: 'The Crown Hotel', distance: '3.2 km', icon: '🏨', rating: 4.4, price: '₹3500/night', open: true, services: ['Rooms', 'Restaurant', 'Parking'], phone: '+91 98765 43219', hours: '24/7', amenities: ['WiFi', 'AC', 'Room Service'], stars: 4 },
        { id: 14, type: 'temple', name: 'Lingaraj Temple', distance: '4.1 km', icon: '🛕', rating: 4.9, price: 'Free', open: true, services: ['Worship', 'Prasad', 'Parking'], phone: '+91 98765 43220', hours: '5 AM - 10 PM', significance: 'Historic', parkingFee: '₹10' },
        { id: 15, type: 'cinema', name: 'INOX Multiplex', distance: '1.6 km', icon: '🎦', rating: 4.3, price: '₹150-400', open: true, services: ['Movies', 'Food', 'Parking'], phone: '+91 98765 43221', hours: '9 AM - 12 AM', screens: 6, bookingOnline: true }
    ];
    
    const weatherInfo = {
        temp: '28°C',
        condition: 'Partly Cloudy',
        humidity: '65%',
        visibility: '8 km',
        windSpeed: '12 km/h',
        icon: '⛅'
    };
    
    const speedCameras = [
        { id: 1, location: 'NH-16 Toll Plaza', speed: '80 km/h', distance: '2.1 km' },
        { id: 2, location: 'Vani Vihar Square', speed: '40 km/h', distance: '5.8 km' },
        { id: 3, location: 'Airport Road', speed: '60 km/h', distance: '12.3 km' }
    ];
    
    const liveNavigation = {
        nextTurn: 'Turn right in 800m',
        nextStreet: 'onto Janpath Road',
        currentSpeed: 45,
        speedLimit: 50,
        timeToDestination: '12 min',
        distanceToDestination: '4.2 km'
    };
    
    return (
        <div className="space-y-6">
            {/* Map Controls */}
            <div className="flex flex-wrap gap-4 items-center justify-between">
                <div className="flex gap-2">
                    <button onClick={() => setActiveTab('live')} className={`px-4 py-2 rounded-lg font-medium transition flex items-center space-x-2 ${activeTab === 'live' ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>
                        <Activity size={16}/><span>Live View</span>
                    </button>
                    <button onClick={() => setActiveTab('routes')} className={`px-4 py-2 rounded-lg font-medium transition flex items-center space-x-2 ${activeTab === 'routes' ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>
                        <MapPin size={16}/><span>Routes</span>
                    </button>
                    <button onClick={() => setActiveTab('nearby')} className={`px-4 py-2 rounded-lg font-medium transition flex items-center space-x-2 ${activeTab === 'nearby' ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>
                        <Search size={16}/><span>Nearby</span>
                    </button>
                    <button onClick={() => setActiveTab('weather')} className={`px-4 py-2 rounded-lg font-medium transition flex items-center space-x-2 ${activeTab === 'weather' ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>
                        <Globe size={16}/><span>Weather</span>
                    </button>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setShowTraffic(!showTraffic)} className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1 ${showTraffic ? 'bg-red-500 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 hover:bg-red-100'}`}>
                        <AlertTriangle size={14}/><span>Traffic</span>
                    </button>
                    <button onClick={() => setShowSpeedCameras(!showSpeedCameras)} className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1 ${showSpeedCameras ? 'bg-orange-500 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 hover:bg-orange-100'}`}>
                        <span>📷</span><span>Cameras</span>
                    </button>
                    <button onClick={() => setNavigationMode(!navigationMode)} className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1 ${navigationMode ? 'bg-green-500 text-white shadow-lg animate-pulse' : 'bg-gray-200 dark:bg-gray-700 hover:bg-green-100'}`}>
                        <ChevronRight size={14}/><span>{navigationMode ? 'Stop Nav' : 'Navigate'}</span>
                    </button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Main Map */}
                <Card className="lg:col-span-3 h-[70vh] p-2">
                    <div className="h-full bg-gradient-to-br from-green-100 to-blue-100 dark:from-gray-700 dark:to-gray-600 rounded-lg overflow-hidden relative">
                        {/* Map Background with Roads */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 600">
                            {/* Background */}
                            <rect width="800" height="600" fill="#f0f9ff" className="dark:fill-gray-700"/>
                            
                            {/* Major Roads */}
                            <path d="M0 200 L800 200" stroke="#374151" strokeWidth="8" opacity="0.8"/>
                            <path d="M0 400 L800 400" stroke="#374151" strokeWidth="6" opacity="0.7"/>
                            <path d="M200 0 L200 600" stroke="#374151" strokeWidth="6" opacity="0.7"/>
                            <path d="M500 0 L500 600" stroke="#374151" strokeWidth="8" opacity="0.8"/>
                            
                            {/* Secondary Roads */}
                            <path d="M0 100 L800 100" stroke="#6b7280" strokeWidth="4" opacity="0.6"/>
                            <path d="M0 300 L800 300" stroke="#6b7280" strokeWidth="4" opacity="0.6"/>
                            <path d="M0 500 L800 500" stroke="#6b7280" strokeWidth="4" opacity="0.6"/>
                            <path d="M100 0 L100 600" stroke="#6b7280" strokeWidth="4" opacity="0.6"/>
                            <path d="M350 0 L350 600" stroke="#6b7280" strokeWidth="4" opacity="0.6"/>
                            <path d="M650 0 L650 600" stroke="#6b7280" strokeWidth="4" opacity="0.6"/>
                            
                            {/* Highway */}
                            <path d="M0 150 Q200 120 400 150 T800 150" stroke="#1f2937" strokeWidth="12" opacity="0.9"/>
                            <path d="M0 155 Q200 125 400 155 T800 155" stroke="#fbbf24" strokeWidth="2" strokeDasharray="10,5"/>
                            
                            {/* Areas/Landmarks */}
                            <rect x="50" y="50" width="80" height="60" fill="#10b981" opacity="0.3" rx="5"/>
                            <text x="90" y="85" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300" fontSize="10">Park</text>
                            
                            <rect x="300" y="250" width="120" height="80" fill="#f59e0b" opacity="0.3" rx="5"/>
                            <text x="360" y="295" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300" fontSize="10">Mall</text>
                            
                            <rect x="600" y="80" width="100" height="70" fill="#ef4444" opacity="0.3" rx="5"/>
                            <text x="650" y="120" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300" fontSize="10">Hospital</text>
                            
                            <rect x="150" y="450" width="90" height="60" fill="#8b5cf6" opacity="0.3" rx="5"/>
                            <text x="195" y="485" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300" fontSize="10">Office</text>
                            
                            {/* Toll Plaza */}
                            <rect x="380" y="135" width="40" height="30" fill="#dc2626" opacity="0.8" rx="3"/>
                            <text x="400" y="152" textAnchor="middle" fill="white" fontSize="8">TOLL</text>
                        </svg>
                        
                        {/* Vehicle Location */}
                        <div className="absolute top-[25%] left-[15%] flex flex-col items-center z-10">
                            <div className="w-6 h-6 bg-blue-500 rounded-full ring-4 ring-white/50 animate-pulse shadow-lg"></div>
                            <div className="bg-white dark:bg-gray-800 px-2 py-1 rounded-lg shadow-lg mt-2 text-xs font-medium border">
                                {selectedVehicle.name}
                            </div>
                        </div>
                        
                        {/* Charging Stations */}
                        {selectedVehicle.type === 'EV' && mockChargingStations.map((station, i) => (
                            <div key={station.id} className={`absolute cursor-pointer group z-20 ${i === 0 ? 'top-[20%] left-[25%]' : i === 1 ? 'top-[45%] left-[45%]' : 'top-[35%] left-[65%]'}`}>
                                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                                    <BatteryCharging className="text-white" size={20}/>
                                </div>
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity z-30">
                                    <div className="bg-black text-white text-xs rounded py-1 px-2 whitespace-nowrap shadow-lg">
                                        {station.name} - {station.available}/{station.total}
                                    </div>
                                </div>
                            </div>
                        ))}
                        
                        {/* Traffic Indicators */}
                        {showTraffic && (
                            <>
                                <div className="absolute top-[32%] left-[20%] w-20 h-3 bg-red-500 opacity-80 rounded-full animate-pulse"></div>
                                <div className="absolute top-[32%] left-[20%] text-xs text-red-700 font-bold mt-4">Heavy</div>
                                <div className="absolute top-[65%] left-[35%] w-16 h-3 bg-yellow-500 opacity-80 rounded-full"></div>
                                <div className="absolute top-[65%] left-[35%] text-xs text-yellow-700 font-bold mt-4">Medium</div>
                                <div className="absolute top-[50%] left-[60%] w-12 h-3 bg-green-500 opacity-80 rounded-full"></div>
                                <div className="absolute top-[50%] left-[60%] text-xs text-green-700 font-bold mt-4">Light</div>
                            </>
                        )}
                        
                        {/* Speed Cameras */}
                        {showSpeedCameras && speedCameras.map((camera, i) => (
                            <div key={camera.id} className={`absolute cursor-pointer group z-20 ${i === 0 ? 'top-[22%] left-[48%]' : i === 1 ? 'top-[48%] left-[30%]' : 'top-[38%] left-[70%]'}`}>
                                <div className="w-7 h-7 bg-red-500 rounded-full flex items-center justify-center animate-pulse shadow-lg border-2 border-white">
                                    <span className="text-white text-xs font-bold">📷</span>
                                </div>
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity z-30">
                                    <div className="bg-red-600 text-white text-xs rounded py-1 px-2 whitespace-nowrap shadow-lg">
                                        {camera.location} - {camera.speed}
                                    </div>
                                </div>
                            </div>
                        ))}
                        
                        {/* Points of Interest */}
                        <div className="absolute top-[15%] left-[8%] cursor-pointer group z-20">
                            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-white text-xs">🌳</span>
                            </div>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity z-30">
                                <div className="bg-green-600 text-white text-xs rounded py-1 px-2 whitespace-nowrap shadow-lg">
                                    City Park
                                </div>
                            </div>
                        </div>
                        
                        <div className="absolute top-[50%] left-[45%] cursor-pointer group z-20">
                            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-white text-xs">🏬</span>
                            </div>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity z-30">
                                <div className="bg-orange-500 text-white text-xs rounded py-1 px-2 whitespace-nowrap shadow-lg">
                                    Shopping Mall
                                </div>
                            </div>
                        </div>
                        
                        <div className="absolute top-[18%] left-[78%] cursor-pointer group z-20">
                            <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-white text-xs">🏥</span>
                            </div>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity z-30">
                                <div className="bg-red-600 text-white text-xs rounded py-1 px-2 whitespace-nowrap shadow-lg">
                                    City Hospital
                                </div>
                            </div>
                        </div>
                        
                        {/* Route Overlay */}
                        {selectedRoute && (
                            <div className="absolute inset-0 pointer-events-none">
                                <svg className="w-full h-full">
                                    <path d="M 15% 25% Q 30% 15% 45% 35%" stroke="#3b82f6" strokeWidth="3" fill="none" strokeDasharray="5,5" className="animate-pulse"/>
                                </svg>
                            </div>
                        )}
                        
                        {/* Navigation Overlay */}
                        {navigationMode && (
                            <div className="absolute top-4 left-4 right-4 bg-blue-600 text-white p-4 rounded-lg shadow-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                                        <span className="font-semibold">Navigation Active</span>
                                    </div>
                                    <span className="text-sm">{liveNavigation.timeToDestination}</span>
                                </div>
                                <p className="text-lg font-bold">{liveNavigation.nextTurn}</p>
                                <p className="text-sm opacity-90">{liveNavigation.nextStreet}</p>
                                <div className="flex justify-between items-center mt-2 text-sm">
                                    <span>Speed: {liveNavigation.currentSpeed}/{liveNavigation.speedLimit} km/h</span>
                                    <span>{liveNavigation.distanceToDestination} remaining</span>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
                
                {/* Side Panel */}
                <div className="space-y-4">
                    {activeTab === 'live' && (
                        <>
                            <Card>
                                <h3 className="font-bold mb-3 flex items-center">
                                    <Activity className="mr-2 text-blue-500" size={20}/>
                                    Live Status
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Current Speed</span>
                                        <span className="font-bold text-lg text-blue-600">68 km/h</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">ETA to Destination</span>
                                        <span className="font-bold text-lg text-green-600">12 min</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Distance Remaining</span>
                                        <span className="font-bold text-lg text-purple-600">8.5 km</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Traffic Condition</span>
                                        <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm font-medium">Moderate</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Fuel/Battery</span>
                                        <span className="font-semibold">{selectedVehicle.type === 'EV' ? '80%' : '75%'}</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Next Toll</span>
                                        <span className="font-semibold text-orange-600">₹45 in 3.2 km</span>
                                    </div>
                                </div>
                            </Card>
                            
                            <Card>
                                <h3 className="font-bold mb-3 flex items-center">
                                    <AlertTriangle className="mr-2 text-orange-500" size={20}/>
                                    Live Alerts
                                </h3>
                                <div className="space-y-3">
                                    {mockTrafficAlerts.map(alert => (
                                        <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                                            alert.severity === 'High' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' : 
                                            alert.severity === 'Medium' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                                        }`}>
                                            <div className="flex items-center justify-between mb-1">
                                                <p className="text-sm font-semibold">{alert.type}</p>
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                    alert.severity === 'High' ? 'bg-red-500 text-white' : 
                                                    alert.severity === 'Medium' ? 'bg-yellow-500 text-white' : 'bg-blue-500 text-white'
                                                }`}>{alert.severity}</span>
                                            </div>
                                            <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">{alert.location}</p>
                                            <div className="flex justify-between items-center">
                                                <p className="text-xs font-medium text-orange-600">Delay: {alert.eta}</p>
                                                <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">Avoid Route</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </>
                    )}
                    
                    {activeTab === 'routes' && (
                        <Card>
                            <h3 className="font-bold mb-3 flex items-center">
                                <MapPin className="mr-2 text-purple-500" size={20}/>
                                Route Options
                            </h3>
                            <div className="space-y-3">
                                {mockRoutes.map(route => (
                                    <div key={route.id} onClick={() => setSelectedRoute(route)} className={`p-3 rounded-lg cursor-pointer transition border-2 ${selectedRoute?.id === route.id ? 'bg-blue-100 dark:bg-blue-900/30 border-blue-500' : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border-transparent'}`}>
                                        <div className="flex justify-between items-start mb-2">
                                            <p className="font-semibold text-sm">{route.name}</p>
                                            {selectedRoute?.id === route.id && <CheckCircle className="text-blue-500" size={16}/>}
                                        </div>
                                        <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                                            <div className="flex items-center space-x-1 text-blue-600">
                                                <span>📏</span><span className="font-medium">{route.distance}</span>
                                            </div>
                                            <div className="flex items-center space-x-1 text-green-600">
                                                <span>⏱️</span><span className="font-medium">{route.time}</span>
                                            </div>
                                            <div className="flex items-center space-x-1 text-purple-600">
                                                <span>💰</span><span className="font-medium">{route.toll}</span>
                                            </div>
                                            <div className="flex items-center space-x-1 text-orange-600">
                                                <span>⛽</span><span className="font-medium">{route.fuelCost}</span>
                                            </div>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center space-x-2">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                    route.traffic === 'Low' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                                                    route.traffic === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                                }`}>{route.traffic}</span>
                                                <span className="text-xs text-orange-600 dark:text-orange-400 flex items-center space-x-1">
                                                    <span>📷</span><span>{route.speedCameras}</span>
                                                </span>
                                            </div>
                                            <button className="text-xs bg-indigo-600 text-white px-2 py-1 rounded hover:bg-indigo-700 transition">Select</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                    
                    {activeTab === 'nearby' && (
                        <Card>
                            <h3 className="font-bold mb-3 flex items-center">
                                <Search className="mr-2 text-teal-500" size={20}/>
                                Nearby Places
                            </h3>
                            <div className="mb-3">
                                <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm">
                                    <option>All Categories</option>
                                    <option>Fuel Stations</option>
                                    <option>Parking</option>
                                    <option>Restaurants</option>
                                    <option>Hospitals</option>
                                    <option>ATMs</option>
                                    <option>Shopping</option>
                                </select>
                            </div>
                            <div className="space-y-3 max-h-96 overflow-y-auto">
                                {mockNearbyPOIs.map(poi => (
                                    <div key={poi.id} onClick={() => setSelectedPOI(poi)} className={`p-3 rounded-lg cursor-pointer transition border-2 ${selectedPOI?.id === poi.id ? 'bg-teal-50 dark:bg-teal-900/20 border-teal-500' : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border-transparent'}`}>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start space-x-3">
                                                <span className="text-2xl">{poi.icon}</span>
                                                <div className="flex-1">
                                                    <div className="flex items-center space-x-2 mb-1">
                                                        <p className="font-semibold text-sm">{poi.name}</p>
                                                        <div className={`w-2 h-2 rounded-full ${poi.open ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                                    </div>
                                                    <div className="flex items-center space-x-2 mb-1">
                                                        <span className="text-xs text-gray-500">{poi.distance}</span>
                                                        <div className="flex items-center space-x-1">
                                                            <Star className="text-yellow-500" size={10} fill="currentColor"/>
                                                            <span className="text-xs">{poi.rating}</span>
                                                        </div>
                                                        {poi.waitTime && <span className="text-xs text-orange-600">⏱️ {poi.waitTime}</span>}
                                                    </div>
                                                    <p className="text-xs font-medium text-green-600 dark:text-green-400">{poi.price}</p>
                                                    <p className="text-xs text-gray-500">{poi.hours}</p>
                                                    <div className="flex flex-wrap gap-1 mt-1">
                                                        {poi.services.slice(0, 3).map((service, i) => (
                                                            <span key={i} className="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs">{service}</span>
                                                        ))}
                                                    </div>
                                                    {poi.offers && (
                                                        <div className="mt-1">
                                                            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">🎁 {poi.offers[0]}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex flex-col space-y-1">
                                                <button className="text-xs text-blue-600 hover:text-blue-700 font-medium px-2 py-1 bg-blue-50 rounded">Navigate</button>
                                                <button className="text-xs text-green-600 hover:text-green-700 font-medium px-2 py-1 bg-green-50 rounded">Call</button>
                                                <button className="text-xs text-purple-600 hover:text-purple-700 font-medium px-2 py-1 bg-purple-50 rounded">Details</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                    
                    {selectedVehicle.type === 'EV' && (
                        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                            <h3 className="font-bold mb-3 flex items-center text-green-700 dark:text-green-300">
                                <BatteryCharging className="mr-2" size={20}/>
                                Charging Stations
                            </h3>
                            <div className="space-y-3">
                                {mockChargingStations.map(station => (
                                    <div key={station.id} className="p-3 bg-white/70 dark:bg-gray-800/70 rounded-lg">
                                        <div className="flex justify-between items-start mb-2">
                                            <p className="font-semibold text-sm">{station.name}</p>
                                            <div className="flex items-center space-x-1">
                                                <Star className="text-yellow-500" size={12} fill="currentColor"/>
                                                <span className="text-xs">{station.rating}</span>
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{station.location} • {station.distance}</p>
                                        <div className="flex justify-between items-center">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                station.available > 2 ? 'bg-green-100 text-green-800' :
                                                station.available > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                                {station.available}/{station.total} Available
                                            </span>
                                            <span className="text-xs font-semibold text-green-700">{station.price}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                    
                    {activeTab === 'weather' && (
                        <>
                            <Card>
                                <h3 className="font-bold mb-3 flex items-center">
                                    <Globe className="mr-2 text-blue-500" size={20}/>
                                    Weather Conditions
                                </h3>
                                <div className="text-center mb-4">
                                    <div className="text-4xl mb-2">{weatherInfo.icon}</div>
                                    <p className="text-2xl font-bold">{weatherInfo.temp}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{weatherInfo.condition}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Humidity</span>
                                        <span className="font-semibold">{weatherInfo.humidity}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Visibility</span>
                                        <span className="font-semibold">{weatherInfo.visibility}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Wind Speed</span>
                                        <span className="font-semibold">{weatherInfo.windSpeed}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Driving</span>
                                        <span className="font-semibold text-green-600">Good</span>
                                    </div>
                                </div>
                            </Card>
                            
                            <Card>
                                <h3 className="font-bold mb-3 flex items-center">
                                    <AlertTriangle className="mr-2 text-orange-500" size={20}/>
                                    Speed Cameras Ahead
                                </h3>
                                <div className="space-y-3">
                                    {speedCameras.map(camera => (
                                        <div key={camera.id} className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                                                    <span className="text-white text-xs">📷</span>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-sm">{camera.location}</p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">Speed limit: {camera.speed}</p>
                                                </div>
                                            </div>
                                            <span className="text-sm font-semibold text-orange-600">{camera.distance}</span>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const WalletPage = ({ selectedVehicle }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [showAddFunds, setShowAddFunds] = useState(false);
    const [selectedAmount, setSelectedAmount] = useState(500);
    
    const quickAmounts = [200, 500, 1000, 2000, 5000];
    const paymentMethods = [
        { id: 1, type: 'UPI', name: 'Google Pay', icon: '📱', primary: true },
        { id: 2, type: 'Card', name: '**** 4532', icon: '💳', primary: false },
        { id: 3, type: 'Bank', name: 'SBI Account', icon: '🏦', primary: false }
    ];
    
    const monthlyBudget = {
        total: 3000,
        spent: 1840,
        categories: [
            { name: 'Tolls', budget: 800, spent: 520, color: '#8884d8' },
            { name: 'Fuel/Charging', budget: 1200, spent: 680, color: '#82ca9d' },
            { name: 'Parking', budget: 500, spent: 340, color: '#ffc658' },
            { name: 'Fines', budget: 300, spent: 200, color: '#ff7300' },
            { name: 'Maintenance', budget: 200, spent: 100, color: '#00ff88' }
        ]
    };
    
    const recentOffers = [
        { id: 1, title: '10% Cashback on Toll Payments', desc: 'Valid till Dec 31', code: 'TOLL10', color: 'bg-blue-500' },
        { id: 2, title: 'Free Parking for 1 Hour', desc: 'At partner locations', code: 'PARK1HR', color: 'bg-green-500' },
        { id: 3, title: '₹50 Off on Next Top-up', desc: 'Minimum ₹500', code: 'SAVE50', color: 'bg-purple-500' }
    ];
    
    const spendingInsights = {
        weeklyTrend: '+12%',
        mostExpensive: 'Tolls (₹520)',
        avgDaily: '₹61',
        cashbackEarned: '₹184',
        predictions: {
            nextWeek: '₹420',
            monthEnd: '₹2100'
        }
    };
    
    const loyaltyProgram = {
        points: 2450,
        tier: 'Gold',
        nextTier: 'Platinum',
        pointsToNext: 550,
        benefits: ['5% Cashback', 'Priority Support', 'Free Parking Hours']
    };
    
    return (
        <div className="space-y-6">
            {/* Wallet Header */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="md:col-span-2 bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-indigo-100 text-sm">Total Balance</p>
                            <p className="text-4xl font-bold">₹{selectedVehicle.walletBalance.toFixed(2)}</p>
                        </div>
                        <Wallet className="text-indigo-200" size={32}/>
                    </div>
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-xs text-indigo-200">This Month Spent</p>
                            <p className="text-lg font-semibold">₹{monthlyBudget.spent}</p>
                        </div>
                        <button onClick={() => setShowAddFunds(true)} className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-medium transition">
                            Add Funds
                        </button>
                    </div>
                </Card>
                
                <StatCard icon={TrendingUp} title="Monthly Savings" value={`₹${monthlyBudget.total - monthlyBudget.spent}`} unit="" color="bg-green-500" />
                <StatCard icon={Target} title="Budget Used" value={`${((monthlyBudget.spent / monthlyBudget.total) * 100).toFixed(0)}`} unit="%" color="bg-orange-500" />
            </div>
            
            {/* Navigation Tabs */}
            <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
                {['overview', 'transactions', 'budget', 'offers'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-md font-medium capitalize transition ${activeTab === tab ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-600 dark:text-gray-400'}`}>
                        {tab}
                    </button>
                ))}
            </div>
            
            {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <h3 className="text-lg font-bold mb-4">Spending Trends (6 Months)</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <AreaChart data={mockSpendingAnalysis.lastSixMonths}>
                                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip formatter={(value) => [`₹${value}`, 'Amount Spent']} />
                                    <Area type="monotone" dataKey="amount" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </Card>
                        
                        <Card>
                            <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
                            <div className="space-y-3">
                                {mockWalletTransactions.slice(0, 5).map(tx => (
                                    <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                                tx.type === 'Toll' ? 'bg-blue-100 text-blue-600' :
                                                tx.type === 'Top-up' ? 'bg-green-100 text-green-600' :
                                                tx.type === 'Parking' ? 'bg-purple-100 text-purple-600' :
                                                tx.type === 'Fine' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                            }`}>
                                                {tx.type === 'Toll' ? '🛣️' : tx.type === 'Top-up' ? '💰' : tx.type === 'Parking' ? '🅿️' : tx.type === 'Fine' ? '⚠️' : '⚡'}
                                            </div>
                                            <div>
                                                <p className="font-semibold">{tx.type}</p>
                                                <p className="text-sm text-gray-500">{tx.location}</p>
                                                <p className="text-xs text-gray-400">{tx.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-bold text-lg ${tx.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toFixed(2)}
                                            </p>
                                            <p className="text-xs text-gray-500">{tx.category}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-4 text-indigo-600 font-medium hover:bg-indigo-50 dark:hover:bg-indigo-900/20 py-2 rounded-lg transition">
                                View All Transactions
                            </button>
                        </Card>
                    </div>
                    
                    <div className="space-y-6">
                        <Card>
                            <h3 className="font-bold mb-4">Category Breakdown</h3>
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie data={mockSpendingAnalysis.thisMonth.categories} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="amount">
                                        {mockSpendingAnalysis.thisMonth.categories.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                                    </Pie>
                                    <Tooltip formatter={(value) => `₹${value}`} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="space-y-2 mt-4">
                                {mockSpendingAnalysis.thisMonth.categories.map((cat, i) => (
                                    <div key={i} className="flex items-center justify-between text-sm">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-3 h-3 rounded-full" style={{backgroundColor: cat.color}}></div>
                                            <span>{cat.name}</span>
                                        </div>
                                        <span className="font-semibold">₹{cat.amount}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                        
                        <Card>
                            <h3 className="font-bold mb-4">Spending Insights</h3>
                            <div className="space-y-4">
                                <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium">Weekly Trend</span>
                                        <span className="text-green-600 font-semibold">{spendingInsights.weeklyTrend}</span>
                                    </div>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">You're spending {spendingInsights.weeklyTrend} more than last week</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <p className="text-xs text-gray-500">Avg Daily</p>
                                        <p className="font-bold text-lg">{spendingInsights.avgDaily}</p>
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <p className="text-xs text-gray-500">Cashback Earned</p>
                                        <p className="font-bold text-lg text-green-600">{spendingInsights.cashbackEarned}</p>
                                    </div>
                                </div>
                                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <Star className="text-purple-600" size={16}/>
                                        <span className="text-sm font-medium">Loyalty Status: {loyaltyProgram.tier}</span>
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                        <span>{loyaltyProgram.points} points</span>
                                        <span>{loyaltyProgram.pointsToNext} to {loyaltyProgram.nextTier}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-purple-500 h-2 rounded-full" style={{width: `${(loyaltyProgram.points / (loyaltyProgram.points + loyaltyProgram.pointsToNext)) * 100}%`}}></div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                        
                        <Card>
                            <h3 className="font-bold mb-4">Quick Actions</h3>
                            <div className="grid grid-cols-2 gap-3">
                                <button className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition">
                                    <DollarSign className="text-blue-600 mb-2" size={24}/>
                                    <p className="text-sm font-medium">Pay Toll</p>
                                </button>
                                <button className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition">
                                    <Car className="text-green-600 mb-2" size={24}/>
                                    <p className="text-sm font-medium">Pay Parking</p>
                                </button>
                                <button className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition">
                                    <Zap className="text-purple-600 mb-2" size={24}/>
                                    <p className="text-sm font-medium">Charge EV</p>
                                </button>
                                <button className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition">
                                    <Gift className="text-orange-600 mb-2" size={24}/>
                                    <p className="text-sm font-medium">Rewards</p>
                                </button>
                            </div>
                        </Card>
                    </div>
                </div>
            )}
            
            {activeTab === 'transactions' && (
                <Card>
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold">All Transactions</h3>
                        <div className="flex space-x-2">
                            <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                <option>All Categories</option>
                                <option>Tolls</option>
                                <option>Parking</option>
                                <option>Charging</option>
                            </select>
                            <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                <option>Last 30 Days</option>
                                <option>Last 7 Days</option>
                                <option>This Month</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {mockWalletTransactions.map(tx => (
                            <div key={tx.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                <div className="flex items-center space-x-4">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg ${
                                        tx.type === 'Toll' ? 'bg-blue-100 text-blue-600' :
                                        tx.type === 'Top-up' ? 'bg-green-100 text-green-600' :
                                        tx.type === 'Parking' ? 'bg-purple-100 text-purple-600' :
                                        tx.type === 'Fine' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                    }`}>
                                        {tx.type === 'Toll' ? '🛣️' : tx.type === 'Top-up' ? '💰' : tx.type === 'Parking' ? '🅿️' : tx.type === 'Fine' ? '⚠️' : '⚡'}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{tx.type}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{tx.location}</p>
                                        <p className="text-xs text-gray-500">{tx.date}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-bold text-xl ${tx.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                        {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toFixed(2)}
                                    </p>
                                    <p className="text-sm text-gray-500">{tx.category}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}
            
            {activeTab === 'budget' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Monthly Budget Overview</h3>
                        <div className="mb-6">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium">Total Budget</span>
                                <span className="font-bold">₹{monthlyBudget.total}</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                <div className="bg-gradient-to-r from-green-500 to-yellow-500 h-3 rounded-full" style={{width: `${(monthlyBudget.spent / monthlyBudget.total) * 100}%`}}></div>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
                                <span>Spent: ₹{monthlyBudget.spent}</span>
                                <span>Remaining: ₹{monthlyBudget.total - monthlyBudget.spent}</span>
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            {monthlyBudget.categories.map((cat, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-sm font-medium">{cat.name}</span>
                                        <span className="text-sm">₹{cat.spent} / ₹{cat.budget}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div className="h-2 rounded-full" style={{width: `${Math.min((cat.spent / cat.budget) * 100, 100)}%`, backgroundColor: cat.color}}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Budget Insights</h3>
                        <div className="space-y-4">
                            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <div className="flex items-center space-x-2 mb-2">
                                    <CheckCircle className="text-green-600" size={20}/>
                                    <span className="font-semibold text-green-800 dark:text-green-300">Great Job!</span>
                                </div>
                                <p className="text-sm text-green-700 dark:text-green-400">You're 38% under budget this month. Keep up the good work!</p>
                            </div>
                            
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <div className="flex items-center space-x-2 mb-2">
                                    <TrendingUp className="text-blue-600" size={20}/>
                                    <span className="font-semibold text-blue-800 dark:text-blue-300">Savings Tip</span>
                                </div>
                                <p className="text-sm text-blue-700 dark:text-blue-400">Consider carpooling during peak hours to reduce toll expenses.</p>
                            </div>
                            
                            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                <div className="flex items-center space-x-2 mb-2">
                                    <Target className="text-purple-600" size={20}/>
                                    <span className="font-semibold text-purple-800 dark:text-purple-300">Goal Progress</span>
                                </div>
                                <p className="text-sm text-purple-700 dark:text-purple-400">You're on track to save ₹500 this month compared to last month.</p>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
            
            {activeTab === 'offers' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recentOffers.map(offer => (
                        <Card key={offer.id} className="relative overflow-hidden">
                            <div className={`absolute top-0 right-0 w-16 h-16 ${offer.color} opacity-10 rounded-full -mr-8 -mt-8`}></div>
                            <div className="relative">
                                <div className={`w-12 h-12 ${offer.color} rounded-lg flex items-center justify-center mb-4`}>
                                    <Gift className="text-white" size={24}/>
                                </div>
                                <h3 className="font-bold mb-2">{offer.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{offer.desc}</p>
                                <div className="flex items-center justify-between">
                                    <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm font-mono">{offer.code}</code>
                                    <button className="text-indigo-600 font-medium hover:text-indigo-700">Apply</button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
            
            {/* Add Funds Modal */}
            {showAddFunds && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-md">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Add Funds</h3>
                            <button onClick={() => setShowAddFunds(false)} className="text-gray-500 hover:text-gray-700">
                                ✕
                            </button>
                        </div>
                        
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-3">Select Amount</label>
                                <div className="grid grid-cols-3 gap-3 mb-4">
                                    {quickAmounts.map(amount => (
                                        <button key={amount} onClick={() => setSelectedAmount(amount)} className={`p-3 rounded-lg border-2 transition ${selectedAmount === amount ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-700'}`}>
                                            ₹{amount}
                                        </button>
                                    ))}
                                </div>
                                <input type="number" value={selectedAmount} onChange={(e) => setSelectedAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800" placeholder="Custom amount" />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium mb-3">Payment Method</label>
                                <div className="space-y-2">
                                    {paymentMethods.map(method => (
                                        <div key={method.id} className={`flex items-center justify-between p-3 border-2 rounded-lg cursor-pointer transition ${method.primary ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-700'}`}>
                                            <div className="flex items-center space-x-3">
                                                <span className="text-2xl">{method.icon}</span>
                                                <div>
                                                    <p className="font-semibold">{method.name}</p>
                                                    <p className="text-sm text-gray-500">{method.type}</p>
                                                </div>
                                            </div>
                                            {method.primary && <CheckCircle className="text-indigo-500" size={20}/>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-semibold">
                                Add ₹{selectedAmount}
                            </button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

const SafetyPage = ({ selectedVehicle }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
            <h3 className="text-lg font-bold mb-4">Driver Score Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={selectedVehicle.driverScoreHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </Card>
        <Card>
            <h3 className="text-lg font-bold mb-4">Safety Metrics</h3>
            <div className="space-y-4">
                {mockSafetyMetrics.behaviorBreakdown.map((metric, i) => (
                    <div key={i}>
                        <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium">{metric.behavior}</span>
                            <span className="text-sm">{metric.percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="h-2 rounded-full" style={{width: `${metric.percentage}%`, backgroundColor: metric.color}}></div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
        <Card className="md:col-span-2">
            <h3 className="text-lg font-bold mb-4">Recent Events</h3>
            <div className="space-y-3">
                {mockDrivingEvents.map((event, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                        <div>
                            <p className="font-semibold">{event.type}</p>
                            <p className="text-sm text-gray-500">{event.location} - {event.time}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            event.severity === 'Excellent' ? 'bg-green-100 text-green-800' :
                            event.severity === 'Good' ? 'bg-blue-100 text-blue-800' :
                            event.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                        }`}>{event.severity}</span>
                    </div>
                ))}
            </div>
        </Card>
    </div>
);

const ProfilePage = ({ user, selectedVehicle }) => {
    const [activeTab, setActiveTab] = useState('profile');
    const [editMode, setEditMode] = useState(false);
    const [profileData, setProfileData] = useState({
        name: user.name,
        email: user.email,
        phone: '+91 98765 43210',
        address: '123 Bhubaneswar, Odisha 751024',
        emergencyContact: '+91 87654 32109'
    });
    
    const userVehicles = user.vehicles.map(id => mockVehicles[id]).filter(Boolean);
    
    const allAchievements = [
        { id: 1, name: 'Eco Driver', desc: 'Saved 1000+ kg CO₂', icon: '🌱', earned: true, date: '2024-03-15' },
        { id: 2, name: 'Safe Driver', desc: 'No violations for 6 months', icon: '🛡️', earned: true, date: '2024-06-20' },
        { id: 3, name: '1000 Trips', desc: 'Completed 1000 trips', icon: '🏆', earned: true, date: '2024-09-10' },
        { id: 4, name: 'Speed Demon', desc: 'Maintain optimal speed', icon: '⚡', earned: false, progress: 75 },
        { id: 5, name: 'Night Owl', desc: 'Complete 50 night trips', icon: '🌙', earned: false, progress: 32 },
        { id: 6, name: 'Fuel Saver', desc: 'Save 500L fuel equivalent', icon: '⛽', earned: false, progress: 68 }
    ];
    
    const preferences = {
        notifications: {
            traffic: true,
            tolls: true,
            maintenance: false,
            offers: true
        },
        privacy: {
            shareLocation: true,
            shareStats: false,
            publicProfile: false
        },
        display: {
            darkMode: false,
            language: 'English',
            units: 'Metric'
        }
    };
    
    const drivingStats = {
        thisYear: {
            trips: user.totalTrips,
            distance: user.totalDistance,
            avgScore: 85,
            bestMonth: 'September',
            violations: 2,
            savings: 2400
        },
        monthlyData: [
            { month: 'Jan', trips: 89, distance: 1456, score: 82 },
            { month: 'Feb', trips: 76, distance: 1234, score: 85 },
            { month: 'Mar', trips: 92, distance: 1567, score: 88 },
            { month: 'Apr', trips: 85, distance: 1389, score: 84 },
            { month: 'May', trips: 98, distance: 1678, score: 89 },
            { month: 'Jun', trips: 87, distance: 1445, score: 87 }
        ]
    };
    
    const socialFeatures = {
        friends: [
            { name: 'Rajesh Kumar', score: 92, rank: 'Gold' },
            { name: 'Priya Singh', score: 88, rank: 'Silver' },
            { name: 'Amit Patel', score: 85, rank: 'Silver' }
        ],
        leaderboard: { position: 15, outOf: 1247, percentile: 98.8 },
        challenges: [
            { name: 'Eco Week Challenge', progress: 75, reward: '₹100 cashback', daysLeft: 3 },
            { name: 'Safe Driver Month', progress: 45, reward: 'Insurance discount', daysLeft: 18 }
        ]
    };
    
    const emergencyContacts = [
        { name: 'Spouse', number: '+91 98765 43210', relation: 'Primary' },
        { name: 'Parent', number: '+91 87654 32109', relation: 'Secondary' }
    ];
    
    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Profile Header */}
            <Card className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10"></div>
                <div className="relative flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                            <span className="text-white text-3xl font-bold">{user.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                            <CheckCircle className="text-white" size={16}/>
                        </div>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full text-sm font-medium">Premium</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-1">{user.email}</p>
                        <p className="text-sm text-gray-500">Member since {new Date(user.joinDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
                        <div className="flex items-center space-x-4 mt-4">
                            <div className="flex items-center space-x-1">
                                <Star className="text-yellow-500" size={16} fill="currentColor"/>
                                <span className="font-semibold">4.8 Rating</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Shield className="text-green-500" size={16}/>
                                <span className="font-semibold">{selectedVehicle.driverScore}/100 Score</span>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => setEditMode(!editMode)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                        {editMode ? 'Save Changes' : 'Edit Profile'}
                    </button>
                </div>
            </Card>
            
            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={Car} title="Total Trips" value={user.totalTrips || 1247} unit="" color="bg-blue-500" />
                <StatCard icon={MapPin} title="Distance" value={user.totalDistance || 18650} unit="km" color="bg-green-500" />
                <StatCard icon={Zap} title="CO₂ Saved" value={user.carbonSaved || 2.4} unit="tons" color="bg-purple-500" />
                <StatCard icon={DollarSign} title="Savings" value={drivingStats.thisYear.savings || 15420} unit="₹" color="bg-orange-500" />
            </div>
            
            {/* Navigation Tabs */}
            <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
                {['profile', 'vehicles', 'achievements', 'stats', 'settings'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-md font-medium capitalize transition ${activeTab === tab ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-600 dark:text-gray-400'}`}>
                        {tab}
                    </button>
                ))}
            </div>
            
            {activeTab === 'profile' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Personal Information</h3>
                        <div className="space-y-4">
                            {Object.entries(profileData).map(([key, value]) => (
                                <div key={key}>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 capitalize">
                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                    </label>
                                    <input type={key === 'email' ? 'email' : 'text'} value={value} onChange={(e) => setProfileData({...profileData, [key]: e.target.value})} disabled={!editMode} className={`w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg ${editMode ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'} transition`} />
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Social Ranking</h3>
                        <div className="text-center mb-4">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mb-3">
                                <span className="text-2xl font-bold text-white">#{socialFeatures.leaderboard.position}</span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">out of {socialFeatures.leaderboard.outOf.toLocaleString()} drivers</p>
                        </div>
                        
                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm">Friends</h4>
                            {socialFeatures.friends.map((friend, i) => (
                                <div key={i} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <span className="text-sm font-medium">{friend.name}</span>
                                    <span className="text-sm font-bold">{friend.score}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Emergency Contacts</h3>
                        <div className="space-y-3">
                            {emergencyContacts.map((contact, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div>
                                        <p className="font-semibold">{contact.name}</p>
                                        <p className="text-sm text-gray-500">{contact.number}</p>
                                    </div>
                                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                                        {contact.relation}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                        <Clock className="text-blue-600 dark:text-blue-400" size={20}/>
                                    </div>
                                    <div>
                                        <p className="font-semibold">Average Trip Duration</p>
                                        <p className="text-sm text-gray-500">Based on last 30 trips</p>
                                    </div>
                                </div>
                                <span className="text-xl font-bold">28 min</span>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                                        <TrendingUp className="text-green-600 dark:text-green-400" size={20}/>
                                    </div>
                                    <div>
                                        <p className="font-semibold">Best Month</p>
                                        <p className="text-sm text-gray-500">Highest driver score</p>
                                    </div>
                                </div>
                                <span className="text-xl font-bold">{drivingStats.thisYear.bestMonth}</span>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                                        <AlertTriangle className="text-red-600 dark:text-red-400" size={20}/>
                                    </div>
                                    <div>
                                        <p className="font-semibold">Traffic Violations</p>
                                        <p className="text-sm text-gray-500">This year</p>
                                    </div>
                                </div>
                                <span className="text-xl font-bold">{drivingStats.thisYear.violations}</span>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
            
            {activeTab === 'vehicles' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {userVehicles.map(vehicle => (
                        <Card key={vehicle.name} className="relative">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-bold">{vehicle.name}</h3>
                                    <p className="text-gray-500">{vehicle.plate}</p>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                                    vehicle.type === 'EV' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                                }`}>
                                    {vehicle.type === 'EV' ? 'Electric' : 'Petrol'}
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-2xl font-bold text-blue-600">{vehicle.driverScore}</p>
                                    <p className="text-sm text-gray-500">Driver Score</p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-2xl font-bold text-green-600">{vehicle.mileage.toLocaleString()}</p>
                                    <p className="text-sm text-gray-500">Total km</p>
                                </div>
                            </div>
                            
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Year</span>
                                    <span className="font-semibold">{vehicle.year}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Efficiency</span>
                                    <span className="font-semibold">{vehicle.efficiency} {vehicle.type === 'EV' ? 'km/kWh' : 'km/l'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Last Service</span>
                                    <span className="font-semibold">{vehicle.lastService}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Insurance</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs font-medium">{vehicle.insurance}</span>
                                </div>
                            </div>
                            
                            <button className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
                                Manage Vehicle
                            </button>
                        </Card>
                    ))}
                    
                    <Card className="border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center min-h-[300px]">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Car className="text-gray-400" size={32}/>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Add New Vehicle</h3>
                            <p className="text-gray-500 mb-4">Register another vehicle to your account</p>
                            <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                                Add Vehicle
                            </button>
                        </div>
                    </Card>
                </div>
            )}
            
            {activeTab === 'achievements' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allAchievements.map(achievement => (
                        <Card key={achievement.id} className={`relative ${achievement.earned ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-800' : 'opacity-75'}`}>
                            <div className="flex items-start space-x-4">
                                <div className={`text-4xl ${achievement.earned ? '' : 'grayscale'}`}>
                                    {achievement.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold mb-1">{achievement.name}</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{achievement.desc}</p>
                                    
                                    {achievement.earned ? (
                                        <div className="flex items-center space-x-2">
                                            <CheckCircle className="text-green-500" size={16}/>
                                            <span className="text-sm font-medium text-green-700 dark:text-green-400">Earned on {achievement.date}</span>
                                        </div>
                                    ) : (
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Progress</span>
                                                <span>{achievement.progress}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div className="bg-indigo-500 h-2 rounded-full transition-all duration-500" style={{width: `${achievement.progress}%`}}></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
            
            {activeTab === 'stats' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Monthly Performance</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={drivingStats.monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                                <XAxis dataKey="month" />
                                <YAxis yAxisId="trips" orientation="left" />
                                <YAxis yAxisId="score" orientation="right" />
                                <Tooltip />
                                <Legend />
                                <Bar yAxisId="trips" dataKey="trips" fill="#8884d8" name="Trips" />
                                <Line yAxisId="score" type="monotone" dataKey="score" stroke="#82ca9d" strokeWidth={2} name="Driver Score" />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                    
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Driving Insights</h3>
                        <div className="space-y-4">
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <div className="flex items-center space-x-2 mb-2">
                                    <TrendingUp className="text-blue-600" size={20}/>
                                    <span className="font-semibold text-blue-800 dark:text-blue-300">Improvement</span>
                                </div>
                                <p className="text-sm text-blue-700 dark:text-blue-400">Your driver score improved by 12% this month!</p>
                            </div>
                            
                            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <div className="flex items-center space-x-2 mb-2">
                                    <Zap className="text-green-600" size={20}/>
                                    <span className="font-semibold text-green-800 dark:text-green-300">Eco Impact</span>
                                </div>
                                <p className="text-sm text-green-700 dark:text-green-400">You've saved {user.carbonSaved} tons of CO₂ this year - equivalent to planting {Math.floor(user.carbonSaved * 22)} trees!</p>
                            </div>
                            
                            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                <div className="flex items-center space-x-2 mb-2">
                                    <Target className="text-purple-600" size={20}/>
                                    <span className="font-semibold text-purple-800 dark:text-purple-300">Next Goal</span>
                                </div>
                                <p className="text-sm text-purple-700 dark:text-purple-400">Complete 50 more trips to unlock the "Road Warrior" achievement!</p>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
            
            {activeTab === 'settings' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Notification Preferences</h3>
                        <div className="space-y-4">
                            {Object.entries(preferences.notifications).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                                        <p className="text-sm text-gray-500">Receive {key} notifications</p>
                                    </div>
                                    <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${value ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${value ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Privacy Settings</h3>
                        <div className="space-y-4">
                            {Object.entries(preferences.privacy).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                                        <p className="text-sm text-gray-500">Allow {key.replace(/([A-Z])/g, ' $1').toLowerCase()}</p>
                                    </div>
                                    <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${value ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${value ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Display Preferences</h3>
                        <div className="space-y-4">
                            {Object.entries(preferences.display).map(([key, value]) => (
                                <div key={key}>
                                    <label className="block text-sm font-medium mb-2 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
                                    {key === 'language' ? (
                                        <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                            <option>English</option>
                                            <option>Hindi</option>
                                            <option>Odia</option>
                                        </select>
                                    ) : key === 'units' ? (
                                        <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                            <option>Metric</option>
                                            <option>Imperial</option>
                                        </select>
                                    ) : (
                                        <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${value ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${value ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>
                    
                    <Card>
                        <h3 className="text-lg font-bold mb-4">Account Actions</h3>
                        <div className="space-y-3">
                            <button className="w-full p-3 text-left bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                                <div className="flex items-center space-x-3">
                                    <Lock className="text-gray-600" size={20}/>
                                    <div>
                                        <p className="font-medium">Change Password</p>
                                        <p className="text-sm text-gray-500">Update your account password</p>
                                    </div>
                                </div>
                            </button>
                            
                            <button className="w-full p-3 text-left bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                                <div className="flex items-center space-x-3">
                                    <Database className="text-gray-600" size={20}/>
                                    <div>
                                        <p className="font-medium">Export Data</p>
                                        <p className="text-sm text-gray-500">Download your account data</p>
                                    </div>
                                </div>
                            </button>
                            
                            <button className="w-full p-3 text-left bg-red-50 dark:bg-red-900/20 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition">
                                <div className="flex items-center space-x-3">
                                    <AlertTriangle className="text-red-600" size={20}/>
                                    <div>
                                        <p className="font-medium text-red-700 dark:text-red-400">Delete Account</p>
                                        <p className="text-sm text-red-500">Permanently delete your account</p>
                                    </div>
                                </div>
                            </button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};


// Admin Pages
const AdminIncidents = ({ incidents, setIncidents }) => {
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterSeverity, setFilterSeverity] = useState('All');
    const [sortBy, setSortBy] = useState('timestamp');
    const [selectedIncident, setSelectedIncident] = useState(null);
    
    const filteredIncidents = incidents.filter(incident => {
        const statusMatch = filterStatus === 'All' || incident.status === filterStatus;
        const severityMatch = filterSeverity === 'All' || incident.severity === filterSeverity;
        return statusMatch && severityMatch;
    }).sort((a, b) => {
        if (sortBy === 'timestamp') return new Date(b.timestamp) - new Date(a.timestamp);
        if (sortBy === 'severity') {
            const severityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
            return severityOrder[b.severity] - severityOrder[a.severity];
        }
        return 0;
    });
    
    const updateIncidentStatus = (id, newStatus) => {
        setIncidents(prev => prev.map(incident => 
            incident.id === id ? { ...incident, status: newStatus } : incident
        ));
    };
    
    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Incident Management</h2>
                <div className="flex space-x-3">
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                        <option>All</option>
                        <option>Active</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                    </select>
                    <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                        <option>All</option>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card>
                        <div className="space-y-4">
                            {filteredIncidents.map(incident => (
                                <div key={incident.id} onClick={() => setSelectedIncident(incident)} className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                                    selectedIncident?.id === incident.id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                                }`}>
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                incident.severity === 'High' ? 'bg-red-100 text-red-800' :
                                                incident.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                                            }`}>{incident.severity}</span>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                incident.status === 'Active' ? 'bg-red-100 text-red-800' :
                                                incident.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                                            }`}>{incident.status}</span>
                                        </div>
                                        <span className="text-sm text-gray-500">{incident.reported}</span>
                                    </div>
                                    <h3 className="font-semibold text-lg mb-1">{incident.type}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-2">{incident.location}</p>
                                    <div className="flex justify-between text-sm text-gray-500">
                                        <span>{incident.affectedVehicles} vehicles affected</span>
                                        <span>ETA: {incident.estimatedClearance}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
                
                <div>
                    {selectedIncident ? (
                        <Card>
                            <h3 className="text-lg font-bold mb-4">Incident Details</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <p className="text-lg font-semibold">{selectedIncident.type}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Location</label>
                                    <p>{selectedIncident.location}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <select value={selectedIncident.status} onChange={(e) => updateIncidentStatus(selectedIncident.id, e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                        <option>Active</option>
                                        <option>In Progress</option>
                                        <option>Resolved</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Affected Vehicles</label>
                                    <p className="text-2xl font-bold text-red-600">{selectedIncident.affectedVehicles}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Estimated Clearance</label>
                                    <p className="text-lg">{selectedIncident.estimatedClearance}</p>
                                </div>
                                <div className="pt-4 border-t">
                                    <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
                                        Update Incident
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ) : (
                        <Card>
                            <div className="text-center py-8">
                                <AlertTriangle className="mx-auto text-gray-400 mb-4" size={48}/>
                                <p className="text-gray-500">Select an incident to view details</p>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

const AdminVehicles = () => (
    <div className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Vehicle Management</h2>
        <Card>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={Car} title="Total Vehicles" value="187,650" unit="" color="bg-blue-500" />
                <StatCard icon={Zap} title="Online Now" value="156,420" unit="" color="bg-green-500" />
                <StatCard icon={AlertTriangle} title="Maintenance Due" value="2,340" unit="" color="bg-orange-500" />
            </div>
        </Card>
    </div>
);

const AdminRevenue = () => (
    <div className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Revenue Analytics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <h3 className="text-lg font-bold mb-4">Daily Revenue Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={mockRevenueAnalysis.hourlyRevenue}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`₹${(value/1000).toFixed(0)}K`, 'Revenue']} />
                        <Area type="monotone" dataKey="toll" stackId="1" stroke="#8884d8" fill="#8884d8" />
                        <Area type="monotone" dataKey="fine" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                    </AreaChart>
                </ResponsiveContainer>
            </Card>
            <Card>
                <h3 className="text-lg font-bold mb-4">Revenue Breakdown</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <span>Toll Revenue</span>
                        <span className="font-bold text-blue-600">₹{(mockAdminStats.dailyTollRevenue/10000000).toFixed(1)}Cr</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <span>Fine Revenue</span>
                        <span className="font-bold text-green-600">₹{(mockAdminStats.dailyFineRevenue/1000000).toFixed(1)}L</span>
                    </div>
                </div>
            </Card>
        </div>
    </div>
);

const AdminUsers = () => (
    <div className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">User Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard icon={Users} title="Total Users" value={mockAdminStats.totalUsers.toLocaleString()} unit="" color="bg-blue-500" />
            <StatCard icon={UserPlus} title="New Today" value={mockAdminStats.newRegistrations} unit="" color="bg-green-500" />
            <StatCard icon={Car} title="Active Drivers" value="89,450" unit="" color="bg-purple-500" />
            <StatCard icon={Shield} title="Premium Users" value="12,340" unit="" color="bg-orange-500" />
        </div>
    </div>
);

const AdminSettings = () => (
    <div className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">System Settings</h2>
        <Card>
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold mb-4">System Configuration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Toll Rate Multiplier</label>
                            <input type="number" className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800" defaultValue="1.0" step="0.1" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Fine Base Amount</label>
                            <input type="number" className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800" defaultValue="200" />
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">Notification Settings</h3>
                    <div className="space-y-3">
                        <label className="flex items-center">
                            <input type="checkbox" className="mr-3" defaultChecked />
                            <span>Send incident alerts to users</span>
                        </label>
                        <label className="flex items-center">
                            <input type="checkbox" className="mr-3" defaultChecked />
                            <span>Enable traffic predictions</span>
                        </label>
                        <label className="flex items-center">
                            <input type="checkbox" className="mr-3" />
                            <span>Maintenance reminders</span>
                        </label>
                    </div>
                </div>
            </div>
        </Card>
    </div>
);

// Main App Component
const App = () => {
    const [user, setUser] = useState(null);
    const [activePage, setActivePage] = useState('Dashboard');
    const [activeView, setActiveView] = useState('Overview');
    const [selectedVehicle, setSelectedVehicle] = useState(mockVehicles[101]);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [incidents, setIncidents] = useState(mockIncidents);
    
    // Live data simulation
    const [liveData, setLiveData] = useState({
        speed: 68,
        trend: 'up',
        evCharge: 80,
        fuelLevel: 75
    });
    
    const [liveAdminData, setLiveAdminData] = useState(mockAdminStats);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setLiveData(prev => ({
                ...prev,
                speed: Math.max(20, Math.min(120, prev.speed + (Math.random() - 0.5) * 10)),
                evCharge: Math.max(10, Math.min(100, prev.evCharge + (Math.random() - 0.5) * 2)),
                fuelLevel: Math.max(10, Math.min(100, prev.fuelLevel + (Math.random() - 0.5) * 2))
            }));
            
            setLiveAdminData(prev => ({
                ...prev,
                vehiclesOnline: prev.vehiclesOnline + Math.floor((Math.random() - 0.5) * 100),
                activeIncidents: Math.max(0, prev.activeIncidents + Math.floor((Math.random() - 0.5) * 2)),
                avgNetworkSpeed: Math.max(30, Math.min(80, prev.avgNetworkSpeed + (Math.random() - 0.5) * 5))
            }));
        }, 3000);
        
        return () => clearInterval(interval);
    }, []);
    
    const handleLogin = (email, password) => {
        const foundUser = mockUsers[email] || mockAdmins[email];
        if (foundUser && foundUser.password === password) {
            setUser(foundUser);
            if (foundUser.role === 'admin') {
                setActiveView('Overview');
            } else {
                setActivePage('Dashboard');
                if (foundUser.vehicles && foundUser.vehicles[0]) {
                    setSelectedVehicle(mockVehicles[foundUser.vehicles[0]]);
                }
            }
            return true;
        }
        return false;
    };
    
    const handleSignup = (name, email, password) => {
        if (mockUsers[email] || mockAdmins[email]) return false;
        const newUser = { name, email, password, role: 'user', vehicles: [101] };
        mockUsers[email] = newUser;
        setUser(newUser);
        setSelectedVehicle(mockVehicles[101]);
        return true;
    };
    
    const handleLogout = () => {
        setUser(null);
        setActivePage('Dashboard');
        setActiveView('Overview');
    };
    
    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };
    
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);
    
    if (!user) {
        return <AuthPage onLogin={handleLogin} onSignup={handleSignup} />;
    }
    
    if (user.role === 'admin') {
        return (
            <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
                <AdminSidebar activeView={activeView} setActiveView={setActiveView} onLogout={handleLogout} />
                <div className="flex-1 overflow-auto">
                    {activeView === 'Overview' && <EnhancedAdminOverview liveAdminData={liveAdminData} incidents={incidents} />}
                    {activeView === 'Analytics' && <AdminAnalytics />}
                    {activeView === 'Incidents' && <AdminIncidents incidents={incidents} setIncidents={setIncidents} />}
                    {activeView === 'Vehicles' && <AdminVehicles />}
                    {activeView === 'Revenue' && <AdminRevenue />}
                    {activeView === 'Users' && <AdminUsers />}
                    {activeView === 'Settings' && <AdminSettings />}
                </div>
            </div>
        );
    }
    
    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
            <UserSidebar activePage={activePage} setActivePage={setActivePage} onToggleTheme={toggleTheme} isDarkMode={isDarkMode} onLogout={handleLogout} />
            <div className="flex-1 overflow-auto p-6">
                {activePage === 'Dashboard' && <EnhancedDashboard liveData={liveData} selectedVehicle={selectedVehicle} user={user} />}
                {activePage === 'Map' && <MapPage selectedVehicle={selectedVehicle} />}
                {activePage === 'Wallet' && <WalletPage selectedVehicle={selectedVehicle} />}
                {activePage === 'Safety' && <SafetyPage selectedVehicle={selectedVehicle} />}
                {activePage === 'Profile' && <ProfilePage user={user} selectedVehicle={selectedVehicle} />}
            </div>
        </div>
    );
};

export default App;
                                <div>
                                    <p className="font-semibold text-sm">{forecast.day}</p>
                                    <div className="flex space-x-2 text-xs text-gray-500">
                                        <span>Tolls: ₹{(forecast.breakdown.tolls/1000000).toFixed(1)}M</span>
                                        <span>Fines: ₹{(forecast.breakdown.fines/1000000).toFixed(1)}M</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-green-600">₹{(forecast.predicted/1000000).toFixed(1)}M</p>
                                    <p className="text-xs text-gray-500">{forecast.confidence.toFixed(0)}% confidence</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
            
            {/* Enhanced Regional Performance */}
            <Card>
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Globe className="mr-2 text-blue-500" size={20}/>
                    Regional Performance Dashboard
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="text-left p-3 font-semibold">Region</th>
                                <th className="text-left p-3 font-semibold">Active Users</th>
                                <th className="text-left p-3 font-semibold">Revenue (₹Cr)</th>
                                <th className="text-left p-3 font-semibold">Growth</th>
                                <th className="text-left p-3 font-semibold">Incidents</th>
                                <th className="text-left p-3 font-semibold">Efficiency</th>
                                <th className="text-left p-3 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {regionalStats.map((region, i) => (
                                <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="p-3 font-medium">{region.region}</td>
                                    <td className="p-3">{region.users.toLocaleString()}</td>
                                    <td className="p-3 font-semibold text-green-600">₹{region.revenue}</td>
                                    <td className="p-3">
                                        <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs font-medium">
                                            {region.growth}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            region.incidents < 25 ? 'bg-green-100 text-green-800' :
                                            region.incidents < 40 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                        }`}>{region.incidents}</span>
                                    </td>
                                    <td className="p-3">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-12 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                                                <div className="h-2 bg-blue-500 rounded-full" style={{width: `${region.efficiency}%`}}></div>
                                            </div>
                                            <span className="text-xs font-medium">{region.efficiency}%</span>
                                        </div>
                                    </td>
                                    <td className="p-3">
                                        <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View Details</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            
            {/* City Performance Chart */}
            <Card>
                <h3 className="text-lg font-semibold mb-4">Top Performing Cities - Live Metrics</h3>
                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={mockCityStats}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                        <XAxis dataKey="city" />
                        <YAxis yAxisId="vehicles" orientation="left" label={{ value: 'Vehicles', angle: -90, position: 'insideLeft' }} />
                        <YAxis yAxisId="revenue" orientation="right" label={{ value: 'Revenue (₹Cr)', angle: 90, position: 'insideRight' }} />
                        <Tooltip formatter={(value, name) => [
                            name === 'revenue' ? `₹${(value/10000000).toFixed(1)}Cr` : value.toLocaleString(),
                            name === 'revenue' ? 'Revenue' : name === 'vehicles' ? 'Active Vehicles' : 'Avg Speed'
                        ]} />
                        <Legend />
                        <Bar yAxisId="vehicles" dataKey="vehicles" fill="#3b82f6" name="vehicles" />
                        <Bar yAxisId="revenue" dataKey="revenue" fill="#10b981" name="revenue" />
                        <Line yAxisId="vehicles" type="monotone" dataKey="avgSpeed" stroke="#f59e0b" strokeWidth={2} name="avgSpeed" />
                    </BarChart>
                </ResponsiveContainer>
            </Card>
        </div>
    );
};

const AdminIncidents = () => {
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterSeverity, setFilterSeverity] = useState('all');
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [showIncidentModal, setShowIncidentModal] = useState(false);
    
    const filteredIncidents = mockIncidents.filter(incident => {
        const statusMatch = filterStatus === 'all' || incident.status.toLowerCase() === filterStatus;
        const severityMatch = filterSeverity === 'all' || incident.severity.toLowerCase() === filterSeverity;
        return statusMatch && severityMatch;
    });
    
    const incidentStats = {
        total: mockIncidents.length,
        active: mockIncidents.filter(i => i.status === 'Active').length,
        resolved: mockIncidents.filter(i => i.status === 'Resolved').length,
        critical: mockIncidents.filter(i => i.severity === 'High').length
    };
    
    const handleIncidentAction = (incident, action) => {
        console.log(`${action} incident:`, incident.id);
        // Update incident status logic here
    };
    
    return (
        <div className="p-6 space-y-6">
            {/* Incident Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard icon={AlertTriangle} title="Total Incidents" value={incidentStats.total} unit="" color="bg-blue-500" />
                <StatCard icon={Siren} title="Active" value={incidentStats.active} unit="" color="bg-red-500" />
                <StatCard icon={CheckCircle} title="Resolved" value={incidentStats.resolved} unit="" color="bg-green-500" />
                <StatCard icon={AlertTriangle} title="Critical" value={incidentStats.critical} unit="" color="bg-orange-500" />
            </div>
            
            <Card>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 space-y-4 md:space-y-0">
                    <h3 className="text-lg font-semibold">Incident Management</h3>
                    <div className="flex flex-wrap gap-3">
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="resolved">Resolved</option>
                            <option value="in progress">In Progress</option>
                        </select>
                        <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="all">All Severity</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                            Create Incident
                        </button>
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="text-left p-3 font-semibold">ID</th>
                                <th className="text-left p-3 font-semibold">Type</th>
                                <th className="text-left p-3 font-semibold">Location</th>
                                <th className="text-left p-3 font-semibold">Severity</th>
                                <th className="text-left p-3 font-semibold">Status</th>
                                <th className="text-left p-3 font-semibold">Affected</th>
                                <th className="text-left p-3 font-semibold">Time</th>
                                <th className="text-left p-3 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredIncidents.slice(0, 15).map(incident => (
                                <tr key={incident.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <td className="p-3 font-mono text-xs">{incident.id}</td>
                                    <td className="p-3 font-medium">{incident.type}</td>
                                    <td className="p-3">{incident.location}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            incident.severity === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                                            incident.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                                            'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                        }`}>{incident.severity}</span>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            incident.status === 'Active' ? 'bg-red-100 text-red-800' :
                                            incident.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                        }`}>{incident.status}</span>
                                    </td>
                                    <td className="p-3 font-semibold">{incident.affectedVehicles}</td>
                                    <td className="p-3 text-gray-500">{incident.reported}</td>
                                    <td className="p-3">
                                        <div className="flex space-x-2">
                                            <button onClick={() => { setSelectedIncident(incident); setShowIncidentModal(true); }} className="text-indigo-600 hover:text-indigo-700 font-medium text-xs">
                                                View
                                            </button>
                                            {incident.status === 'Active' && (
                                                <button onClick={() => handleIncidentAction(incident, 'resolve')} className="text-green-600 hover:text-green-700 font-medium text-xs">
                                                    Resolve
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            
            {/* Incident Details Modal */}
            {showIncidentModal && selectedIncident && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Incident Details - {selectedIncident.id}</h3>
                            <button onClick={() => setShowIncidentModal(false)} className="text-gray-500 hover:text-gray-700">
                                ✕
                            </button>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <p className="text-lg font-semibold">{selectedIncident.type}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Severity</label>
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                        selectedIncident.severity === 'High' ? 'bg-red-100 text-red-800' :
                                        selectedIncident.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                                    }`}>{selectedIncident.severity}</span>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium mb-1">Location</label>
                                <p className="text-lg">{selectedIncident.location}</p>
                            </div>
                            
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <p className="font-semibold">{selectedIncident.status}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Affected Vehicles</label>
                                    <p className="font-semibold">{selectedIncident.affectedVehicles}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">ETA Clearance</label>
                                    <p className="font-semibold">{selectedIncident.estimatedClearance}</p>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium mb-1">Timeline</label>
                                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Reported:</span>
                                            <span className="font-medium">{selectedIncident.reported}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span>Priority:</span>
                                            <span className="font-medium">{selectedIncident.priority}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex space-x-3">
                                <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
                                    Update Status
                                </button>
                                <button className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium">
                                    Mark Resolved
                                </button>
                                <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium">
                                    Assign Team
                                </button>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

const AdminVehicles = () => {
    const [filterType, setFilterType] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [showVehicleModal, setShowVehicleModal] = useState(false);
    
    const mockVehicleData = [
        { id: 'V001', plate: 'OD 02 AB 1234', type: 'EV', model: 'Tata Nexon EV', owner: 'Anjali Sharma', status: 'Online', location: 'Bhubaneswar', battery: 85, lastSeen: '2 min ago', trips: 1247, revenue: 45600 },
        { id: 'V002', plate: 'OD 01 C 5678', type: 'ICE', model: 'Hyundai Creta', owner: 'Rajesh Kumar', status: 'Offline', location: 'Cuttack', fuel: 60, lastSeen: '1 hour ago', trips: 892, revenue: 32400 },
        { id: 'V003', plate: 'OD 05 D 9012', type: 'EV', model: 'MG ZS EV', owner: 'Priya Singh', status: 'Online', location: 'Puri', battery: 92, lastSeen: 'Just now', trips: 654, revenue: 28900 },
        { id: 'V004', plate: 'OD 03 E 3456', type: 'ICE', model: 'Maruti Swift', owner: 'Amit Patel', status: 'Maintenance', location: 'Service Center', fuel: 45, lastSeen: '3 days ago', trips: 1156, revenue: 38700 },
        { id: 'V005', plate: 'OD 07 F 7890', type: 'EV', model: 'Mahindra eXUV300', owner: 'Sneha Reddy', status: 'Online', location: 'Berhampur', battery: 78, lastSeen: '5 min ago', trips: 743, revenue: 31200 }
    ];
    
    const vehicleStats = {
        total: mockVehicleData.length,
        online: mockVehicleData.filter(v => v.status === 'Online').length,
        offline: mockVehicleData.filter(v => v.status === 'Offline').length,
        maintenance: mockVehicleData.filter(v => v.status === 'Maintenance').length,
        ev: mockVehicleData.filter(v => v.type === 'EV').length,
        ice: mockVehicleData.filter(v => v.type === 'ICE').length
    };
    
    const filteredVehicles = mockVehicleData.filter(vehicle => {
        const typeMatch = filterType === 'all' || vehicle.type.toLowerCase() === filterType;
        const statusMatch = filterStatus === 'all' || vehicle.status.toLowerCase() === filterStatus;
        const searchMatch = searchTerm === '' || 
            vehicle.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vehicle.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vehicle.model.toLowerCase().includes(searchTerm.toLowerCase());
        return typeMatch && statusMatch && searchMatch;
    });
    
    return (
        <div className="p-6 space-y-6">
            {/* Vehicle Stats */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <StatCard icon={Car} title="Total Vehicles" value={vehicleStats.total} unit="" color="bg-blue-500" />
                <StatCard icon={Wifi} title="Online" value={vehicleStats.online} unit="" color="bg-green-500" />
                <StatCard icon={AlertTriangle} title="Offline" value={vehicleStats.offline} unit="" color="bg-red-500" />
                <StatCard icon={Settings} title="Maintenance" value={vehicleStats.maintenance} unit="" color="bg-orange-500" />
                <StatCard icon={Zap} title="Electric" value={vehicleStats.ev} unit="" color="bg-teal-500" />
                <StatCard icon={Car} title="Petrol" value={vehicleStats.ice} unit="" color="bg-purple-500" />
            </div>
            
            <Card>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 space-y-4 md:space-y-0">
                    <h3 className="text-lg font-semibold">Vehicle Management</h3>
                    <div className="flex flex-wrap gap-3">
                        <input type="text" placeholder="Search vehicles..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800" />
                        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="all">All Types</option>
                            <option value="ev">Electric</option>
                            <option value="ice">Petrol</option>
                        </select>
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="all">All Status</option>
                            <option value="online">Online</option>
                            <option value="offline">Offline</option>
                            <option value="maintenance">Maintenance</option>
                        </select>
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                            Add Vehicle
                        </button>
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="text-left p-3 font-semibold">Vehicle ID</th>
                                <th className="text-left p-3 font-semibold">License Plate</th>
                                <th className="text-left p-3 font-semibold">Model</th>
                                <th className="text-left p-3 font-semibold">Owner</th>
                                <th className="text-left p-3 font-semibold">Type</th>
                                <th className="text-left p-3 font-semibold">Status</th>
                                <th className="text-left p-3 font-semibold">Location</th>
                                <th className="text-left p-3 font-semibold">Battery/Fuel</th>
                                <th className="text-left p-3 font-semibold">Revenue</th>
                                <th className="text-left p-3 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredVehicles.map(vehicle => (
                                <tr key={vehicle.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <td className="p-3 font-mono text-xs">{vehicle.id}</td>
                                    <td className="p-3 font-semibold">{vehicle.plate}</td>
                                    <td className="p-3">{vehicle.model}</td>
                                    <td className="p-3">{vehicle.owner}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            vehicle.type === 'EV' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                                        }`}>{vehicle.type}</span>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            vehicle.status === 'Online' ? 'bg-green-100 text-green-800' :
                                            vehicle.status === 'Offline' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>{vehicle.status}</span>
                                    </td>
                                    <td className="p-3">{vehicle.location}</td>
                                    <td className="p-3">
                                        <div className="flex items-center space-x-2">
                                            <div className={`w-12 h-2 rounded-full ${
                                                vehicle.type === 'EV' ? 'bg-green-200' : 'bg-orange-200'
                                            }`}>
                                                <div className={`h-2 rounded-full ${
                                                    vehicle.type === 'EV' ? 'bg-green-500' : 'bg-orange-500'
                                                }`} style={{width: `${vehicle.type === 'EV' ? vehicle.battery : vehicle.fuel}%`}}></div>
                                            </div>
                                            <span className="text-xs font-medium">{vehicle.type === 'EV' ? vehicle.battery : vehicle.fuel}%</span>
                                        </div>
                                    </td>
                                    <td className="p-3 font-semibold text-green-600">₹{vehicle.revenue.toLocaleString()}</td>
                                    <td className="p-3">
                                        <div className="flex space-x-2">
                                            <button onClick={() => { setSelectedVehicle(vehicle); setShowVehicleModal(true); }} className="text-indigo-600 hover:text-indigo-700 font-medium text-xs">
                                                View
                                            </button>
                                            <button className="text-green-600 hover:text-green-700 font-medium text-xs">
                                                Track
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            
            {/* Vehicle Details Modal */}
            {showVehicleModal && selectedVehicle && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Vehicle Details - {selectedVehicle.plate}</h3>
                            <button onClick={() => setShowVehicleModal(false)} className="text-gray-500 hover:text-gray-700">
                                ✕
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Vehicle ID</label>
                                        <p className="font-mono text-lg">{selectedVehicle.id}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">License Plate</label>
                                        <p className="text-lg font-semibold">{selectedVehicle.plate}</p>
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium mb-1">Model</label>
                                    <p className="text-lg">{selectedVehicle.model}</p>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium mb-1">Owner</label>
                                    <p className="text-lg">{selectedVehicle.owner}</p>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Type</label>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            selectedVehicle.type === 'EV' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                                        }`}>{selectedVehicle.type}</span>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Status</label>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            selectedVehicle.status === 'Online' ? 'bg-green-100 text-green-800' :
                                            selectedVehicle.status === 'Offline' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>{selectedVehicle.status}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <h4 className="font-semibold mb-3">Performance Metrics</h4>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-gray-600 dark:text-gray-400">Total Trips:</span>
                                            <p className="font-bold text-lg">{selectedVehicle.trips}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600 dark:text-gray-400">Revenue:</span>
                                            <p className="font-bold text-lg text-green-600">₹{selectedVehicle.revenue.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600 dark:text-gray-400">Current Location:</span>
                                            <p className="font-semibold">{selectedVehicle.location}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600 dark:text-gray-400">Last Seen:</span>
                                            <p className="font-semibold">{selectedVehicle.lastSeen}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <h4 className="font-semibold mb-3">{selectedVehicle.type === 'EV' ? 'Battery Status' : 'Fuel Status'}</h4>
                                    <div className="flex items-center space-x-3 mb-2">
                                        <div className={`flex-1 h-4 rounded-full ${
                                            selectedVehicle.type === 'EV' ? 'bg-green-200' : 'bg-orange-200'
                                        }`}>
                                            <div className={`h-4 rounded-full transition-all duration-500 ${
                                                selectedVehicle.type === 'EV' ? 'bg-green-500' : 'bg-orange-500'
                                            }`} style={{width: `${selectedVehicle.type === 'EV' ? selectedVehicle.battery : selectedVehicle.fuel}%`}}></div>
                                        </div>
                                        <span className="font-bold text-lg">{selectedVehicle.type === 'EV' ? selectedVehicle.battery : selectedVehicle.fuel}%</span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {selectedVehicle.type === 'EV' ? 'Estimated range: 280 km' : 'Estimated range: 450 km'}
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex space-x-3 mt-6">
                            <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
                                Track Live
                            </button>
                            <button className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium">
                                Send Alert
                            </button>
                            <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium">
                                Maintenance
                            </button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

const AdminRevenue = () => {
    const [timeRange, setTimeRange] = useState('today');
    const [revenueType, setRevenueType] = useState('all');
    const [selectedCity, setSelectedCity] = useState('all');
    
    const revenueStats = {
        today: {
            total: 54321000,
            toll: 45678000,
            fine: 8643000,
            growth: '+12.5%'
        },
        thisMonth: {
            total: 1234567000,
            toll: 987654000,
            fine: 246913000,
            growth: '+8.3%'
        },
        thisYear: {
            total: 12345678000,
            toll: 9876543000,
            fine: 2469135000,
            growth: '+15.7%'
        }
    };
    
    const currentStats = revenueStats[timeRange] || revenueStats.today;
    
    const revenueBreakdown = [
        { category: 'Highway Tolls', amount: 28500000, percentage: 52.4, color: '#8884d8', transactions: 45670 },
        { category: 'City Tolls', amount: 17178000, percentage: 31.6, color: '#82ca9d', transactions: 28940 },
        { category: 'Traffic Fines', amount: 6480000, percentage: 11.9, color: '#ffc658', transactions: 3240 },
        { category: 'Parking Fees', amount: 1620000, percentage: 3.0, color: '#ff7300', transactions: 8100 },
        { category: 'Other', amount: 543000, percentage: 1.0, color: '#00ff88', transactions: 1250 }
    ];
    
    const topPerformingRoutes = [
        { route: 'NH-16 (Mumbai-Chennai)', revenue: 8500000, vehicles: 12450, avgToll: 85 },
        { route: 'NH-44 (Delhi-Chennai)', revenue: 7200000, vehicles: 10800, avgToll: 92 },
        { route: 'NH-48 (Delhi-Mumbai)', revenue: 6800000, vehicles: 9600, avgToll: 78 },
        { route: 'NH-19 (Agra-Kolkata)', revenue: 5400000, vehicles: 8100, avgToll: 67 },
        { route: 'NH-27 (Porbandar-Silchar)', revenue: 4900000, vehicles: 7350, avgToll: 73 }
    ];
    
    const monthlyTrends = [
        { month: 'Jan', toll: 890, fine: 120, total: 1010 },
        { month: 'Feb', toll: 920, fine: 135, total: 1055 },
        { month: 'Mar', toll: 1050, fine: 145, total: 1195 },
        { month: 'Apr', toll: 980, fine: 128, total: 1108 },
        { month: 'May', toll: 1120, fine: 156, total: 1276 },
        { month: 'Jun', toll: 1080, fine: 142, total: 1222 },
        { month: 'Jul', toll: 1200, fine: 168, total: 1368 },
        { month: 'Aug', toll: 1150, fine: 159, total: 1309 },
        { month: 'Sep', toll: 1280, fine: 175, total: 1455 },
        { month: 'Oct', toll: 1320, fine: 182, total: 1502 },
        { month: 'Nov', toll: 1250, fine: 171, total: 1421 },
        { month: 'Dec', toll: 1380, fine: 189, total: 1569 }
    ];
    
    const paymentMethods = [
        { method: 'Digital Wallet', amount: 32592600, percentage: 60.0, transactions: 67890 },
        { method: 'UPI', amount: 14896230, percentage: 27.4, transactions: 45670 },
        { method: 'Credit/Debit Card', amount: 4332100, percentage: 8.0, transactions: 12340 },
        { method: 'Cash', amount: 2500070, percentage: 4.6, transactions: 8900 }
    ];
    
    return (
        <div className="p-6 space-y-6">
            {/* Revenue Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard icon={DollarSign} title="Total Revenue" value={`₹${(currentStats.total/10000000).toFixed(1)}`} unit="Cr" color="bg-green-500" trend="up" />
                <StatCard icon={Car} title="Toll Revenue" value={`₹${(currentStats.toll/10000000).toFixed(1)}`} unit="Cr" color="bg-blue-500" trend="up" />
                <StatCard icon={AlertTriangle} title="Fine Revenue" value={`₹${(currentStats.fine/1000000).toFixed(1)}`} unit="M" color="bg-red-500" trend="up" />
                <StatCard icon={TrendingUp} title="Growth" value={currentStats.growth} unit="" color="bg-purple-500" trend="up" />
            </div>
            
            {/* Controls */}
            <Card>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 space-y-4 md:space-y-0">
                    <h3 className="text-lg font-semibold">Revenue Analytics</h3>
                    <div className="flex flex-wrap gap-3">
                        <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="today">Today</option>
                            <option value="thisMonth">This Month</option>
                            <option value="thisYear">This Year</option>
                        </select>
                        <select value={revenueType} onChange={(e) => setRevenueType(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="all">All Revenue</option>
                            <option value="toll">Toll Only</option>
                            <option value="fine">Fines Only</option>
                        </select>
                        <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="all">All Cities</option>
                            <option value="mumbai">Mumbai</option>
                            <option value="delhi">Delhi</option>
                            <option value="bangalore">Bangalore</option>
                        </select>
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                            Export Report
                        </button>
                    </div>
                </div>
            </Card>
            
            {/* Revenue Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-lg font-semibold mb-4">Revenue Breakdown</h3>
                    <div className="flex flex-col lg:flex-row items-center">
                        <div className="w-full lg:w-1/2">
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie data={revenueBreakdown} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="amount" label={({percentage}) => `${percentage.toFixed(1)}%`}>
                                        {revenueBreakdown.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                                    </Pie>
                                    <Tooltip formatter={(value) => `₹${(value/1000000).toFixed(1)}M`} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="w-full lg:w-1/2 space-y-3">
                            {revenueBreakdown.map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-4 h-4 rounded-full" style={{backgroundColor: item.color}}></div>
                                        <div>
                                            <p className="font-semibold text-sm">{item.category}</p>
                                            <p className="text-xs text-gray-500">{item.transactions.toLocaleString()} transactions</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-green-600">₹{(item.amount/1000000).toFixed(1)}M</p>
                                        <p className="text-xs text-gray-500">{item.percentage}%</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
                
                <Card>
                    <h3 className="text-lg font-semibold mb-4">Monthly Revenue Trends</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={monthlyTrends}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip formatter={(value) => [`₹${value}Cr`, value > 200 ? 'Toll Revenue' : 'Fine Revenue']} />
                            <Area type="monotone" dataKey="toll" stackId="1" stroke="#8884d8" fill="#8884d8" name="Toll Revenue" />
                            <Area type="monotone" dataKey="fine" stackId="1" stroke="#82ca9d" fill="#82ca9d" name="Fine Revenue" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            
            {/* Top Performing Routes */}
            <Card>
                <h3 className="text-lg font-semibold mb-4">Top Performing Routes</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="text-left p-3 font-semibold">Route</th>
                                <th className="text-left p-3 font-semibold">Revenue</th>
                                <th className="text-left p-3 font-semibold">Vehicles</th>
                                <th className="text-left p-3 font-semibold">Avg Toll</th>
                                <th className="text-left p-3 font-semibold">Performance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topPerformingRoutes.map((route, i) => (
                                <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <td className="p-3 font-medium">{route.route}</td>
                                    <td className="p-3 font-bold text-green-600">₹{(route.revenue/1000000).toFixed(1)}M</td>
                                    <td className="p-3">{route.vehicles.toLocaleString()}</td>
                                    <td className="p-3">₹{route.avgToll}</td>
                                    <td className="p-3">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                                                <div className="h-2 bg-green-500 rounded-full" style={{width: `${Math.min((route.revenue/8500000) * 100, 100)}%`}}></div>
                                            </div>
                                            <span className="text-xs font-medium">{Math.min(Math.round((route.revenue/8500000) * 100), 100)}%</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            
            {/* Payment Methods */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-lg font-semibold mb-4">Payment Methods Distribution</h3>
                    <div className="space-y-4">
                        {paymentMethods.map((method, i) => (
                            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-semibold">{method.method}</span>
                                    <span className="font-bold text-green-600">₹{(method.amount/1000000).toFixed(1)}M</span>
                                </div>
                                <div className="flex items-center space-x-3 mb-2">
                                    <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full">
                                        <div className="h-3 bg-indigo-500 rounded-full transition-all duration-500" style={{width: `${method.percentage}%`}}></div>
                                    </div>
                                    <span className="text-sm font-medium">{method.percentage}%</span>
                                </div>
                                <p className="text-xs text-gray-500">{method.transactions.toLocaleString()} transactions</p>
                            </div>
                        ))}
                    </div>
                </Card>
                
                <Card>
                    <h3 className="text-lg font-semibold mb-4">Revenue Insights</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                                <TrendingUp className="text-green-600" size={20}/>
                                <span className="font-semibold text-green-800 dark:text-green-300">Peak Performance</span>
                            </div>
                            <p className="text-sm text-green-700 dark:text-green-400">Revenue is 15.7% higher than last year, with digital payments leading growth.</p>
                        </div>
                        
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                                <Target className="text-blue-600" size={20}/>
                                <span className="font-semibold text-blue-800 dark:text-blue-300">Target Achievement</span>
                            </div>
                            <p className="text-sm text-blue-700 dark:text-blue-400">Monthly target achieved 108.6% with ₹12.3Cr above projection.</p>
                        </div>
                        
                        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                                <Activity className="text-purple-600" size={20}/>
                                <span className="font-semibold text-purple-800 dark:text-purple-300">Growth Forecast</span>
                            </div>
                            <p className="text-sm text-purple-700 dark:text-purple-400">Projected 18% growth next quarter based on current trends and expansion plans.</p>
                        </div>
                        
                        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                                <AlertTriangle className="text-orange-600" size={20}/>
                                <span className="font-semibold text-orange-800 dark:text-orange-300">Optimization Opportunity</span>
                            </div>
                            <p className="text-sm text-orange-700 dark:text-orange-400">Fine collection efficiency can be improved by 12% with better violation detection.</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

const AdminUsers = () => {
    const [filterRole, setFilterRole] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [showUserModal, setShowUserModal] = useState(false);
    const [sortBy, setSortBy] = useState('joinDate');
    
    const mockUserData = [
        { id: 'U001', name: 'Anjali Sharma', email: 'anjali@example.com', role: 'Premium', status: 'Active', joinDate: '2023-03-15', vehicles: 2, trips: 1247, revenue: 45600, lastLogin: '2 hours ago', location: 'Bhubaneswar' },
        { id: 'U002', name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'Standard', status: 'Active', joinDate: '2023-06-20', vehicles: 1, trips: 892, revenue: 32400, lastLogin: '1 day ago', location: 'Cuttack' },
        { id: 'U003', name: 'Priya Singh', email: 'priya@example.com', role: 'Premium', status: 'Active', joinDate: '2023-01-10', vehicles: 3, trips: 1654, revenue: 58900, lastLogin: '30 min ago', location: 'Puri' },
        { id: 'U004', name: 'Amit Patel', email: 'amit@example.com', role: 'Standard', status: 'Suspended', joinDate: '2023-08-05', vehicles: 1, trips: 456, revenue: 18700, lastLogin: '1 week ago', location: 'Berhampur' },
        { id: 'U005', name: 'Sneha Reddy', email: 'sneha@example.com', role: 'Premium', status: 'Active', joinDate: '2023-04-12', vehicles: 2, trips: 1043, revenue: 41200, lastLogin: '4 hours ago', location: 'Rourkela' },
        { id: 'U006', name: 'Vikram Singh', email: 'vikram@example.com', role: 'Standard', status: 'Inactive', joinDate: '2023-09-18', vehicles: 1, trips: 234, revenue: 12300, lastLogin: '2 weeks ago', location: 'Sambalpur' },
        { id: 'U007', name: 'Kavya Nair', email: 'kavya@example.com', role: 'Premium', status: 'Active', joinDate: '2023-02-28', vehicles: 4, trips: 1876, revenue: 67800, lastLogin: '1 hour ago', location: 'Bhubaneswar' },
        { id: 'U008', name: 'Arjun Mehta', email: 'arjun@example.com', role: 'Standard', status: 'Active', joinDate: '2023-07-14', vehicles: 1, trips: 678, revenue: 25600, lastLogin: '6 hours ago', location: 'Cuttack' }
    ];
    
    const userStats = {
        total: mockUserData.length,
        active: mockUserData.filter(u => u.status === 'Active').length,
        premium: mockUserData.filter(u => u.role === 'Premium').length,
        suspended: mockUserData.filter(u => u.status === 'Suspended').length,
        newThisMonth: 3,
        totalRevenue: mockUserData.reduce((sum, user) => sum + user.revenue, 0)
    };
    
    const filteredUsers = mockUserData.filter(user => {
        const roleMatch = filterRole === 'all' || user.role.toLowerCase() === filterRole;
        const statusMatch = filterStatus === 'all' || user.status.toLowerCase() === filterStatus;
        const searchMatch = searchTerm === '' || 
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.location.toLowerCase().includes(searchTerm.toLowerCase());
        return roleMatch && statusMatch && searchMatch;
    });
    
    const sortedUsers = [...filteredUsers].sort((a, b) => {
        switch(sortBy) {
            case 'name': return a.name.localeCompare(b.name);
            case 'joinDate': return new Date(b.joinDate) - new Date(a.joinDate);
            case 'revenue': return b.revenue - a.revenue;
            case 'trips': return b.trips - a.trips;
            default: return 0;
        }
    });
    
    const userGrowthData = [
        { month: 'Jan', users: 1250, premium: 340 },
        { month: 'Feb', users: 1420, premium: 385 },
        { month: 'Mar', users: 1680, premium: 456 },
        { month: 'Apr', users: 1890, premium: 512 },
        { month: 'May', users: 2150, premium: 589 },
        { month: 'Jun', users: 2380, premium: 645 },
        { month: 'Jul', users: 2650, premium: 723 },
        { month: 'Aug', users: 2890, premium: 798 },
        { month: 'Sep', users: 3120, premium: 867 },
        { month: 'Oct', users: 3450, premium: 945 },
        { month: 'Nov', users: 3680, premium: 1012 },
        { month: 'Dec', users: 3950, premium: 1089 }
    ];
    
    const userEngagement = {
        dailyActive: 2847,
        weeklyActive: 8934,
        monthlyActive: 15678,
        avgSessionTime: '24 min',
        topFeatures: [
            { feature: 'Live Tracking', usage: 89 },
            { feature: 'Wallet Management', usage: 76 },
            { feature: 'Route Planning', usage: 68 },
            { feature: 'Safety Monitoring', usage: 54 },
            { feature: 'Analytics Dashboard', usage: 43 }
        ]
    };
    
    return (
        <div className="p-6 space-y-6">
            {/* User Stats */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <StatCard icon={Users} title="Total Users" value={userStats.total.toLocaleString()} unit="" color="bg-blue-500" />
                <StatCard icon={CheckCircle} title="Active" value={userStats.active} unit="" color="bg-green-500" />
                <StatCard icon={Star} title="Premium" value={userStats.premium} unit="" color="bg-purple-500" />
                <StatCard icon={AlertTriangle} title="Suspended" value={userStats.suspended} unit="" color="bg-red-500" />
                <StatCard icon={UserPlus} title="New (Month)" value={userStats.newThisMonth} unit="" color="bg-teal-500" />
                <StatCard icon={DollarSign} title="Total Revenue" value={`₹${(userStats.totalRevenue/100000).toFixed(0)}`} unit="L" color="bg-orange-500" />
            </div>
            
            {/* User Management */}
            <Card>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 space-y-4 md:space-y-0">
                    <h3 className="text-lg font-semibold">User Management</h3>
                    <div className="flex flex-wrap gap-3">
                        <input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800" />
                        <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="all">All Roles</option>
                            <option value="premium">Premium</option>
                            <option value="standard">Standard</option>
                        </select>
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="suspended">Suspended</option>
                        </select>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                            <option value="joinDate">Sort by Join Date</option>
                            <option value="name">Sort by Name</option>
                            <option value="revenue">Sort by Revenue</option>
                            <option value="trips">Sort by Trips</option>
                        </select>
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                            Export Users
                        </button>
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="text-left p-3 font-semibold">User</th>
                                <th className="text-left p-3 font-semibold">Role</th>
                                <th className="text-left p-3 font-semibold">Status</th>
                                <th className="text-left p-3 font-semibold">Vehicles</th>
                                <th className="text-left p-3 font-semibold">Trips</th>
                                <th className="text-left p-3 font-semibold">Revenue</th>
                                <th className="text-left p-3 font-semibold">Location</th>
                                <th className="text-left p-3 font-semibold">Last Login</th>
                                <th className="text-left p-3 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedUsers.map(user => (
                                <tr key={user.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <td className="p-3">
                                        <div className="flex items-center space-x-3">
                                            <img src={`https://i.pravatar.cc/40?u=${user.email}`} alt={user.name} className="w-8 h-8 rounded-full" />
                                            <div>
                                                <p className="font-semibold">{user.name}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            user.role === 'Premium' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                        }`}>{user.role}</span>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            user.status === 'Active' ? 'bg-green-100 text-green-800' :
                                            user.status === 'Suspended' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                                        }`}>{user.status}</span>
                                    </td>
                                    <td className="p-3 font-semibold">{user.vehicles}</td>
                                    <td className="p-3 font-semibold">{user.trips.toLocaleString()}</td>
                                    <td className="p-3 font-semibold text-green-600">₹{user.revenue.toLocaleString()}</td>
                                    <td className="p-3">{user.location}</td>
                                    <td className="p-3 text-gray-500">{user.lastLogin}</td>
                                    <td className="p-3">
                                        <div className="flex space-x-2">
                                            <button onClick={() => { setSelectedUser(user); setShowUserModal(true); }} className="text-indigo-600 hover:text-indigo-700 font-medium text-xs">
                                                View
                                            </button>
                                            <button className="text-green-600 hover:text-green-700 font-medium text-xs">
                                                Edit
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            
            {/* User Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-lg font-semibold mb-4">User Growth Trends</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={userGrowthData}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="users" stroke="#8884d8" strokeWidth={2} name="Total Users" />
                            <Line type="monotone" dataKey="premium" stroke="#82ca9d" strokeWidth={2} name="Premium Users" />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                
                <Card>
                    <h3 className="text-lg font-semibold mb-4">User Engagement</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                                <p className="text-2xl font-bold text-blue-600">{userEngagement.dailyActive.toLocaleString()}</p>
                                <p className="text-sm text-blue-700 dark:text-blue-400">Daily Active</p>
                            </div>
                            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                                <p className="text-2xl font-bold text-green-600">{userEngagement.weeklyActive.toLocaleString()}</p>
                                <p className="text-sm text-green-700 dark:text-green-400">Weekly Active</p>
                            </div>
                        </div>
                        
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
                            <p className="text-2xl font-bold text-purple-600">{userEngagement.avgSessionTime}</p>
                            <p className="text-sm text-purple-700 dark:text-purple-400">Average Session Time</p>
                        </div>
                        
                        <div>
                            <h4 className="font-semibold mb-3">Top Features Usage</h4>
                            <div className="space-y-2">
                                {userEngagement.topFeatures.map((feature, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <span className="text-sm">{feature.feature}</span>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                                                <div className="h-2 bg-indigo-500 rounded-full" style={{width: `${feature.usage}%`}}></div>
                                            </div>
                                            <span className="text-xs font-medium">{feature.usage}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
            
            {/* User Details Modal */}
            {showUserModal && selectedUser && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">User Profile - {selectedUser.name}</h3>
                            <button onClick={() => setShowUserModal(false)} className="text-gray-500 hover:text-gray-700">
                                ✕
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    <img src={`https://i.pravatar.cc/80?u=${selectedUser.email}`} alt={selectedUser.name} className="w-16 h-16 rounded-full" />
                                    <div>
                                        <h4 className="text-xl font-bold">{selectedUser.name}</h4>
                                        <p className="text-gray-600 dark:text-gray-400">{selectedUser.email}</p>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            selectedUser.role === 'Premium' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                                        }`}>{selectedUser.role} User</span>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">User ID</label>
                                        <p className="font-mono">{selectedUser.id}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Status</label>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            selectedUser.status === 'Active' ? 'bg-green-100 text-green-800' :
                                            selectedUser.status === 'Suspended' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                                        }`}>{selectedUser.status}</span>
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium mb-1">Location</label>
                                    <p className="text-lg">{selectedUser.location}</p>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Join Date</label>
                                        <p>{new Date(selectedUser.joinDate).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Last Login</label>
                                        <p>{selectedUser.lastLogin}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <h4 className="font-semibold mb-3">Activity Summary</h4>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-gray-600 dark:text-gray-400">Vehicles:</span>
                                            <p className="font-bold text-lg">{selectedUser.vehicles}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600 dark:text-gray-400">Total Trips:</span>
                                            <p className="font-bold text-lg">{selectedUser.trips.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600 dark:text-gray-400">Revenue Generated:</span>
                                            <p className="font-bold text-lg text-green-600">₹{selectedUser.revenue.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600 dark:text-gray-400">Avg per Trip:</span>
                                            <p className="font-bold text-lg">₹{Math.round(selectedUser.revenue / selectedUser.trips)}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <h4 className="font-semibold mb-3">Account Actions</h4>
                                    <div className="space-y-2">
                                        <button className="w-full p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm">
                                            Send Notification
                                        </button>
                                        <button className="w-full p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm">
                                            Upgrade to Premium
                                        </button>
                                        <button className="w-full p-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition text-sm">
                                            Suspend Account
                                        </button>
                                        <button className="w-full p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm">
                                            Delete Account
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

const AdminSettings = () => {
    const [activeTab, setActiveTab] = useState('system');
    const [settings, setSettings] = useState({
        system: {
            maintenanceMode: false,
            autoBackup: true,
            debugMode: false,
            apiRateLimit: 1000,
            sessionTimeout: 30,
            maxFileSize: 10
        },
        notifications: {
            emailAlerts: true,
            smsAlerts: false,
            pushNotifications: true,
            incidentAlerts: true,
            revenueReports: true,
            systemHealth: true
        },
        security: {
            twoFactorAuth: true,
            passwordExpiry: 90,
            loginAttempts: 5,
            ipWhitelist: true,
            encryptionLevel: 'AES-256',
            auditLogging: true
        },
        billing: {
            tollRates: {
                highway: 2.5,
                city: 1.8,
                express: 3.2
            },
            fineRates: {
                speeding: 500,
                parking: 200,
                signal: 1000
            },
            discounts: {
                premium: 10,
                bulk: 15,
                loyalty: 5
            }
        }
    });
    
    const systemHealth = {
        cpu: { usage: 45, status: 'Normal', cores: 8 },
        memory: { usage: 62, status: 'Normal', total: '32GB' },
        disk: { usage: 78, status: 'Warning', total: '2TB' },
        network: { usage: 34, status: 'Normal', bandwidth: '10Gbps' }
    };
    
    const recentActivities = [
        { id: 1, action: 'System backup completed', user: 'System', time: '2 hours ago', type: 'success' },
        { id: 2, action: 'Toll rates updated', user: 'Admin', time: '4 hours ago', type: 'info' },
        { id: 3, action: 'Security scan completed', user: 'System', time: '6 hours ago', type: 'success' },
        { id: 4, action: 'Failed login attempt detected', user: 'Security', time: '8 hours ago', type: 'warning' },
        { id: 5, action: 'Database optimization completed', user: 'System', time: '12 hours ago', type: 'success' }
    ];
    
    const integrations = [
        { name: 'Payment Gateway', status: 'Connected', lastSync: '5 min ago', health: 'Healthy' },
        { name: 'SMS Service', status: 'Connected', lastSync: '2 min ago', health: 'Healthy' },
        { name: 'Email Service', status: 'Connected', lastSync: '1 min ago', health: 'Healthy' },
        { name: 'Maps API', status: 'Connected', lastSync: '30 sec ago', health: 'Healthy' },
        { name: 'Analytics Service', status: 'Disconnected', lastSync: '2 hours ago', health: 'Error' }
    ];
    
    const handleSettingChange = (category, setting, value) => {
        setSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [setting]: value
            }
        }));
    };
    
    const handleNestedSettingChange = (category, subcategory, setting, value) => {
        setSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [subcategory]: {
                    ...prev[category][subcategory],
                    [setting]: value
                }
            }
        }));
    };
    
    return (
        <div className="p-6 space-y-6">
            {/* System Status Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard icon={Server} title="CPU Usage" value={systemHealth.cpu.usage} unit="%" color="bg-blue-500" />
                <StatCard icon={Database} title="Memory" value={systemHealth.memory.usage} unit="%" color="bg-green-500" />
                <StatCard icon={Activity} title="Disk Usage" value={systemHealth.disk.usage} unit="%" color="bg-orange-500" />
                <StatCard icon={Wifi} title="Network" value={systemHealth.network.usage} unit="%" color="bg-purple-500" />
            </div>
            
            {/* Settings Navigation */}
            <Card>
                <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit mb-6">
                    {['system', 'notifications', 'security', 'billing', 'integrations'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-md font-medium capitalize transition ${activeTab === tab ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-600 dark:text-gray-400'}`}>
                            {tab}
                        </button>
                    ))}
                </div>
                
                {/* System Settings */}
                {activeTab === 'system' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold mb-4">System Configuration</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <div>
                                            <p className="font-medium">Maintenance Mode</p>
                                            <p className="text-sm text-gray-500">Enable system maintenance mode</p>
                                        </div>
                                        <button onClick={() => handleSettingChange('system', 'maintenanceMode', !settings.system.maintenanceMode)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${settings.system.maintenanceMode ? 'bg-red-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${settings.system.maintenanceMode ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                    </div>
                                    
                                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <div>
                                            <p className="font-medium">Auto Backup</p>
                                            <p className="text-sm text-gray-500">Automatic daily system backups</p>
                                        </div>
                                        <button onClick={() => handleSettingChange('system', 'autoBackup', !settings.system.autoBackup)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${settings.system.autoBackup ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${settings.system.autoBackup ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                    </div>
                                    
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <label className="block font-medium mb-2">API Rate Limit (requests/min)</label>
                                        <input type="number" value={settings.system.apiRateLimit} onChange={(e) => handleSettingChange('system', 'apiRateLimit', parseInt(e.target.value))} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700" />
                                    </div>
                                    
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <label className="block font-medium mb-2">Session Timeout (minutes)</label>
                                        <input type="number" value={settings.system.sessionTimeout} onChange={(e) => handleSettingChange('system', 'sessionTimeout', parseInt(e.target.value))} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold mb-4">System Health</h3>
                                <div className="space-y-4">
                                    {Object.entries(systemHealth).map(([key, health]) => (
                                        <div key={key} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-medium capitalize">{key}</span>
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                    health.status === 'Normal' ? 'bg-green-100 text-green-800' :
                                                    health.status === 'Warning' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                                }`}>{health.status}</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                                                    <div className={`h-2 rounded-full transition-all duration-500 ${
                                                        health.usage < 50 ? 'bg-green-500' :
                                                        health.usage < 80 ? 'bg-yellow-500' : 'bg-red-500'
                                                    }`} style={{width: `${health.usage}%`}}></div>
                                                </div>
                                                <span className="text-sm font-medium">{health.usage}%</span>
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">{key === 'cpu' ? `${health.cores} cores` : key === 'memory' || key === 'disk' ? health.total : health.bandwidth}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
                                <div className="space-y-2">
                                    {recentActivities.map(activity => (
                                        <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                            <div className={`w-2 h-2 rounded-full ${
                                                activity.type === 'success' ? 'bg-green-500' :
                                                activity.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                                            }`}></div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium">{activity.action}</p>
                                                <p className="text-xs text-gray-500">{activity.user} • {activity.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Notification Settings */}
                {activeTab === 'notifications' && (
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.entries(settings.notifications).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div>
                                        <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                                        <p className="text-sm text-gray-500">Enable {key.replace(/([A-Z])/g, ' $1').toLowerCase()} notifications</p>
                                    </div>
                                    <button onClick={() => handleSettingChange('notifications', key, !value)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${value ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${value ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {/* Security Settings */}
                {activeTab === 'security' && (
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Security Configuration</h3>
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div>
                                        <p className="font-medium">Two-Factor Authentication</p>
                                        <p className="text-sm text-gray-500">Require 2FA for admin access</p>
                                    </div>
                                    <button onClick={() => handleSettingChange('security', 'twoFactorAuth', !settings.security.twoFactorAuth)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${settings.security.twoFactorAuth ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${settings.security.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                                
                                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div>
                                        <p className="font-medium">Audit Logging</p>
                                        <p className="text-sm text-gray-500">Log all admin activities</p>
                                    </div>
                                    <button onClick={() => handleSettingChange('security', 'auditLogging', !settings.security.auditLogging)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${settings.security.auditLogging ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${settings.security.auditLogging ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <label className="block font-medium mb-2">Password Expiry (days)</label>
                                    <input type="number" value={settings.security.passwordExpiry} onChange={(e) => handleSettingChange('security', 'passwordExpiry', parseInt(e.target.value))} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700" />
                                </div>
                                
                                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <label className="block font-medium mb-2">Max Login Attempts</label>
                                    <input type="number" value={settings.security.loginAttempts} onChange={(e) => handleSettingChange('security', 'loginAttempts', parseInt(e.target.value))} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Billing Settings */}
                {activeTab === 'billing' && (
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Billing Configuration</h3>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div>
                                <h4 className="font-semibold mb-3">Toll Rates (₹/km)</h4>
                                <div className="space-y-3">
                                    {Object.entries(settings.billing.tollRates).map(([key, value]) => (
                                        <div key={key} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                            <label className="block font-medium mb-1 capitalize">{key}</label>
                                            <input type="number" step="0.1" value={value} onChange={(e) => handleNestedSettingChange('billing', 'tollRates', key, parseFloat(e.target.value))} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="font-semibold mb-3">Fine Rates (₹)</h4>
                                <div className="space-y-3">
                                    {Object.entries(settings.billing.fineRates).map(([key, value]) => (
                                        <div key={key} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                            <label className="block font-medium mb-1 capitalize">{key}</label>
                                            <input type="number" value={value} onChange={(e) => handleNestedSettingChange('billing', 'fineRates', key, parseInt(e.target.value))} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="font-semibold mb-3">Discounts (%)</h4>
                                <div className="space-y-3">
                                    {Object.entries(settings.billing.discounts).map(([key, value]) => (
                                        <div key={key} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                            <label className="block font-medium mb-1 capitalize">{key}</label>
                                            <input type="number" value={value} onChange={(e) => handleNestedSettingChange('billing', 'discounts', key, parseInt(e.target.value))} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Integrations */}
                {activeTab === 'integrations' && (
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Third-Party Integrations</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {integrations.map((integration, i) => (
                                <div key={i} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="font-semibold">{integration.name}</h4>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            integration.status === 'Connected' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                        }`}>{integration.status}</span>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600 dark:text-gray-400">Health:</span>
                                            <span className={`font-medium ${
                                                integration.health === 'Healthy' ? 'text-green-600' : 'text-red-600'
                                            }`}>{integration.health}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600 dark:text-gray-400">Last Sync:</span>
                                            <span className="font-medium">{integration.lastSync}</span>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2 mt-4">
                                        <button className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm">
                                            Configure
                                        </button>
                                        <button className="flex-1 px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition text-sm">
                                            Test
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <button className="px-6 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium">
                        Reset to Defaults
                    </button>
                    <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                        Save Changes
                    </button>
                </div>
            </Card>
        </div>
    );
};

// Welcome Pages
const UserWelcomePage = ({ user, onContinue }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [timeLeft, setTimeLeft] = useState(5);
    
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    onContinue();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        
        return () => clearInterval(timer);
    }, [onContinue]);
    
    const welcomeSteps = [
        {
            icon: <Shield className="text-indigo-500" size={48}/>,
            title: `Welcome to Smart Transport, ${user.name.split(' ')[0]}!`,
            subtitle: "Your journey to smarter transportation starts here",
            features: ["Real-time vehicle tracking", "Digital wallet management", "Safety score monitoring"]
        },
        {
            icon: <Car className="text-blue-500" size={48}/>,
            title: "Track Your Vehicles",
            subtitle: "Monitor speed, location, and performance in real-time",
            features: ["Live GPS tracking", "Driver behavior analysis", "Maintenance alerts"]
        },
        {
            icon: <Wallet className="text-green-500" size={48}/>,
            title: "Manage Your Wallet",
            subtitle: "Seamless payments for tolls, parking, and more",
            features: ["Instant top-ups", "Transaction history", "Budget tracking"]
        }
    ];
    
    const currentWelcome = welcomeSteps[currentStep];
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl text-center shadow-2xl border-0">
                <div className="p-8">
                    <div className="mb-6">{currentWelcome.icon}</div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">{currentWelcome.title}</h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">{currentWelcome.subtitle}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        {currentWelcome.features.map((feature, i) => (
                            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <CheckCircle className="text-green-500 mx-auto mb-2" size={24}/>
                                <p className="text-sm font-medium">{feature}</p>
                            </div>
                        ))}
                    </div>
                    
                    <div className="flex justify-center space-x-2 mb-6">
                        {welcomeSteps.map((_, i) => (
                            <div key={i} className={`w-3 h-3 rounded-full transition ${i === currentStep ? 'bg-indigo-500' : 'bg-gray-300 dark:bg-gray-600'}`}/>
                        ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <button onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0} className="px-6 py-3 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition">
                            Previous
                        </button>
                        
                        <div className="text-center">
                            <p className="text-sm text-gray-500 mb-2">Auto-continuing in {timeLeft}s</p>
                            <div className="w-16 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 transition-all duration-1000 ease-linear" style={{width: `${((5 - timeLeft) / 5) * 100}%`}}></div>
                            </div>
                        </div>
                        
                        {currentStep < welcomeSteps.length - 1 ? (
                            <button onClick={() => setCurrentStep(currentStep + 1)} className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition font-semibold">
                                Next
                            </button>
                        ) : (
                            <button onClick={onContinue} className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition font-semibold">
                                Get Started
                            </button>
                        )}
                    </div>
                </div>
            </Card>
        </div>
    );
};

const AdminWelcomePage = ({ admin, onContinue }) => {
    const [currentMetric, setCurrentMetric] = useState(0);
    const [timeLeft, setTimeLeft] = useState(5);
    
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    onContinue();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        
        return () => clearInterval(timer);
    }, [onContinue]);
    
    const metrics = [
        { icon: <Users className="text-blue-500" size={32}/>, value: "245K+", label: "Active Users", trend: "+12%" },
        { icon: <Car className="text-green-500" size={32}/>, value: "187K+", label: "Vehicles Online", trend: "+8%" },
        { icon: <DollarSign className="text-purple-500" size={32}/>, value: "₹54Cr", label: "Daily Revenue", trend: "+15%" },
        { icon: <Shield className="text-orange-500" size={32}/>, value: "99.7%", label: "System Uptime", trend: "Stable" }
    ];
    
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentMetric((prev) => (prev + 1) % metrics.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-indigo-900 flex items-center justify-center p-4">
            <Card className="w-full max-w-4xl bg-gray-800 border-gray-700 shadow-2xl">
                <div className="p-8">
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Shield size={40} className="text-white"/>
                        </div>
                        <h1 className="text-4xl font-bold text-white mb-2">Welcome Back, Admin</h1>
                        <p className="text-gray-400 text-lg">Smart Transport System Control Center</p>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                        {metrics.map((metric, i) => (
                            <div key={i} className={`p-6 rounded-xl transition-all duration-500 ${i === currentMetric ? 'bg-gradient-to-r from-indigo-600 to-purple-600 scale-105' : 'bg-gray-700'}`}>
                                <div className="flex items-center justify-between mb-3">
                                    {metric.icon}
                                    <span className={`text-xs px-2 py-1 rounded-full ${i === currentMetric ? 'bg-white/20 text-white' : 'bg-green-100 text-green-800'}`}>
                                        {metric.trend}
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-white mb-1">{metric.value}</p>
                                <p className={`text-sm ${i === currentMetric ? 'text-indigo-100' : 'text-gray-400'}`}>{metric.label}</p>
                            </div>
                        ))}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="p-6 bg-gray-700 rounded-xl">
                            <Activity className="text-blue-400 mb-3" size={24}/>
                            <h3 className="text-white font-semibold mb-2">Real-time Monitoring</h3>
                            <p className="text-gray-400 text-sm">Monitor traffic, incidents, and system performance</p>
                        </div>
                        <div className="p-6 bg-gray-700 rounded-xl">
                            <TrendingUp className="text-green-400 mb-3" size={24}/>
                            <h3 className="text-white font-semibold mb-2">Analytics Dashboard</h3>
                            <p className="text-gray-400 text-sm">Comprehensive insights and revenue analytics</p>
                        </div>
                        <div className="p-6 bg-gray-700 rounded-xl">
                            <Settings className="text-purple-400 mb-3" size={24}/>
                            <h3 className="text-white font-semibold mb-2">System Management</h3>
                            <p className="text-gray-400 text-sm">User management and system configuration</p>
                        </div>
                    </div>
                    
                    <div className="text-center">
                        <div className="mb-4">
                            <p className="text-gray-400 text-sm mb-2">Auto-continuing in {timeLeft}s</p>
                            <div className="w-24 h-1 bg-gray-700 rounded-full overflow-hidden mx-auto">
                                <div className="h-full bg-indigo-500 transition-all duration-1000 ease-linear" style={{width: `${((5 - timeLeft) / 5) * 100}%`}}></div>
                            </div>
                        </div>
                        <button onClick={onContinue} className="px-12 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition font-semibold text-lg shadow-lg">
                            Access Control Panel
                        </button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

// Main App Component
export default function EnhancedApp() {
    const [appStatus, setAppStatus] = useState('auth');
    const [auth, setAuth] = useState({ userType: null, currentUser: null });
    const [showWelcome, setShowWelcome] = useState(false);
    const [activePage, setActivePage] = useState('Dashboard');
    const [activeAdminView, setActiveAdminView] = useState('Overview');
    const [selectedVehicleId, setSelectedVehicleId] = useState(101);
    const [liveData] = useState({ speed: 68, distance: 128.5, evCharge: 80, fuelLevel: 75, trend: 'up' });
    const [isDarkMode, setIsDarkMode] = useState(true);
    
    const selectedVehicle = mockVehicles[selectedVehicleId];
    
    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);
    
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);
    
    const handleLogin = (email, password) => {
        const user = mockUsers[email];
        const admin = mockAdmins[email];
        
        if (user && user.password === password) {
            setAuth({ userType: 'user', currentUser: user });
            setShowWelcome(true);
            setAppStatus('welcome');
            return true;
        }
        if (admin && admin.password === password) {
            setAuth({ userType: 'admin', currentUser: admin });
            setShowWelcome(true);
            setAppStatus('welcome');
            return true;
        }
        return false;
    };
    
    const handleSignup = (name, email, password) => {
        if (mockUsers[email] || mockAdmins[email]) return false;
        const newUser = { name, email, password, role: 'user', vehicles: [], joinDate: new Date().toISOString().split('T')[0], totalTrips: 0, totalDistance: 0, carbonSaved: 0, achievements: [] };
        mockUsers[email] = newUser;
        setAuth({ userType: 'user', currentUser: newUser });
        setShowWelcome(true);
        setAppStatus('welcome');
        return true;
    };
    
    const handleWelcomeContinue = () => {
        setShowWelcome(false);
        setAppStatus('ready');
    };
    
    const handleLogout = () => {
        setAppStatus('auth');
        setAuth({ userType: null, currentUser: null });
        setActivePage('Dashboard');
        setActiveAdminView('Overview');
    };
    
    const renderUserPage = () => {
        switch (activePage) {
            case 'Dashboard': return <EnhancedDashboard liveData={liveData} selectedVehicle={selectedVehicle} user={auth.currentUser} />;
            case 'Map': return <MapPage selectedVehicle={selectedVehicle} />;
            case 'Wallet': return <WalletPage selectedVehicle={selectedVehicle} />;
            case 'Safety': return <SafetyPage selectedVehicle={selectedVehicle} />;
            case 'Profile': return <ProfilePage user={auth.currentUser} selectedVehicle={selectedVehicle} />;
            default: return <EnhancedDashboard liveData={liveData} selectedVehicle={selectedVehicle} user={auth.currentUser} />;
        }
    };
    
    const renderAdminPage = () => {
        switch (activeAdminView) {
            case 'Overview': return <EnhancedAdminOverview liveAdminData={mockAdminStats} incidents={mockIncidents} />;
            case 'Analytics': return <AdminAnalytics />;
            case 'Incidents': return <AdminIncidents />;
            case 'Vehicles': return <AdminVehicles />;
            case 'Revenue': return <AdminRevenue />;
            case 'Users': return <AdminUsers />;
            case 'Settings': return <AdminSettings />;
            default: return <EnhancedAdminOverview liveAdminData={mockAdminStats} incidents={mockIncidents} />;
        }
    };
    
    const backgroundStyle = {
        backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc'
    };
    
    if (appStatus === 'auth') {
        return <AuthPage onLogin={handleLogin} onSignup={handleSignup} />;
    }
    
    if (appStatus === 'welcome') {
        return auth.userType === 'user' ? 
            <UserWelcomePage user={auth.currentUser} onContinue={handleWelcomeContinue} /> :
            <AdminWelcomePage admin={auth.currentUser} onContinue={handleWelcomeContinue} />;
    }
    
    return (
        <div style={backgroundStyle} className="min-h-screen text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            {auth.userType === 'user' ? (
                <div className="flex h-screen">
                    <UserSidebar activePage={activePage} setActivePage={setActivePage} onToggleTheme={() => setIsDarkMode(!isDarkMode)} isDarkMode={isDarkMode} onLogout={handleLogout} />
                    <main className="flex-1 p-6 overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-2xl font-bold">{activePage}</h1>
                            <div className="flex items-center space-x-4">
                                <Bell className="text-gray-600 dark:text-gray-300" size={20} />
                                <img src={`https://i.pravatar.cc/150?u=${auth.currentUser.name}`} alt="User" className="w-8 h-8 rounded-full" />
                            </div>
                        </div>
                        {renderUserPage()}
                    </main>
                </div>
            ) : (
                <div className="flex h-screen">
                    <AdminSidebar activeView={activeAdminView} setActiveView={setActiveAdminView} onLogout={handleLogout} />
                    <main className="flex-1 overflow-y-auto">
                        <div className="flex justify-between items-center p-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                            <h1 className="text-2xl font-bold">{activeAdminView}</h1>
                            <div className="flex items-center space-x-4">
                                <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                    {isDarkMode ? <Sun size={20}/> : <Moon size={20}/>}
                                </button>
                                <Bell className="text-gray-600 dark:text-gray-300" size={20} />
                                <img src={`https://i.pravatar.cc/150?u=admin`} alt="Admin" className="w-8 h-8 rounded-full" />
                            </div>
                        </div>
                        {renderAdminPage()}
                    </main>
                </div>
            )}
        </div>
    );
}

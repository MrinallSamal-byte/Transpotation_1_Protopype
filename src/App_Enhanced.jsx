import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar } from 'recharts';
import { Car, Shield, AlertTriangle, Wallet, MapPin, Users, Zap, TrafficCone, DollarSign, Settings, Bell, Sun, Moon, LayoutDashboard, User as UserIcon, LogOut, ChevronRight, ArrowUp, ArrowDown, BatteryCharging, ChevronsUpDown, Siren, Search, Server, Database, Activity, Globe, BrainCircuit, UserPlus, Clock, Wifi, Lock, CheckCircle, TrendingUp, Target, Gift, Star } from 'lucide-react';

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
    achievements: ['Eco Driver', 'Safe Driver', '1000 Trips']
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
  { id: 1, type: 'Toll', location: 'NH-16, Bhubaneswar', amount: -65.00, date: '2024-12-07 10:15 AM', category: 'Highway' },
  { id: 2, type: 'Top-up', location: 'Online Payment', amount: 500.00, date: '2024-12-06 08:00 PM', category: 'Wallet' },
  { id: 3, type: 'Toll', location: 'Puri-Konark Marine Drive', amount: -40.00, date: '2024-12-05 01:20 PM', category: 'Highway' },
  { id: 4, type: 'Parking', location: 'City Center Mall', amount: -25.00, date: '2024-12-05 11:30 AM', category: 'Parking' },
  { id: 5, type: 'Toll', location: 'NH-57, Khurda', amount: -80.00, date: '2024-12-04 09:05 AM', category: 'Highway' },
  { id: 6, type: 'Fine', location: 'Janpath Signal', amount: -200.00, date: '2024-12-03 07:45 PM', category: 'Violation' },
  { id: 7, type: 'Charging', location: 'Tata Power Station', amount: -180.00, date: '2024-11-28 11:20 AM', category: 'Charging' },
  { id: 8, type: 'Top-up', location: 'UPI Payment', amount: 1000.00, date: '2024-12-01 09:15 AM', category: 'Wallet' }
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
  <div className={`bg-white/50 dark:bg-gray-800/40 backdrop-blur-2xl rounded-2xl shadow-lg p-6 border border-white/20 dark:border-gray-700/50 transition-all duration-300 ${className}`}>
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
      <Card className="hover:-translate-y-1 hover:shadow-2xl">
        <div className="flex items-center">
          <div className={`p-3 rounded-full mr-4 ${color} shadow-lg`}>
            <Icon className="text-white" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{title}</p>
            <div className="flex items-baseline">
                <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {typeof value === 'number' ? <AnimatedNumber value={value} /> : value}
                <span className="text-lg font-medium"> {unit}</span>
                </p>
                {trend && (trend === 'up' ? <ArrowUp size={16} className="ml-2 text-green-500"/> : <ArrowDown size={16} className="ml-2 text-red-500"/>)}
            </div>
          </div>
        </div>
      </Card>
    );
};

// Enhanced User Dashboard
const EnhancedDashboard = ({ liveData, selectedVehicle, user }) => {
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };
    
    return (
        <>
            <h1 className="text-3xl font-bold mb-6 block md:hidden">{getGreeting()}, {user.name.split(' ')[0]}!</h1>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 space-y-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <StatCard icon={Car} title="Current Speed" value={liveData.speed} unit="km/h" color="bg-blue-500" trend={liveData.trend} />
                        <StatCard icon={MapPin} title="Today's Distance" value={liveData.distance.toFixed(1)} unit="km" color="bg-purple-500" />
                        {selectedVehicle.type === 'EV' ? 
                            <StatCard icon={Zap} title="Battery" value={liveData.evCharge} unit="%" color="bg-teal-500" /> :
                            <StatCard icon={Car} title="Fuel Level" value={liveData.fuelLevel} unit="%" color="bg-orange-500" />
                        }
                        <StatCard icon={Shield} title="Driver Score" value={selectedVehicle.driverScore} unit="/100" color="bg-green-500" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                            <h3 className="text-lg font-bold mb-4">Weekly Distance Trend</h3>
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
                            <h3 className="text-lg font-bold mb-4">Speed Profile Today</h3>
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
                    
                    <Card>
                        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Live Traffic Alerts</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {mockTrafficAlerts.map(alert => (
                                <div key={alert.id} className={`flex items-center p-3 rounded-lg ${
                                    alert.severity === 'High' ? 'bg-red-500/20' : 
                                    alert.severity === 'Medium' ? 'bg-yellow-500/20' : 'bg-blue-500/20'
                                }`}>
                                    <AlertTriangle className={`mr-3 ${
                                        alert.severity === 'High' ? 'text-red-500' : 
                                        alert.severity === 'Medium' ? 'text-yellow-500' : 'text-blue-500'
                                    }`} />
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm">{alert.type}</p>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">{alert.location}</p>
                                        <p className="text-xs font-medium">{alert.eta}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
                
                <div className="space-y-6">
                    <Card className="text-center">
                        <h2 className="text-lg font-bold mb-2">Monthly Stats</h2>
                        <div className="space-y-3">
                            <div>
                                <p className="text-2xl font-bold text-blue-600">{selectedVehicle.monthlyStats.trips}</p>
                                <p className="text-xs text-gray-500">Trips</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-green-600">{selectedVehicle.monthlyStats.distance} km</p>
                                <p className="text-xs text-gray-500">Distance</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-purple-600">{selectedVehicle.monthlyStats.avgSpeed} km/h</p>
                                <p className="text-xs text-gray-500">Avg Speed</p>
                            </div>
                        </div>
                    </Card>
                    
                    <Card>
                        <h2 className="text-lg font-bold mb-2">Wallet Balance</h2>
                        <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">₹{selectedVehicle.walletBalance.toFixed(2)}</p>
                        <p className="text-sm text-gray-500">Monthly Spend: ₹{selectedVehicle.monthlyStats.tollsPaid}</p>
                    </Card>
                    
                    <Card>
                        <h2 className="text-lg font-bold mb-2">Vehicle Info</h2>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Year:</span>
                                <span className="font-semibold">{selectedVehicle.year}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Mileage:</span>
                                <span className="font-semibold">{selectedVehicle.mileage.toLocaleString()} km</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Efficiency:</span>
                                <span className="font-semibold">{selectedVehicle.efficiency} {selectedVehicle.type === 'EV' ? 'km/kWh' : 'km/l'}</span>
                            </div>
                        </div>
                    </Card>
                    
                    {selectedVehicle.type === 'EV' && (
                        <Card>
                            <h2 className="text-lg font-bold mb-2 text-green-600">Eco Impact</h2>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-500">CO₂ Saved:</span>
                                    <span className="font-semibold text-green-600">{selectedVehicle.co2Saved} kg</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Trees Equivalent:</span>
                                    <span className="font-semibold text-green-600">{Math.floor(selectedVehicle.co2Saved / 22)} trees</span>
                                </div>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </>
    );
};

// Enhanced Admin Overview
const EnhancedAdminOverview = ({ liveAdminData, incidents }) => {
    const liveFeed = [
        {type: 'incident', text: `Critical incident: ${incidents[0].type} on ${incidents[0].location}`, time: 'Just now', icon: Siren, color: 'text-red-500'},
        {type: 'system', text: 'AI traffic optimization reduced congestion by 15%', time: '2m ago', icon: BrainCircuit, color: 'text-blue-500'},
        {type: 'revenue', text: 'Daily revenue target exceeded by ₹2.1M', time: '5m ago', icon: DollarSign, color: 'text-green-500'},
        {type: 'alert', text: 'Heavy traffic detected on NH-16, rerouting 450 vehicles', time: '8m ago', icon: AlertTriangle, color: 'text-yellow-500'},
        {type: 'system', text: 'New EV charging station online in Bhubaneswar', time: '12m ago', icon: Zap, color: 'text-teal-500'},
    ];
    const totalRevenue = liveAdminData.dailyTollRevenue + liveAdminData.dailyFineRevenue;
    
    return (
    <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
             <StatCard icon={DollarSign} title="Daily Revenue" value={`₹${(totalRevenue/10000000).toFixed(1)}Cr`} unit="" color="bg-green-500" />
             <StatCard icon={Car} title="Vehicles Online" value={`${(liveAdminData.vehiclesOnline/1000).toFixed(0)}K`} unit="" color="bg-blue-500" />
             <StatCard icon={AlertTriangle} title="Active Incidents" value={incidents.filter(i=>i.status === 'Active').length} unit="" color="bg-red-500" />
             <StatCard icon={Zap} title="Network Speed" value={liveAdminData.avgNetworkSpeed} unit="km/h" color="bg-purple-500" />
             <StatCard icon={Users} title="Total Users" value={`${(liveAdminData.totalUsers/1000).toFixed(0)}K`} unit="" color="bg-indigo-500" />
             <StatCard icon={Shield} title="System Uptime" value={liveAdminData.systemUptime} unit="%" color="bg-teal-500" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
                <h3 className="text-lg font-semibold mb-4">Traffic Analytics (24 Hours)</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={mockTrafficData}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                        <XAxis dataKey="time" />
                        <YAxis yAxisId="speed" orientation="left" />
                        <YAxis yAxisId="volume" orientation="right" />
                        <Tooltip formatter={(value, name) => [
                            name === 'speed' ? `${value} km/h` : name === 'volume' ? `${value} vehicles` : `${value}%`,
                            name === 'speed' ? 'Avg Speed' : name === 'volume' ? 'Traffic Volume' : 'Congestion'
                        ]} />
                        <Legend />
                        <Line yAxisId="speed" type="monotone" dataKey="speed" stroke="#8884d8" strokeWidth={2} name="speed" />
                        <Line yAxisId="volume" type="monotone" dataKey="volume" stroke="#82ca9d" strokeWidth={2} name="volume" />
                        <Line yAxisId="speed" type="monotone" dataKey="congestion" stroke="#ffc658" strokeWidth={2} name="congestion" />
                    </LineChart>
                </ResponsiveContainer>
            </Card>
            
            <Card>
                 <h3 className="text-lg font-semibold mb-4">Live Event Feed</h3>
                 <div className="space-y-3 max-h-80 overflow-y-auto">
                    {liveFeed.map((item, i) => { const Icon = item.icon;
                        return (
                            <div key={i} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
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
                        <div key={city.city} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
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

// Main App Component (simplified for demo)
export default function EnhancedApp() {
    const [user] = useState(mockUsers['anjali@example.com']);
    const [selectedVehicleId] = useState(101);
    const [liveData] = useState({ speed: 68, distance: 128.5, evCharge: 80, trend: 'up' });
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    
    const selectedVehicle = mockVehicles[selectedVehicleId];
    
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);
    
    const backgroundStyle = {
        backgroundSize: '30px 30px',
        backgroundImage: isDarkMode
            ? 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 1px, transparent 1px)'
            : 'radial-gradient(circle, rgba(0, 0, 0, 0.05) 1px, transparent 1px)',
    };
    
    return (
        <div style={backgroundStyle} className="bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold">Smart Transport System</h1>
                        <p className="text-gray-600 dark:text-gray-400">Enhanced Analytics Dashboard</p>
                    </div>
                    <div className="flex space-x-4">
                        <button 
                            onClick={() => setIsAdmin(!isAdmin)}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            {isAdmin ? 'User View' : 'Admin View'}
                        </button>
                        <button 
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-shadow"
                        >
                            {isDarkMode ? <Sun size={20}/> : <Moon size={20}/>}
                        </button>
                    </div>
                </div>
                
                {isAdmin ? (
                    <EnhancedAdminOverview liveAdminData={mockAdminStats} incidents={mockIncidents} />
                ) : (
                    <EnhancedDashboard liveData={liveData} selectedVehicle={selectedVehicle} user={user} />
                )}
            </div>
        </div>
    );
}
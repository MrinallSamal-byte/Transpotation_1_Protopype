import React, { useState, useEffect, useContext, createContext } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput,
  Alert, SafeAreaView, StatusBar, Modal, FlatList, RefreshControl,
  Dimensions, ActivityIndicator, Image, Switch, Platform
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Geolocation from 'react-native-geolocation-service';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';
import axios from 'axios';

const { width, height } = Dimensions.get('window');
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Error Context
const ErrorContext = createContext();
const useError = () => useContext(ErrorContext);

const ErrorProvider = ({ children }) => {
  const [error, setError] = useState(null);
  const showError = (message, type = 'error') => setError({ message, type, id: Date.now() });
  const clearError = () => setError(null);
  return (
    <ErrorContext.Provider value={{ error, showError, clearError }}>
      {children}
    </ErrorContext.Provider>
  );
};

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// API interceptor for auth token
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Mock Data
const mockVehicles = [
  { id: 1, name: 'Tata Nexon EV', plate: 'OD 02 AB 1234', type: 'EV', driver_score: 88, wallet_balance: 1250.75 },
  { id: 2, name: 'Hyundai Creta', plate: 'OD 01 C 5678', type: 'ICE', driver_score: 76, wallet_balance: 875.50 }
];

const mockTransactions = [
  { id: 1, type: 'Toll', location: 'NH-16, Bhubaneswar', amount: -65.00, date: '2025-01-07 10:15 AM', vehicle_id: 1 },
  { id: 2, type: 'Top-up', location: 'Online Payment', amount: 500.00, date: '2025-01-06 08:00 PM', vehicle_id: 1 },
  { id: 3, type: 'Toll', location: 'Cuttack Ring Road', amount: -55.00, date: '2025-01-07 09:30 AM', vehicle_id: 2 },
];

const mockIncidents = [
  { id: 1, type: 'Accident', location: 'NH-16 near Cuttack', severity: 'High', time: '10 mins ago', status: 'Active' },
  { id: 2, type: 'Congestion', location: 'Vani Vihar Square', severity: 'Medium', time: '15 mins ago', status: 'Active' },
];

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  subHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    marginVertical: 8,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    margin: 8,
    flex: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingBottom: 5,
    paddingTop: 5,
    height: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
});

// Components
const LoadingSpinner = ({ size = 'small' }) => (
  <ActivityIndicator size={size} color="#3B82F6" />
);

const ErrorToast = ({ error, onClose }) => {
  useEffect(() => {
    if (error) {
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, onClose]);

  if (!error) return null;

  return (
    <Modal transparent visible={!!error} animationType="fade">
      <View style={{
        position: 'absolute',
        top: 50,
        left: 16,
        right: 16,
        backgroundColor: error.type === 'success' ? '#10B981' : '#EF4444',
        padding: 16,
        borderRadius: 8,
        zIndex: 1000,
      }}>
        <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>
          {error.message}
        </Text>
        <TouchableOpacity
          onPress={onClose}
          style={{ position: 'absolute', right: 16, top: 16 }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }}>×</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const StatCard = ({ title, value, unit, color = '#3B82F6', icon }) => (
  <View style={[styles.statCard, { borderLeftWidth: 4, borderLeftColor: color }]}>
    <Text style={styles.statValue}>{value}{unit}</Text>
    <Text style={styles.statLabel}>{title}</Text>
  </View>
);

// Auth Screen
const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { showError } = useError();

  const handleSubmit = async () => {
    if (!email || !password || (!isLogin && !name)) {
      showError('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      // Demo credentials
      if (email === 'admin@example.com' && password === 'admin123') {
        const user = { id: 1, name: 'Admin User', email, role: 'admin' };
        await AsyncStorage.setItem('token', 'demo-admin-token');
        await AsyncStorage.setItem('user', JSON.stringify(user));
        onLogin(user);
      } else if (email === 'anjali@example.com' && password === 'password123') {
        const user = { id: 2, name: 'Anjali Sharma', email, role: 'user' };
        await AsyncStorage.setItem('token', 'demo-user-token');
        await AsyncStorage.setItem('user', JSON.stringify(user));
        onLogin(user);
      } else {
        showError('Invalid credentials. Use demo accounts.');
      }
    } catch (error) {
      showError('Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView contentContainerStyle={[styles.centered, { padding: 16 }]}>
        <View style={styles.card}>
          <Text style={styles.header}>Smart Transport System</Text>
          
          <View style={{ backgroundColor: '#EBF8FF', padding: 12, borderRadius: 8, marginBottom: 16 }}>
            <Text style={{ color: '#1E40AF', fontSize: 14, textAlign: 'center' }}>
              Demo Credentials:{'\n'}
              Admin: admin@example.com / admin123{'\n'}
              User: anjali@example.com / password123
            </Text>
          </View>

          {!isLogin && (
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
            />
          )}
          
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.7 }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <LoadingSpinner />
            ) : (
              <Text style={styles.buttonText}>
                {isLogin ? 'Login' : 'Sign Up'}
              </Text>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => setIsLogin(!isLogin)}
            style={{ marginTop: 16, alignItems: 'center' }}
          >
            <Text style={{ color: '#3B82F6', fontSize: 16 }}>
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Welcome Screen
const WelcomeScreen = ({ user, onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <SafeAreaView style={[styles.container, styles.centered]}>
      <Text style={[styles.header, { fontSize: 32, textAlign: 'center' }]}>
        Welcome, {user.name}!
      </Text>
      <Text style={[styles.text, { textAlign: 'center', marginTop: 16 }]}>
        Setting up your experience...
      </Text>
      <LoadingSpinner size="large" />
    </SafeAreaView>
  );
};

// Dashboard Screen
const DashboardScreen = ({ user }) => {
  const [dashboardData, setDashboardData] = useState({
    vehicles: mockVehicles,
    transactions: mockTransactions,
    stats: { todayTrips: 3, weeklyDistance: 456.2 }
  });
  const [selectedVehicleId, setSelectedVehicleId] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [liveData, setLiveData] = useState({
    speed: 68, battery: 82, distance: 128.5
  });

  const selectedVehicle = dashboardData.vehicles.find(v => v.id === selectedVehicleId);

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        ...prev,
        speed: Math.max(0, prev.speed + Math.floor(Math.random() * 21) - 10),
        distance: prev.distance + 0.1,
        battery: Math.max(10, prev.battery - 0.1)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.card}>
          <Text style={styles.header}>{getGreeting()}, {user.name.split(' ')[0]}!</Text>
          
          {dashboardData.vehicles.length > 1 && (
            <View style={{ marginBottom: 16 }}>
              <Text style={styles.text}>Select Vehicle:</Text>
              <View style={{ flexDirection: 'row', marginTop: 8 }}>
                {dashboardData.vehicles.map(vehicle => (
                  <TouchableOpacity
                    key={vehicle.id}
                    onPress={() => setSelectedVehicleId(vehicle.id)}
                    style={{
                      backgroundColor: selectedVehicleId === vehicle.id ? '#3B82F6' : '#E5E7EB',
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 6,
                      marginRight: 8,
                    }}
                  >
                    <Text style={{
                      color: selectedVehicleId === vehicle.id ? '#FFFFFF' : '#374151',
                      fontSize: 12,
                      fontWeight: '600'
                    }}>
                      {vehicle.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </View>

        <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
          <StatCard title="Current Speed" value={liveData.speed} unit=" km/h" color="#3B82F6" />
          <StatCard title="Trip Distance" value={liveData.distance.toFixed(1)} unit=" km" color="#8B5CF6" />
        </View>

        <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
          <StatCard title="EV Battery" value={liveData.battery.toFixed(0)} unit="%" color="#10B981" />
          <StatCard title="Driver Score" value={selectedVehicle?.driver_score || 88} unit="" color="#F59E0B" />
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Today's Activity</Text>
          {selectedVehicle && (
            <View style={{ backgroundColor: '#F9FAFB', padding: 12, borderRadius: 8, marginBottom: 16 }}>
              <Text style={{ fontWeight: '600', color: '#374151' }}>{selectedVehicle.name}</Text>
              <Text style={{ fontSize: 12, color: '#6B7280' }}>{selectedVehicle.plate}</Text>
            </View>
          )}
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={[styles.statValue, { color: '#3B82F6' }]}>{dashboardData.stats.todayTrips}</Text>
              <Text style={styles.statLabel}>Trips</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={[styles.statValue, { color: '#10B981' }]}>₹{(dashboardData.stats.todayTrips * 45).toFixed(0)}</Text>
              <Text style={styles.statLabel}>Tolls Paid</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={[styles.statValue, { color: '#8B5CF6' }]}>{dashboardData.stats.weeklyDistance.toFixed(0)}</Text>
              <Text style={styles.statLabel}>Weekly km</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Recent Transactions</Text>
          {dashboardData.transactions.filter(t => t.vehicle_id === selectedVehicleId).slice(0, 3).map((transaction, i) => (
            <View key={i} style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 12,
              borderBottomWidth: i < 2 ? 1 : 0,
              borderBottomColor: '#E5E7EB'
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', color: '#374151' }}>{transaction.type}</Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>{transaction.location}</Text>
                <Text style={{ fontSize: 10, color: '#9CA3AF' }}>{transaction.date}</Text>
              </View>
              <Text style={{
                fontWeight: 'bold',
                color: transaction.type === 'Top-up' ? '#10B981' : '#EF4444'
              }}>
                {transaction.type === 'Top-up' ? '+' : ''}₹{Math.abs(transaction.amount).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Live Alerts</Text>
          <View style={{ backgroundColor: '#FEF3C7', padding: 12, borderRadius: 8, marginBottom: 8 }}>
            <Text style={{ fontWeight: '600', color: '#92400E' }}>⚠️ Traffic Alert</Text>
            <Text style={{ fontSize: 14, color: '#B45309' }}>Heavy traffic on NH-16 - 15 min delay expected</Text>
          </View>
          <View style={{ backgroundColor: '#DBEAFE', padding: 12, borderRadius: 8 }}>
            <Text style={{ fontWeight: '600', color: '#1E40AF' }}>⚡ Charging Station</Text>
            <Text style={{ fontSize: 14, color: '#2563EB' }}>Fast charger available 2.1 km ahead</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Wallet Balance</Text>
          <Text style={[styles.statValue, { color: '#3B82F6', fontSize: 32 }]}>
            ₹{selectedVehicle?.wallet_balance?.toFixed(2) || '1250.75'}
          </Text>
          <TouchableOpacity style={[styles.button, { marginTop: 12 }]}>
            <Text style={styles.buttonText}>Add Funds</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Quick Actions</Text>
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>🗺️ Start Navigation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>⚡ Find Charging Station</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ paddingVertical: 12 }}>
            <Text style={styles.text}>📊 View Trip History</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Map Screen (simplified for space)
const MapScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <View style={styles.card}>
        <Text style={styles.header}>Interactive Map & Navigation</Text>
        <View style={{
          height: 300,
          backgroundColor: '#E5E7EB',
          borderRadius: 8,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <Text style={{ fontSize: 48, marginBottom: 8 }}>🗺️</Text>
          <Text style={styles.subHeader}>Interactive Map</Text>
          <Text style={styles.text}>Real-time vehicle tracking and navigation</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Wallet Screen (simplified for space)
const WalletScreen = ({ user }) => {
  const [walletBalance] = useState(1250.75);
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.header}>Digital Wallet</Text>
          <Text style={[styles.statValue, { color: '#3B82F6', fontSize: 32 }]}>
            ₹{walletBalance.toFixed(2)}
          </Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>💳 Add Money</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Safety Screen (simplified for space)
const SafetyScreen = () => {
  const [driverScore] = useState(88);
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.header}>Driver Safety</Text>
          <View style={{ alignItems: 'center' }}>
            <Text style={[styles.statValue, { fontSize: 48, color: '#10B981' }]}>{driverScore}</Text>
            <Text style={{ color: '#10B981', fontWeight: '600' }}>Excellent Driver</Text>
            <Text style={styles.text}>20% insurance discount eligible</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Profile Screen (simplified for space)
const ProfileScreen = ({ user, onLogout }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.header}>Profile Settings</Text>
          <View style={{ alignItems: 'center', marginBottom: 24 }}>
            <View style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: '#3B82F6',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 16,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' }}>
                {user.name.charAt(0)}
              </Text>
            </View>
            <Text style={[styles.subHeader, { textAlign: 'center' }]}>{user.name}</Text>
            <Text style={[styles.text, { textAlign: 'center' }]}>{user.email}</Text>
          </View>
          
          <TouchableOpacity
            onPress={onLogout}
            style={[styles.button, { backgroundColor: '#EF4444' }]}
          >
            <Text style={styles.buttonText}>🚪 Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Admin Dashboard Screen (simplified for space)
const AdminDashboardScreen = ({ onLogout }) => {
  const [adminStats] = useState({
    vehiclesOnline: 18765,
    activeIncidents: 4,
    dailyRevenue: 4587200,
    totalUsers: 45230,
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView>
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={styles.header}>Admin Dashboard</Text>
            <TouchableOpacity
              onPress={onLogout}
              style={[styles.button, { backgroundColor: '#EF4444', paddingVertical: 8, paddingHorizontal: 16 }]}
            >
              <Text style={[styles.buttonText, { fontSize: 14 }]}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 }}>
          <StatCard title="Vehicles Online" value={adminStats.vehiclesOnline.toLocaleString()} unit="" color="#3B82F6" />
          <StatCard title="Daily Revenue" value={`₹${(adminStats.dailyRevenue/100000).toFixed(1)}L`} unit="" color="#10B981" />
          <StatCard title="Active Incidents" value={adminStats.activeIncidents} unit="" color="#EF4444" />
          <StatCard title="Total Users" value={adminStats.totalUsers.toLocaleString()} unit="" color="#8B5CF6" />
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>System Status</Text>
          <Text style={styles.text}>All systems operational</Text>
          <View style={{ backgroundColor: '#D1FAE5', padding: 12, borderRadius: 8, marginTop: 8 }}>
            <Text style={{ color: '#065F46', fontWeight: '600' }}>✅ System Health: 98%</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Main App Component and Navigation
const UserTabNavigator = ({ user, onLogout }) => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Dashboard': iconName = '🏠'; break;
            case 'Map': iconName = '🗺️'; break;
            case 'Wallet': iconName = '💰'; break;
            case 'Safety': iconName = '🛡️'; break;
            case 'Profile': iconName = '👤'; break;
            default: iconName = '📱';
          }
          return <Text style={{ fontSize: size, color }}>{iconName}</Text>;
        },
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: styles.tabBar,
        headerShown: false
      })}
    >
      <Tab.Screen name="Dashboard">
        {() => <DashboardScreen user={user} />}
      </Tab.Screen>
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Wallet">
        {() => <WalletScreen user={user} />}
      </Tab.Screen>
      <Tab.Screen name="Safety" component={SafetyScreen} />
      <Tab.Screen name="Profile">
        {() => <ProfileScreen user={user} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

// Main App Component
const SmartTransportApp = () => {
  const [appStatus, setAppStatus] = useState('auth');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
    requestPermissions();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');
      
      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setAppStatus('ready');
      } else {
        setAppStatus('auth');
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setAppStatus('auth');
    } finally {
      setLoading(false);
    }
  };

  const requestPermissions = async () => {
    try {
      const locationPermission = Platform.OS === 'ios' 
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE 
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      
      await request(locationPermission);

      if (Platform.OS === 'android') {
        await request(PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION);
        await request(PERMISSIONS.ANDROID.CAMERA);
      }
    } catch (error) {
      console.log('Permission request error:', error);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setAppStatus('welcome');
  };

  const handleWelcomeFinish = () => {
    setAppStatus('ready');
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      setUser(null);
      setAppStatus('auth');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 32, marginBottom: 16 }}>🚗</Text>
          <Text style={styles.header}>Smart Transport</Text>
          <LoadingSpinner size="large" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderApp = () => {
    switch(appStatus) {
      case 'auth':
        return <AuthScreen onLogin={handleLogin} />;
      case 'welcome':
        return <WelcomeScreen user={user} onFinish={handleWelcomeFinish} />;
      case 'ready':
        return user?.role === 'admin' 
          ? <AdminDashboardScreen onLogout={handleLogout} />
          : <UserTabNavigator user={user} onLogout={handleLogout} />;
      default:
        return <AuthScreen onLogin={handleLogin} />;
    }
  };

  return (
    <ErrorProvider>
      <NavigationContainer>
        {renderApp()}
        <ErrorToastWrapper />
      </NavigationContainer>
    </ErrorProvider>
  );
};

const ErrorToastWrapper = () => {
  const { error, clearError } = useError();
  return <ErrorToast error={error} onClose={clearError} />;
};

export default SmartTransportApp;
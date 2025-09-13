import React, { useState, useEffect, createContext, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, Alert,
  ScrollView, StatusBar, SafeAreaView, Dimensions, Modal,
  FlatList, RefreshControl, ActivityIndicator, Switch, Image
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Geolocation from 'react-native-geolocation-service';
import axios from 'axios';

const { width, height } = Dimensions.get('window');
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// API Configuration
const API_BASE = 'http://10.0.2.2:5000/api';
const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Error Context
const ErrorContext = createContext();
const useError = () => useContext(ErrorContext);

const ErrorProvider = ({ children }) => {
  const [error, setError] = useState(null);
  const showError = (message, type = 'error') => {
    setError({ message, type, id: Date.now() });
    setTimeout(() => setError(null), 5000);
  };
  const clearError = () => setError(null);
  return (
    <ErrorContext.Provider value={{ error, showError, clearError }}>
      {children}
    </ErrorContext.Provider>
  );
};

// Mock Data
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
  }
};

const mockTransactions = [
  { id: 1, type: 'Toll', location: 'NH-16, Bhubaneswar', amount: -65.00, date: '2025-09-07 10:15 AM', vehicle_id: 1 },
  { id: 2, type: 'Top-up', location: 'Online Payment', amount: 500.00, date: '2025-09-06 08:00 PM', vehicle_id: 1 },
  { id: 3, type: 'Toll', location: 'Puri-Konark Marine Drive', amount: -40.00, date: '2025-09-05 01:20 PM', vehicle_id: 1 },
  { id: 4, type: 'Toll', location: 'Cuttack Ring Road', amount: -55.00, date: '2025-09-07 09:30 AM', vehicle_id: 2 },
  { id: 5, type: 'Top-up', location: 'Online Payment', amount: 300.00, date: '2025-09-06 07:15 PM', vehicle_id: 2 },
];

const mockChargingStations = [
  { id: 1, name: 'Tata Power Charging', location: 'KIIT Square', available: 3, total: 5, type: 'Fast', distance: '1.2 km' },
  { id: 2, name: 'ChargeZone', location: 'Esplanade One Mall', available: 1, total: 4, type: 'Standard', distance: '3.5 km' },
  { id: 3, name: 'Ather Grid', location: 'Patia', available: 2, total: 3, type: 'Fast', distance: '2.8 km' },
];

const mockIncidents = [
  { id: 'INC001', type: 'Accident', location: 'NH-16 near Cuttack', severity: 'High', reported: '10 mins ago', status: 'Active' },
  { id: 'INC002', type: 'Congestion', location: 'Vani Vihar Square', severity: 'Medium', reported: '15 mins ago', status: 'Active' },
  { id: 'INC003', type: 'Debris on Road', location: 'Chandaka Industrial Estate', severity: 'Low', reported: '20 mins ago', status: 'Dispatched' },
];

// Error Toast Component
const ErrorToast = ({ error, onClose }) => {
  if (!error) return null;
  
  const bgColor = error.type === 'success' ? '#10B981' : 
                 error.type === 'warning' ? '#F59E0B' : '#EF4444';
  
  return (
    <View style={[styles.errorToast, { backgroundColor: bgColor }]}>
      <Text style={styles.errorText}>{error.message}</Text>
      <TouchableOpacity onPress={onClose} style={styles.errorClose}>
        <Text style={styles.errorCloseText}>×</Text>
      </TouchableOpacity>
    </View>
  );
};

// Loading Component
const LoadingSpinner = ({ size = 'small' }) => (
  <ActivityIndicator size={size} color="#3B82F6" />
);

// Auth Screen
const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { showError } = useError();

  const handleAuth = async () => {
    setLoading(true);
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/signup';
      const data = isLogin ? { email, password } : { name, email, password };
      
      const response = await api.post(endpoint, data);
      await AsyncStorage.setItem('token', response.data.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
      onLogin(response.data.user);
    } catch (error) {
      // Fallback for demo credentials
      if (email === 'admin@example.com' && password === 'admin123') {
        const demoAdmin = { id: 1, name: 'Admin User', email, role: 'admin' };
        await AsyncStorage.setItem('user', JSON.stringify(demoAdmin));
        onLogin(demoAdmin);
      } else if (email === 'anjali@example.com' && password === 'password123') {
        const demoUser = { id: 2, name: 'Anjali Sharma', email, role: 'user', vehicles: [1, 2] };
        await AsyncStorage.setItem('user', JSON.stringify(demoUser));
        onLogin(demoUser);
      } else {
        showError(error.response?.data?.error || 'Authentication failed');
      }
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <View style={styles.authContainer}>
        <Text style={styles.title}>🛡️ Smart Transport System</Text>
        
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
          placeholder={isLogin ? "Email (admin@example.com or anjali@example.com)" : "Email"}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput
          style={styles.input}
          placeholder={isLogin ? "Password (admin123 or password123)" : "Password"}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={handleAuth}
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
        
        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text style={styles.switchText}>
            {isLogin ? "Don't have an account? Sign Up" : "Have an account? Login"}
          </Text>
        </TouchableOpacity>
      </View>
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
    <SafeAreaView style={[styles.container, styles.welcomeContainer]}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
      <Text style={styles.welcomeTitle}>Welcome, {user.name}!</Text>
      <Text style={styles.welcomeSubtitle}>Setting up your experience...</Text>
      <LoadingSpinner size="large" />
    </SafeAreaView>
  );
};

// Dashboard Screen
const DashboardScreen = ({ user }) => {
  const [stats, setStats] = useState({
    speed: 68,
    distance: 128.5,
    battery: 85,
    driverScore: 88,
    walletBalance: 1250.75,
    todayTrips: 3
  });
  const [dashboardData, setDashboardData] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState(mockTransactions.slice(0, 3));
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { showError } = useError();

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/user/dashboard');
      const data = response.data;
      setDashboardData(data);
      setRecentTransactions(data.recentTransactions);
      
      if (data.vehicles.length > 0) {
        const primaryVehicle = data.vehicles[0];
        setStats(prev => ({
          ...prev,
          driverScore: primaryVehicle.driver_score,
          walletBalance: data.stats.totalBalance,
          todayTrips: data.stats.todayTrips
        }));
      }
    } catch (error) {
      showError('Using offline data', 'warning');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        speed: Math.max(0, prev.speed + Math.floor(Math.random() * 21) - 10),
        distance: prev.distance + 0.1,
        battery: Math.max(10, prev.battery - 0.1)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const StatCard = ({ title, value, unit, color, icon }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <Text style={styles.statIcon}>{icon}</Text>
        <Text style={styles.statTitle}>{title}</Text>
      </View>
      <Text style={styles.statValue}>{value}{unit}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Text style={styles.greeting}>{getGreeting()}, {user.name.split(' ')[0]}!</Text>
        
        <View style={styles.statsGrid}>
          <StatCard title="Speed" value={stats.speed} unit=" km/h" color="#3B82F6" icon="🚗" />
          <StatCard title="Distance" value={stats.distance.toFixed(1)} unit=" km" color="#8B5CF6" icon="📍" />
          <StatCard title="Battery" value={stats.battery.toFixed(0)} unit="%" color="#10B981" icon="🔋" />
          <StatCard title="Driver Score" value={stats.driverScore} unit="" color="#F59E0B" icon="🏆" />
        </View>

        <View style={styles.todayActivity}>
          <Text style={styles.sectionTitle}>Today's Activity</Text>
          <View style={styles.activityGrid}>
            <View style={styles.activityItem}>
              <Text style={styles.activityValue}>{stats.todayTrips}</Text>
              <Text style={styles.activityLabel}>Trips</Text>
            </View>
            <View style={styles.activityItem}>
              <Text style={[styles.activityValue, { color: '#10B981' }]}>₹{(stats.todayTrips * 45).toFixed(0)}</Text>
              <Text style={styles.activityLabel}>Tolls Paid</Text>
            </View>
            <View style={styles.activityItem}>
              <Text style={[styles.activityValue, { color: '#8B5CF6' }]}>₹{stats.walletBalance.toFixed(2)}</Text>
              <Text style={styles.activityLabel}>Wallet Balance</Text>
            </View>
          </View>
        </View>

        <View style={styles.alertCard}>
          <Text style={styles.alertTitle}>🚨 Live Alerts</Text>
          <View style={styles.alert}>
            <Text style={styles.alertText}>⚠️ Heavy traffic on NH-16 - 15 min delay expected</Text>
          </View>
          <View style={styles.alert}>
            <Text style={styles.alertText}>⚡ Fast charger available 2.1 km ahead</Text>
          </View>
        </View>

        <View style={styles.transactionCard}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          {recentTransactions.map((transaction, i) => (
            <View key={i} style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <Text style={styles.transactionIcon}>
                  {transaction.type === 'Toll' ? '🚗' : 
                   transaction.type === 'Top-up' ? '💰' : '⚠️'}
                </Text>
                <View>
                  <Text style={styles.transactionType}>{transaction.type}</Text>
                  <Text style={styles.transactionLocation}>{transaction.location}</Text>
                </View>
              </View>
              <Text style={[
                styles.transactionAmount,
                { color: transaction.amount > 0 ? '#10B981' : '#EF4444' }
              ]}>
                {transaction.amount > 0 ? '+' : ''}₹{Math.abs(transaction.amount)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity style={styles.quickActionButton}>
            <Text style={styles.quickActionText}>🗺️ Start Navigation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Text style={styles.quickActionText}>⚡ Find Charging Station</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Text style={styles.quickActionText}>📊 View Trip History</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
import React, { useState, useEffect, createContext, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, Alert,
  ScrollView, StatusBar, SafeAreaView, Dimensions, Modal,
  FlatList, RefreshControl, ActivityIndicator, Switch
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Geolocation from 'react-native-geolocation-service';
import axios from 'axios';

const { width, height } = Dimensions.get('window');
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// API Configuration
const API_BASE = 'http://10.0.2.2:5000/api'; // Android emulator localhost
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
      const endpoint = isLogin ? '/login' : '/signup';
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
      <View style={styles.authContainer}>
        <Text style={styles.title}>🛡️ Smart Transport</Text>
        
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
      <Text style={styles.welcomeTitle}>Welcome, {user.name}!</Text>
      <Text style={styles.welcomeSubtitle}>Setting up your experience...</Text>
      <LoadingSpinner size="large" />
    </SafeAreaView>
  );
};

// Dashboard Screen
const DashboardScreen = ({ user }) => {
  const [stats, setStats] = useState({
    speed: 0,
    distance: 0,
    battery: 85,
    driverScore: 88,
    walletBalance: 1250.75,
    todayTrips: 3
  });
  const [dashboardData, setDashboardData] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { showError } = useError();

  const fetchDashboardData = async () => {
    try {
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
      showError('Failed to load dashboard data', 'warning');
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
        distance: prev.distance + 0.1
      }));
    }, 2000);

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

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]}>
        <LoadingSpinner size="large" />
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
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
          <StatCard title="Battery" value={stats.battery} unit="%" color="#10B981" icon="🔋" />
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
          {recentTransactions.length > 0 ? (
            recentTransactions.map((transaction, i) => (
              <View key={i} style={styles.transactionItem}>
                <View style={styles.transactionLeft}>
                  <Text style={styles.transactionIcon}>
                    {transaction.type === 'toll' ? '🚗' : 
                     transaction.type === 'topup' ? '💰' : '⚠️'}
                  </Text>
                  <View>
                    <Text style={styles.transactionType}>{transaction.type}</Text>
                    <Text style={styles.transactionLocation}>{transaction.location}</Text>
                  </View>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  { color: transaction.type === 'topup' ? '#10B981' : '#EF4444' }
                ]}>
                  {transaction.type === 'topup' ? '+' : '-'}₹{transaction.amount}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.noDataText}>No recent transactions</Text>
          )}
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
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput,
  Alert, StatusBar, SafeAreaView, Dimensions, Platform, PermissionsAndroid,
  BackHandler, AppState, Linking, Image, RefreshControl, Modal, Switch
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Geolocation from 'react-native-geolocation-service';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';

const { width, height } = Dimensions.get('window');
const Tab = createBottomTabNavigator();

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

const api = {
  login: (email, password) => 
    fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }),
  
  getDashboard: () => 
    fetch(`${API_BASE_URL}/user/dashboard`, {
      headers: { 'Authorization': `Bearer ${AsyncStorage.getItem('token')}` }
    }),
  
  getTransactions: (vehicleId) =>
    fetch(`${API_BASE_URL}/user/transactions/${vehicleId}`, {
      headers: { 'Authorization': `Bearer ${AsyncStorage.getItem('token')}` }
    })
};

// Mock Data for offline functionality
const mockData = {
  user: {
    id: 1,
    name: 'Anjali Sharma',
    email: 'anjali@example.com',
    role: 'user'
  },
  vehicles: [
    {
      id: 1,
      name: 'Tata Nexon EV',
      plate: 'OD 02 AB 1234',
      type: 'EV',
      driver_score: 88,
      wallet_balance: 1250.75,
      battery: 82,
      speed: 0,
      location: { lat: 20.354, lng: 85.818 }
    },
    {
      id: 2,
      name: 'Hyundai Creta',
      plate: 'OD 01 C 5678',
      type: 'ICE',
      driver_score: 76,
      wallet_balance: 875.50,
      battery: null,
      speed: 0,
      location: { lat: 20.27, lng: 85.82 }
    }
  ],
  transactions: [
    { id: 1, type: 'toll', amount: 65, location: 'NH-16, Bhubaneswar', date: '2024-01-07 10:15 AM', vehicle_id: 1 },
    { id: 2, type: 'topup', amount: 500, location: 'Online Payment', date: '2024-01-06 08:00 PM', vehicle_id: 1 },
    { id: 3, type: 'toll', amount: 40, location: 'Puri-Konark Marine Drive', date: '2024-01-05 01:20 PM', vehicle_id: 1 },
    { id: 4, type: 'toll', amount: 55, location: 'Cuttack Ring Road', date: '2024-01-07 09:30 AM', vehicle_id: 2 },
    { id: 5, type: 'topup', amount: 300, location: 'Online Payment', date: '2024-01-06 07:15 PM', vehicle_id: 2 }
  ],
  incidents: [
    { id: 1, type: 'Traffic Alert', message: 'Heavy traffic on NH-16 - 15 min delay expected', severity: 'medium' },
    { id: 2, type: 'Charging Station', message: 'Fast charger available 2.1 km ahead', severity: 'low' }
  ]
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc'
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc'
  },
  header: {
    backgroundColor: '#3b82f6',
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 20
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  content: {
    flex: 1,
    padding: 16
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1f2937'
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280'
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937'
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: 'white'
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f8fafc'
  },
  authTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#1f2937'
  },
  tabIcon: {
    fontSize: 24,
    textAlign: 'center'
  },
  vehicleSelector: {
    flexDirection: 'row',
    backgroundColor: '#e5e7eb',
    borderRadius: 8,
    padding: 4,
    marginBottom: 16
  },
  vehicleOption: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center'
  },
  vehicleOptionActive: {
    backgroundColor: '#3b82f6'
  },
  vehicleOptionText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6b7280'
  },
  vehicleOptionTextActive: {
    color: 'white'
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 16
  },
  scoreText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#10b981'
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6'
  },
  transactionLeft: {
    flex: 1
  },
  transactionType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    textTransform: 'capitalize'
  },
  transactionLocation: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  transactionAmountPositive: {
    color: '#10b981'
  },
  transactionAmountNegative: {
    color: '#ef4444'
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8
  },
  alertMedium: {
    backgroundColor: '#fef3c7'
  },
  alertLow: {
    backgroundColor: '#dbeafe'
  },
  alertIcon: {
    fontSize: 20,
    marginRight: 12
  },
  alertText: {
    flex: 1,
    fontSize: 14,
    color: '#1f2937'
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#e5e7eb',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16
  },
  mapText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center'
  },
  quickAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    marginBottom: 8
  },
  quickActionIcon: {
    fontSize: 20,
    marginRight: 12
  },
  quickActionText: {
    fontSize: 16,
    color: '#1f2937'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    margin: 20,
    maxWidth: width - 40
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center'
  },
  modalText: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 16,
    textAlign: 'center'
  }
});

// Permission Handler
const requestPermissions = async () => {
  try {
    if (Platform.OS === 'android') {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
      ];

      if (Platform.Version >= 30) {
        permissions.push(PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION);
      }

      const granted = await PermissionsAndroid.requestMultiple(permissions);
      
      return Object.values(granted).every(permission => 
        permission === PermissionsAndroid.RESULTS.GRANTED
      );
    } else {
      const locationPermission = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      return locationPermission === RESULTS.GRANTED;
    }
  } catch (error) {
    console.warn('Permission request failed:', error);
    return false;
  }
};

// Auth Screen Component
const AuthScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('anjali@example.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    try {
      // Try API first, fallback to demo credentials
      try {
        const response = await api.login(email, password);
        const data = await response.json();
        
        if (response.ok) {
          await AsyncStorage.setItem('token', data.token);
          await AsyncStorage.setItem('user', JSON.stringify(data.user));
          onLogin(data.user);
          return;
        }
      } catch (apiError) {
        console.log('API unavailable, using demo mode');
      }

      // Demo credentials fallback
      if ((email === 'anjali@example.com' && password === 'password123') ||
          (email === 'admin@example.com' && password === 'admin123')) {
        const user = email.includes('admin') 
          ? { id: 1, name: 'Admin User', email, role: 'admin' }
          : mockData.user;
        
        await AsyncStorage.setItem('user', JSON.stringify(user));
        onLogin(user);
      } else {
        Alert.alert('Error', 'Invalid credentials. Try:\nanjali@example.com / password123\nadmin@example.com / admin123');
      }
    } catch (error) {
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <View style={styles.authContainer}>
        <Text style={styles.authTitle}>🚗 Smart Transport</Text>
        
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
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Logging in...' : 'Login'}
          </Text>
        </TouchableOpacity>
        
        <Text style={{ textAlign: 'center', marginTop: 16, color: '#6b7280' }}>
          Demo Credentials:{'\n'}
          User: anjali@example.com / password123{'\n'}
          Admin: admin@example.com / admin123
        </Text>
      </View>
    </SafeAreaView>
  );
};

// Dashboard Screen Component
const DashboardScreen = ({ user }) => {
  const [vehicles, setVehicles] = useState(mockData.vehicles);
  const [selectedVehicleId, setSelectedVehicleId] = useState(1);
  const [liveData, setLiveData] = useState({
    speed: 0,
    battery: 82,
    distance: 0
  });
  const [refreshing, setRefreshing] = useState(false);

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);

  useEffect(() => {
    loadDashboardData();
    
    // Simulate live data updates
    const interval = setInterval(() => {
      setLiveData(prev => ({
        speed: Math.max(0, prev.speed + Math.floor(Math.random() * 21) - 10),
        battery: Math.max(10, prev.battery - 0.1),
        distance: prev.distance + 0.1
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      const response = await api.getDashboard();
      const data = await response.json();
      if (response.ok) {
        setVehicles(data.vehicles);
      }
    } catch (error) {
      // Use mock data if API fails
      console.log('Using offline data');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {getGreeting()}, {user.name.split(' ')[0]}!
        </Text>
      </View>
      
      <ScrollView 
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Vehicle Selector */}
        {vehicles.length > 1 && (
          <View style={styles.vehicleSelector}>
            {vehicles.map(vehicle => (
              <TouchableOpacity
                key={vehicle.id}
                style={[
                  styles.vehicleOption,
                  selectedVehicleId === vehicle.id && styles.vehicleOptionActive
                ]}
                onPress={() => setSelectedVehicleId(vehicle.id)}
              >
                <Text style={[
                  styles.vehicleOptionText,
                  selectedVehicleId === vehicle.id && styles.vehicleOptionTextActive
                ]}>
                  {vehicle.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Live Stats */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Live Vehicle Data</Text>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Current Speed</Text>
            <Text style={styles.statValue}>{liveData.speed} km/h</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Trip Distance</Text>
            <Text style={styles.statValue}>{liveData.distance.toFixed(1)} km</Text>
          </View>
          {selectedVehicle?.type === 'EV' && (
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Battery Level</Text>
              <Text style={styles.statValue}>{liveData.battery.toFixed(0)}%</Text>
            </View>
          )}
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Vehicle</Text>
            <Text style={styles.statValue}>{selectedVehicle?.plate}</Text>
          </View>
        </View>

        {/* Driver Score */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Driver Safety Score</Text>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreText}>{selectedVehicle?.driver_score}</Text>
          </View>
          <Text style={{ textAlign: 'center', color: '#10b981', fontWeight: 'bold' }}>
            Excellent Driver
          </Text>
          <Text style={{ textAlign: 'center', color: '#6b7280', marginTop: 4 }}>
            20% insurance discount eligible
          </Text>
        </View>

        {/* Wallet Balance */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Wallet Balance</Text>
          <Text style={{ 
            fontSize: 32, 
            fontWeight: 'bold', 
            color: '#3b82f6', 
            textAlign: 'center',
            marginVertical: 16
          }}>
            ₹{selectedVehicle?.wallet_balance.toFixed(2)}
          </Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Add Funds</Text>
          </TouchableOpacity>
        </View>

        {/* Live Alerts */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Live Alerts</Text>
          {mockData.incidents.map(incident => (
            <View 
              key={incident.id}
              style={[
                styles.alertItem,
                incident.severity === 'medium' ? styles.alertMedium : styles.alertLow
              ]}
            >
              <Text style={styles.alertIcon}>
                {incident.type === 'Traffic Alert' ? '⚠️' : '⚡'}
              </Text>
              <Text style={styles.alertText}>{incident.message}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Actions</Text>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🗺️</Text>
            <Text style={styles.quickActionText}>Start Navigation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>⚡</Text>
            <Text style={styles.quickActionText}>Find Charging Station</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>📊</Text>
            <Text style={styles.quickActionText}>View Trip History</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Map Screen Component
const MapScreen = () => {
  const [location, setLocation] = useState(null);
  const [activeTrip, setActiveTrip] = useState(false);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      error => {
        console.log('Location error:', error);
        Alert.alert('Location Error', 'Unable to get current location');
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live Map & Navigation</Text>
      </View>
      
      <ScrollView style={styles.content}>
        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapText}>
            🗺️{'\n'}Interactive Map{'\n'}Real-time vehicle tracking
          </Text>
          {location && (
            <Text style={[styles.mapText, { marginTop: 8, fontSize: 12 }]}>
              Current: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
            </Text>
          )}
        </View>

        {/* Trip Control */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Trip Control</Text>
          <TouchableOpacity 
            style={[styles.button, activeTrip && { backgroundColor: '#ef4444' }]}
            onPress={() => setActiveTrip(!activeTrip)}
          >
            <Text style={styles.buttonText}>
              {activeTrip ? '🔴 End Trip' : '▶️ Start Trip'}
            </Text>
          </TouchableOpacity>
          {activeTrip && (
            <View style={{ marginTop: 16 }}>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Current Speed</Text>
                <Text style={[styles.statValue, { color: '#3b82f6' }]}>65 km/h</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>ETA</Text>
                <Text style={[styles.statValue, { color: '#10b981' }]}>22 min</Text>
              </View>
            </View>
          )}
        </View>

        {/* Route Options */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Route Options</Text>
          {[
            { name: 'Fastest Route', time: '28 min', distance: '15.2 km', tolls: '₹45' },
            { name: 'Shortest Route', time: '35 min', distance: '12.8 km', tolls: '₹30' },
            { name: 'Eco Route', time: '32 min', distance: '14.1 km', tolls: '₹35' }
          ].map((route, index) => (
            <TouchableOpacity key={index} style={styles.quickAction}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.quickActionText, { fontWeight: 'bold' }]}>
                  {route.name}
                </Text>
                <Text style={[styles.quickActionText, { fontSize: 14, color: '#6b7280' }]}>
                  {route.time} • {route.distance} • {route.tolls} tolls
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Nearby Points */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Nearby Points</Text>
          {[
            { name: 'Fuel Station', distance: '0.8 km', icon: '⛽' },
            { name: 'Rest Area', distance: '2.1 km', icon: '🛏️' },
            { name: 'Hospital', distance: '1.5 km', icon: '🏥' },
            { name: 'Police Station', distance: '3.2 km', icon: '👮' }
          ].map((poi, index) => (
            <View key={index} style={styles.statRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.quickActionIcon, { marginRight: 8 }]}>{poi.icon}</Text>
                <Text style={styles.statLabel}>{poi.name}</Text>
              </View>
              <Text style={styles.statValue}>{poi.distance}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Wallet Screen Component
const WalletScreen = ({ user }) => {
  const [vehicles, setVehicles] = useState(mockData.vehicles);
  const [selectedVehicleId, setSelectedVehicleId] = useState(1);
  const [transactions, setTransactions] = useState(mockData.transactions);
  const [showAddFunds, setShowAddFunds] = useState(false);

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);
  const vehicleTransactions = transactions.filter(t => t.vehicle_id === selectedVehicleId);

  const handleAddFunds = (amount) => {
    Alert.alert(
      'Add Funds',
      `Add ₹${amount} to your wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm', 
          onPress: () => {
            // Update wallet balance
            const updatedVehicles = vehicles.map(v => 
              v.id === selectedVehicleId 
                ? { ...v, wallet_balance: v.wallet_balance + amount }
                : v
            );
            setVehicles(updatedVehicles);
            setShowAddFunds(false);
            Alert.alert('Success', `₹${amount} added to your wallet!`);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Digital Wallet</Text>
      </View>
      
      <ScrollView style={styles.content}>
        {/* Vehicle Selector */}
        {vehicles.length > 1 && (
          <View style={styles.vehicleSelector}>
            {vehicles.map(vehicle => (
              <TouchableOpacity
                key={vehicle.id}
                style={[
                  styles.vehicleOption,
                  selectedVehicleId === vehicle.id && styles.vehicleOptionActive
                ]}
                onPress={() => setSelectedVehicleId(vehicle.id)}
              >
                <Text style={[
                  styles.vehicleOptionText,
                  selectedVehicleId === vehicle.id && styles.vehicleOptionTextActive
                ]}>
                  {vehicle.plate}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Wallet Balance */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Current Balance</Text>
          <Text style={{ 
            fontSize: 36, 
            fontWeight: 'bold', 
            color: '#3b82f6', 
            textAlign: 'center',
            marginVertical: 16
          }}>
            ₹{selectedVehicle?.wallet_balance.toFixed(2)}
          </Text>
          <Text style={{ textAlign: 'center', color: '#6b7280', marginBottom: 16 }}>
            {selectedVehicle?.name} ({selectedVehicle?.plate})
          </Text>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => setShowAddFunds(true)}
          >
            <Text style={styles.buttonText}>💰 Add Funds</Text>
          </TouchableOpacity>
        </View>

        {/* Monthly Stats */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>This Month</Text>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Total Spent</Text>
            <Text style={[styles.statValue, { color: '#ef4444' }]}>₹3,760</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Eco Savings</Text>
            <Text style={[styles.statValue, { color: '#10b981' }]}>₹245</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Transactions</Text>
            <Text style={styles.statValue}>{vehicleTransactions.length}</Text>
          </View>
        </View>

        {/* Transaction History */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent Transactions</Text>
          {vehicleTransactions.length > 0 ? (
            vehicleTransactions.map(transaction => (
              <View key={transaction.id} style={styles.transactionItem}>
                <View style={styles.transactionLeft}>
                  <Text style={styles.transactionType}>{transaction.type}</Text>
                  <Text style={styles.transactionLocation}>{transaction.location}</Text>
                  <Text style={[styles.transactionLocation, { fontSize: 12 }]}>
                    {transaction.date}
                  </Text>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  transaction.type === 'topup' 
                    ? styles.transactionAmountPositive 
                    : styles.transactionAmountNegative
                ]}>
                  {transaction.type === 'topup' ? '+' : '-'}₹{transaction.amount}
                </Text>
              </View>
            ))
          ) : (
            <Text style={{ textAlign: 'center', color: '#6b7280', padding: 16 }}>
              No transactions for this vehicle
            </Text>
          )}
        </View>

        {/* Quick Pay */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Pay</Text>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🛣️</Text>
            <Text style={styles.quickActionText}>Pay Toll</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🅿️</Text>
            <Text style={styles.quickActionText}>Pay Parking</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>⛽</Text>
            <Text style={styles.quickActionText}>Fuel Payment</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Add Funds Modal */}
      <Modal visible={showAddFunds} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Funds</Text>
            <Text style={styles.modalText}>Select amount to add to your wallet</Text>
            
            {[500, 1000, 2000, 5000].map(amount => (
              <TouchableOpacity
                key={amount}
                style={[styles.button, { marginVertical: 4 }]}
                onPress={() => handleAddFunds(amount)}
              >
                <Text style={styles.buttonText}>₹{amount}</Text>
              </TouchableOpacity>
            ))}
            
            <TouchableOpacity
              style={[styles.button, { backgroundColor: '#6b7280', marginTop: 16 }]}
              onPress={() => setShowAddFunds(false)}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// Safety Screen Component
const SafetyScreen = () => {
  const [vehicles, setVehicles] = useState(mockData.vehicles);
  const [selectedVehicleId, setSelectedVehicleId] = useState(1);

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);

  const safetyMetrics = [
    { name: 'Smooth Braking', score: 92, trend: 'up' },
    { name: 'Speed Control', score: 85, trend: 'stable' },
    { name: 'Cornering', score: 89, trend: 'up' },
    { name: 'Acceleration', score: 87, trend: 'down' }
  ];

  const drivingEvents = [
    { type: 'Harsh Braking', location: 'Janpath Rd', time: '10:12 AM', impact: -1 },
    { type: 'Speeding', location: 'NH-16', time: '9:45 AM', impact: -2 },
    { type: 'Smooth Driving', location: 'Cuttack-Puri Rd', time: 'Yesterday', impact: +1 }
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Driver Safety</Text>
      </View>
      
      <ScrollView style={styles.content}>
        {/* Vehicle Selector */}
        {vehicles.length > 1 && (
          <View style={styles.vehicleSelector}>
            {vehicles.map(vehicle => (
              <TouchableOpacity
                key={vehicle.id}
                style={[
                  styles.vehicleOption,
                  selectedVehicleId === vehicle.id && styles.vehicleOptionActive
                ]}
                onPress={() => setSelectedVehicleId(vehicle.id)}
              >
                <Text style={[
                  styles.vehicleOptionText,
                  selectedVehicleId === vehicle.id && styles.vehicleOptionTextActive
                ]}>
                  {vehicle.plate}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Safety Score */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Overall Safety Score</Text>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreText}>{selectedVehicle?.driver_score}</Text>
          </View>
          <Text style={{ textAlign: 'center', color: '#10b981', fontWeight: 'bold' }}>
            Excellent Driver
          </Text>
          <Text style={{ textAlign: 'center', color: '#6b7280', marginTop: 4 }}>
            20% insurance discount eligible
          </Text>
          
          <View style={[styles.card, { backgroundColor: '#f0fdf4', marginTop: 16 }]}>
            <Text style={{ textAlign: 'center', fontWeight: 'bold', color: '#15803d' }}>
              Potential Savings
            </Text>
            <Text style={{ 
              textAlign: 'center', 
              fontSize: 24, 
              fontWeight: 'bold', 
              color: '#15803d',
              marginTop: 4
            }}>
              ₹2,400/year
            </Text>
          </View>
        </View>

        {/* Safety Metrics */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Safety Metrics</Text>
          {safetyMetrics.map((metric, index) => (
            <View key={index} style={styles.statRow}>
              <Text style={styles.statLabel}>{metric.name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.statValue}>{metric.score}</Text>
                <Text style={{ 
                  marginLeft: 8, 
                  color: metric.trend === 'up' ? '#10b981' : 
                         metric.trend === 'down' ? '#ef4444' : '#6b7280'
                }}>
                  {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Driving Events */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent Driving Events</Text>
          {drivingEvents.map((event, index) => (
            <View key={index} style={[
              styles.alertItem,
              event.impact > 0 ? { backgroundColor: '#f0fdf4' } : { backgroundColor: '#fef2f2' }
            ]}>
              <Text style={styles.alertIcon}>
                {event.impact > 0 ? '😊' : '⚠️'}
              </Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.alertText, { fontWeight: 'bold' }]}>
                  {event.type}
                </Text>
                <Text style={[styles.alertText, { fontSize: 12, color: '#6b7280' }]}>
                  {event.location} • {event.time}
                </Text>
              </View>
              <Text style={{
                fontWeight: 'bold',
                color: event.impact > 0 ? '#10b981' : '#ef4444'
              }}>
                {event.impact > 0 ? '+' : ''}{event.impact}
              </Text>
            </View>
          ))}
        </View>

        {/* Emergency Contacts */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Emergency Contacts</Text>
          <TouchableOpacity 
            style={[styles.quickAction, { backgroundColor: '#fef2f2' }]}
            onPress={() => Linking.openURL('tel:112')}
          >
            <Text style={styles.quickActionIcon}>🆘</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.quickActionText, { fontWeight: 'bold', color: '#dc2626' }]}>
                Emergency Services
              </Text>
              <Text style={[styles.quickActionText, { fontSize: 14, color: '#dc2626' }]}>
                Call 112
              </Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.quickAction, { backgroundColor: '#eff6ff' }]}>
            <Text style={styles.quickActionIcon}>🚑</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.quickActionText, { fontWeight: 'bold', color: '#2563eb' }]}>
                Roadside Assistance
              </Text>
              <Text style={[styles.quickActionText, { fontSize: 14, color: '#2563eb' }]}>
                24/7 Support
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Insurance Benefits */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Insurance Benefits</Text>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Current Discount</Text>
            <Text style={[styles.statValue, { color: '#10b981' }]}>20%</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Annual Savings</Text>
            <Text style={[styles.statValue, { color: '#10b981' }]}>₹2,400</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Next Tier (25%)</Text>
            <Text style={styles.statValue}>7 points to go</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Profile Screen Component
const ProfileScreen = ({ user, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState('+91 98765 43210');

  const handleSave = () => {
    if (isEditing) {
      Alert.alert('Success', 'Profile updated successfully!');
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: onLogout, style: 'destructive' }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile Settings</Text>
      </View>
      
      <ScrollView style={styles.content}>
        {/* Profile Info */}
        <View style={styles.card}>
          <View style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: '#3b82f6',
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            marginBottom: 16
          }}>
            <Text style={{ color: 'white', fontSize: 32, fontWeight: 'bold' }}>
              {user.name.charAt(0)}
            </Text>
          </View>
          <Text style={{ textAlign: 'center', fontSize: 20, fontWeight: 'bold', marginBottom: 4 }}>
            {name}
          </Text>
          <Text style={{ textAlign: 'center', color: '#6b7280' }}>
            {user.email}
          </Text>
        </View>

        {/* Account Information */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Information</Text>
          
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 4, color: '#374151' }}>
            Full Name
          </Text>
          <TextInput
            style={[styles.input, !isEditing && { backgroundColor: '#f9fafb', color: '#6b7280' }]}
            value={name}
            onChangeText={setName}
            editable={isEditing}
          />
          
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 4, color: '#374151' }}>
            Email
          </Text>
          <TextInput
            style={[styles.input, { backgroundColor: '#f9fafb', color: '#6b7280' }]}
            value={user.email}
            editable={false}
          />
          <Text style={{ fontSize: 12, color: '#6b7280', marginBottom: 16 }}>
            Email cannot be changed for security reasons
          </Text>
          
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 4, color: '#374151' }}>
            Phone
          </Text>
          <TextInput
            style={[styles.input, !isEditing && { backgroundColor: '#f9fafb', color: '#6b7280' }]}
            value={phone}
            onChangeText={setPhone}
            editable={isEditing}
          />
          
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </Text>
          </TouchableOpacity>
          
          {isEditing && (
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: '#6b7280' }]}
              onPress={() => {
                setIsEditing(false);
                setName(user.name);
                setPhone('+91 98765 43210');
              }}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* App Settings */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>App Settings</Text>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🔔</Text>
            <Text style={styles.quickActionText}>Notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🌙</Text>
            <Text style={styles.quickActionText}>Dark Mode</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🔒</Text>
            <Text style={styles.quickActionText}>Privacy Settings</Text>
          </TouchableOpacity>
        </View>

        {/* Support */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Support</Text>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>❓</Text>
            <Text style={styles.quickActionText}>Help & FAQ</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>📞</Text>
            <Text style={styles.quickActionText}>Contact Support</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>⭐</Text>
            <Text style={styles.quickActionText}>Rate App</Text>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#ef4444', marginBottom: 32 }]}
          onPress={handleLogout}
        >
          <Text style={styles.buttonText}>🚪 Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

// Tab Navigator Component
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
          return <Text style={[styles.tabIcon, { color }]}>{iconName}</Text>;
        },
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          paddingBottom: Platform.OS === 'ios' ? 20 : 5,
          paddingTop: 5,
          height: Platform.OS === 'ios' ? 85 : 60
        },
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
const App = () => {
  const [appStatus, setAppStatus] = useState('loading');
  const [user, setUser] = useState(null);
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  useEffect(() => {
    initializeApp();
    
    // Handle app state changes
    const handleAppStateChange = (nextAppState) => {
      if (nextAppState === 'active') {
        // App came to foreground
        console.log('App is now active');
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    
    // Handle back button on Android
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (appStatus === 'ready') {
        Alert.alert(
          'Exit App',
          'Are you sure you want to exit?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Exit', onPress: () => BackHandler.exitApp() }
          ]
        );
        return true;
      }
      return false;
    });

    return () => {
      subscription?.remove();
      backHandler.remove();
    };
  }, [appStatus]);

  const initializeApp = async () => {
    try {
      // Check for existing user session
      const savedUser = await AsyncStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      
      // Request permissions
      const permissions = await requestPermissions();
      setPermissionsGranted(permissions);
      
      // Set app status
      setAppStatus(savedUser ? 'ready' : 'auth');
    } catch (error) {
      console.error('App initialization error:', error);
      setAppStatus('auth');
    }
  };

  const handleLogin = async (userData) => {
    setUser(userData);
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

  if (appStatus === 'loading') {
    return (
      <SafeAreaView style={[styles.safeArea, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>
          🚗 Smart Transport
        </Text>
        <Text style={{ color: '#6b7280' }}>Loading...</Text>
      </SafeAreaView>
    );
  }

  if (appStatus === 'auth') {
    return <AuthScreen onLogin={handleLogin} />;
  }

  return (
    <NavigationContainer>
      <UserTabNavigator user={user} onLogout={handleLogout} />
    </NavigationContainer>
  );
};

export default App;
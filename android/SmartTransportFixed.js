import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput,
  Alert, StatusBar, SafeAreaView, Platform, PermissionsAndroid,
  BackHandler, AppState, Linking, RefreshControl, Modal
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Geolocation from 'react-native-geolocation-service';

const Tab = createBottomTabNavigator();

// API Configuration with fallback
const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:5000/api' : 'http://localhost:5000/api';

// Mock Data
const mockData = {
  user: { id: 1, name: 'Anjali Sharma', email: 'anjali@example.com', role: 'user' },
  vehicles: [
    { id: 1, name: 'Tata Nexon EV', plate: 'OD 02 AB 1234', type: 'EV', driver_score: 88, wallet_balance: 1250.75, battery: 82 },
    { id: 2, name: 'Hyundai Creta', plate: 'OD 01 C 5678', type: 'ICE', driver_score: 76, wallet_balance: 875.50, battery: null }
  ],
  transactions: [
    { id: 1, type: 'toll', amount: 65, location: 'NH-16, Bhubaneswar', date: '2024-01-07 10:15 AM', vehicle_id: 1 },
    { id: 2, type: 'topup', amount: 500, location: 'Online Payment', date: '2024-01-06 08:00 PM', vehicle_id: 1 }
  ]
};

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  safeArea: { flex: 1, backgroundColor: '#f8fafc' },
  header: { backgroundColor: '#3b82f6', paddingVertical: 20, paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 50 : 20 },
  headerTitle: { color: 'white', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  content: { flex: 1, padding: 16 },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1f2937' },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  statLabel: { fontSize: 14, color: '#6b7280' },
  statValue: { fontSize: 16, fontWeight: 'bold', color: '#1f2937' },
  button: { backgroundColor: '#3b82f6', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center', marginVertical: 8 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16, marginBottom: 16, backgroundColor: 'white' },
  authContainer: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f8fafc' },
  authTitle: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 32, color: '#1f2937' },
  tabIcon: { fontSize: 24, textAlign: 'center' },
  scoreCircle: { width: 120, height: 120, borderRadius: 60, borderWidth: 8, borderColor: '#10b981', justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginVertical: 16 },
  scoreText: { fontSize: 32, fontWeight: 'bold', color: '#10b981' },
  quickAction: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#f9fafb', borderRadius: 8, marginBottom: 8 },
  quickActionIcon: { fontSize: 20, marginRight: 12 },
  quickActionText: { fontSize: 16, color: '#1f2937' }
});

// Permission Handler
const requestPermissions = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
      ]);
      return Object.values(granted).every(permission => permission === PermissionsAndroid.RESULTS.GRANTED);
    } catch (err) {
      console.warn(err);
      return false;
    }
  }
  return true;
};

// Auth Screen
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
      // Demo credentials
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

// Dashboard Screen
const DashboardScreen = ({ user }) => {
  const [vehicles] = useState(mockData.vehicles);
  const [selectedVehicleId, setSelectedVehicleId] = useState(1);
  const [liveData, setLiveData] = useState({ speed: 0, battery: 82, distance: 0 });
  const [refreshing, setRefreshing] = useState(false);

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        speed: Math.max(0, prev.speed + Math.floor(Math.random() * 21) - 10),
        battery: Math.max(10, prev.battery - 0.1),
        distance: prev.distance + 0.1
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Good Morning, {user.name.split(' ')[0]}!</Text>
      </View>
      
      <ScrollView 
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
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

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Driver Safety Score</Text>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreText}>{selectedVehicle?.driver_score}</Text>
          </View>
          <Text style={{ textAlign: 'center', color: '#10b981', fontWeight: 'bold' }}>
            Excellent Driver
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Wallet Balance</Text>
          <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#3b82f6', textAlign: 'center', marginVertical: 16 }}>
            ₹{selectedVehicle?.wallet_balance.toFixed(2)}
          </Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Add Funds</Text>
          </TouchableOpacity>
        </View>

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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Map Screen
const MapScreen = () => (
  <SafeAreaView style={styles.safeArea}>
    <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Live Map & Navigation</Text>
    </View>
    <View style={[styles.content, { justifyContent: 'center', alignItems: 'center' }]}>
      <Text style={{ fontSize: 18, color: '#6b7280' }}>🗺️ Interactive Map Coming Soon</Text>
    </View>
  </SafeAreaView>
);

// Wallet Screen
const WalletScreen = () => (
  <SafeAreaView style={styles.safeArea}>
    <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Digital Wallet</Text>
    </View>
    <View style={[styles.content, { justifyContent: 'center', alignItems: 'center' }]}>
      <Text style={{ fontSize: 18, color: '#6b7280' }}>💰 Wallet Features Coming Soon</Text>
    </View>
  </SafeAreaView>
);

// Profile Screen
const ProfileScreen = ({ user, onLogout }) => {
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
        <Text style={styles.headerTitle}>Profile</Text>
      </View>
      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{user.name}</Text>
          <Text style={{ color: '#6b7280' }}>{user.email}</Text>
        </View>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#ef4444' }]} onPress={handleLogout}>
          <Text style={styles.buttonText}>🚪 Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

// Tab Navigator
const UserTabNavigator = ({ user, onLogout }) => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ color }) => {
        const icons = { Dashboard: '🏠', Map: '🗺️', Wallet: '💰', Profile: '👤' };
        return <Text style={[styles.tabIcon, { color }]}>{icons[route.name]}</Text>;
      },
      tabBarActiveTintColor: '#3b82f6',
      tabBarInactiveTintColor: '#6b7280',
      headerShown: false
    })}
  >
    <Tab.Screen name="Dashboard">{() => <DashboardScreen user={user} />}</Tab.Screen>
    <Tab.Screen name="Map" component={MapScreen} />
    <Tab.Screen name="Wallet" component={WalletScreen} />
    <Tab.Screen name="Profile">{() => <ProfileScreen user={user} onLogout={onLogout} />}</Tab.Screen>
  </Tab.Navigator>
);

// Main App
const App = () => {
  const [appStatus, setAppStatus] = useState('loading');
  const [user, setUser] = useState(null);

  useEffect(() => {
    initializeApp();
    
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (appStatus === 'ready') {
        Alert.alert('Exit App', 'Are you sure you want to exit?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Exit', onPress: () => BackHandler.exitApp() }
        ]);
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [appStatus]);

  const initializeApp = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        setAppStatus('ready');
      } else {
        setAppStatus('auth');
      }
      
      await requestPermissions();
    } catch (error) {
      console.error('App initialization error:', error);
      setAppStatus('auth');
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setAppStatus('ready');
  };

  const handleLogout = async () => {
    try {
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
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>🚗 Smart Transport</Text>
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
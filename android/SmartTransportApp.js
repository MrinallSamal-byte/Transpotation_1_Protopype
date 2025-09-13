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
import axios from 'axios';

const { width, height } = Dimensions.get('window');
const Tab = createBottomTabNavigator();

// API Configuration
const API_BASE_URL = 'http://10.0.2.2:5000/api'; // Android emulator localhost
const API_BASE_URL_DEVICE = 'http://192.168.1.100:5000/api'; // Replace with your actual IP

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = null;
  }

  async setToken(token) {
    this.token = token;
  }

  async getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    return headers;
  }

  async login(email, password) {
    try {
      const response = await axios.post(`${this.baseURL}/login`, { email, password });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async signup(name, email, password) {
    try {
      const response = await axios.post(`${this.baseURL}/signup`, { name, email, password });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getDashboard() {
    try {
      const headers = await this.getHeaders();
      const response = await axios.get(`${this.baseURL}/user/dashboard`, { headers });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getTransactions(vehicleId) {
    try {
      const headers = await this.getHeaders();
      const response = await axios.get(`${this.baseURL}/transactions/${vehicleId}`, { headers });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateProfile(data) {
    try {
      const headers = await this.getHeaders();
      const response = await axios.put(`${this.baseURL}/user/profile`, data, { headers });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

const api = new ApiService();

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
    { id: 1, type: 'toll', amount: -65, location: 'NH-16, Bhubaneswar', created_at: '2024-01-07T10:15:00Z', vehicle_id: 1 },
    { id: 2, type: 'topup', amount: 500, location: 'Online Payment', created_at: '2024-01-06T20:00:00Z', vehicle_id: 1 },
    { id: 3, type: 'toll', amount: -40, location: 'Puri-Konark Marine Drive', created_at: '2024-01-05T13:20:00Z', vehicle_id: 1 },
    { id: 4, type: 'toll', amount: -55, location: 'Cuttack Ring Road', created_at: '2024-01-07T09:30:00Z', vehicle_id: 2 },
    { id: 5, type: 'topup', amount: 300, location: 'Online Payment', created_at: '2024-01-06T19:15:00Z', vehicle_id: 2 }
  ],
  incidents: [
    { id: 1, type: 'Traffic Alert', message: 'Heavy traffic on NH-16 - 15 min delay expected', severity: 'medium' },
    { id: 2, type: 'Charging Station', message: 'Fast charger available 2.1 km ahead', severity: 'low' }
  ],
  chargingStations: [
    { id: 1, name: 'Tata Power Charging', location: 'KIIT Square', available: 3, total: 5, type: 'Fast', distance: '1.2 km' },
    { id: 2, name: 'ChargeZone', location: 'Esplanade One Mall', available: 1, total: 4, type: 'Standard', distance: '3.5 km' },
    { id: 3, name: 'Ather Grid', location: 'Patia', available: 2, total: 3, type: 'Fast', distance: '2.8 km' }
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
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  errorText: {
    color: '#ef4444',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8
  }
});

// Permission Handler
const requestPermissions = async () => {
  try {
    if (Platform.OS === 'android') {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION
      ];

      const granted = await PermissionsAndroid.requestMultiple(permissions);
      
      return Object.values(granted).every(permission => 
        permission === PermissionsAndroid.RESULTS.GRANTED
      );
    }
    return true;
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
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');

  const handleAuth = async () => {
    if (!email || !password || (isSignup && !name)) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      let response;
      if (isSignup) {
        response = await api.signup(name, email, password);
      } else {
        response = await api.login(email, password);
      }
      
      await AsyncStorage.setItem('token', response.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.user));
      await api.setToken(response.token);
      onLogin(response.user);
    } catch (error) {
      console.log('API unavailable, using demo mode');
      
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <View style={styles.authContainer}>
        <Text style={styles.authTitle}>🚗 Smart Transport</Text>
        
        {isSignup && (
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
          onPress={handleAuth}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Processing...' : (isSignup ? 'Sign Up' : 'Login')}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          onPress={() => setIsSignup(!isSignup)}
          style={{ marginTop: 16 }}
        >
          <Text style={{ textAlign: 'center', color: '#3b82f6' }}>
            {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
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

export default AuthScreen;
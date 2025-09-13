import React, { useState, useEffect, createContext, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  ScrollView, StatusBar, SafeAreaView, Dimensions,
  RefreshControl, ActivityIndicator, Switch
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const { width, height } = Dimensions.get('window');
const Tab = createBottomTabNavigator();

// API Configuration
const API_BASE = 'http://10.0.2.2:5000/api';
const api = axios.create({ baseURL: API_BASE });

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
const mockTransactions = [
  { id: 1, type: 'Toll', location: 'NH-16, Bhubaneswar', amount: -65.00, date: '2025-09-07 10:15 AM' },
  { id: 2, type: 'Top-up', location: 'Online Payment', amount: 500.00, date: '2025-09-06 08:00 PM' },
  { id: 3, type: 'Toll', location: 'Puri-Konark Marine Drive', amount: -40.00, date: '2025-09-05 01:20 PM' },
  { id: 4, type: 'Toll', location: 'Cuttack Ring Road', amount: -55.00, date: '2025-09-07 09:30 AM' },
  { id: 5, type: 'Top-up', location: 'Online Payment', amount: 300.00, date: '2025-09-06 07:15 PM' },
];

// Components
const ErrorToast = ({ error, onClose }) => {
  if (!error) return null;
  const bgColor = error.type === 'success' ? '#10B981' : error.type === 'warning' ? '#F59E0B' : '#EF4444';
  return (
    <View style={[styles.errorToast, { backgroundColor: bgColor }]}>
      <Text style={styles.errorText}>{error.message}</Text>
      <TouchableOpacity onPress={onClose} style={styles.errorClose}>
        <Text style={styles.errorCloseText}>×</Text>
      </TouchableOpacity>
    </View>
  );
};

const LoadingSpinner = ({ size = 'small' }) => (
  <ActivityIndicator size={size} color="#3B82F6" />
);

// Auth Screen
const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('anjali@example.com');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { showError } = useError();

  const handleAuth = async () => {
    setLoading(true);
    try {
      if (email === 'admin@example.com' && password === 'admin123') {
        const demoAdmin = { id: 1, name: 'Admin User', email, role: 'admin' };
        await AsyncStorage.setItem('user', JSON.stringify(demoAdmin));
        onLogin(demoAdmin);
      } else if (email === 'anjali@example.com' && password === 'password123') {
        const demoUser = { id: 2, name: 'Anjali Sharma', email, role: 'user' };
        await AsyncStorage.setItem('user', JSON.stringify(demoUser));
        onLogin(demoUser);
      } else {
        showError('Invalid credentials');
      }
    } catch (error) {
      showError('Authentication failed');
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
          placeholder="Email (anjali@example.com or admin@example.com)"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Password (password123 or admin123)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={handleAuth}
          disabled={loading}
        >
          {loading ? <LoadingSpinner /> : <Text style={styles.buttonText}>{isLogin ? 'Login' : 'Sign Up'}</Text>}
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

// Dashboard Screen
const DashboardScreen = ({ user }) => {
  const [stats, setStats] = useState({
    speed: 68, distance: 128.5, battery: 85, driverScore: 88, walletBalance: 1250.75, todayTrips: 3
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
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
    setTimeout(() => setRefreshing(false), 1000);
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
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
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
      </ScrollView>
    </SafeAreaView>
  );
};

// Fixed Wallet Screen
const WalletScreen = ({ user }) => {
  const [walletBalance, setWalletBalance] = useState(1250.75);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [autoTopup, setAutoTopup] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  
  const filters = [
    { id: 'all', name: 'All' },
    { id: 'toll', name: 'Tolls' },
    { id: 'topup', name: 'Top-ups' }
  ];
  
  const monthlySpending = [
    { category: 'Tolls', amount: 2450, percentage: 65, color: '#3B82F6' },
    { category: 'Parking', amount: 890, percentage: 24, color: '#10B981' },
    { category: 'Fines', amount: 420, percentage: 11, color: '#EF4444' }
  ];
  
  const filteredTransactions = mockTransactions.filter(t => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'toll') return t.type === 'Toll';
    if (selectedFilter === 'topup') return t.type === 'Top-up';
    return true;
  });

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView 
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.walletHeader}>
          <Text style={styles.pageTitle}>Digital Wallet</Text>
          <View style={styles.filterButtons}>
            {filters.map(filter => (
              <TouchableOpacity 
                key={filter.id}
                style={[styles.filterButton, selectedFilter === filter.id && styles.filterButtonActive]}
                onPress={() => setSelectedFilter(filter.id)}
              >
                <Text style={[styles.filterButtonText, selectedFilter === filter.id && styles.filterButtonTextActive]}>
                  {filter.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.balanceCard}>
          <Text style={styles.balanceTitle}>Current Balance</Text>
          <Text style={styles.balanceAmount}>₹{walletBalance.toFixed(2)}</Text>
          <Text style={styles.balanceSubtitle}>Available for transactions</Text>
          <Text style={styles.vehicleInfo}>Tata Nexon EV (OD 02 AB 1234)</Text>
        </View>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statItemTitle}>This Month</Text>
            <Text style={[styles.statItemValue, { color: '#EF4444' }]}>₹3,760</Text>
            <Text style={styles.statItemLabel}>Total spent</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statItemTitle}>Savings</Text>
            <Text style={[styles.statItemValue, { color: '#10B981' }]}>₹245</Text>
            <Text style={styles.statItemLabel}>From eco driving</Text>
          </View>
        </View>
        
        <View style={styles.walletActions}>
          <Text style={styles.sectionTitle}>Wallet Actions</Text>
          <TouchableOpacity 
            style={styles.addFundsButton}
            onPress={() => setShowAddFunds(!showAddFunds)}
          >
            <Text style={styles.addFundsButtonText}>💰 Add Funds</Text>
          </TouchableOpacity>
          
          {showAddFunds && (
            <View style={styles.fundAmounts}>
              {[500, 1000, 2000, 5000].map(amount => (
                <TouchableOpacity key={amount} style={styles.amountButton}>
                  <Text style={styles.amountButtonText}>₹{amount}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          
          <View style={styles.autoTopupContainer}>
            <Text style={styles.autoTopupLabel}>Auto Top-up</Text>
            <Switch
              value={autoTopup}
              onValueChange={setAutoTopup}
              trackColor={{ false: '#D1D5DB', true: '#10B981' }}
              thumbColor={autoTopup ? '#FFFFFF' : '#F3F4F6'}
            />
          </View>
        </View>
        
        <View style={styles.transactionHistory}>
          <Text style={styles.sectionTitle}>Transaction History</Text>
          {filteredTransactions.map((transaction, i) => (
            <View key={i} style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <Text style={styles.transactionIcon}>
                  {transaction.type === 'Toll' ? '🚗' : transaction.type === 'Top-up' ? '💰' : '⚠️'}
                </Text>
                <View>
                  <Text style={styles.transactionType}>{transaction.type}</Text>
                  <Text style={styles.transactionLocation}>{transaction.location}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
              </View>
              <Text style={[
                styles.transactionAmount,
                { color: transaction.amount > 0 ? '#10B981' : '#EF4444' }
              ]}>
                {transaction.amount > 0 ? '+' : ''}₹{Math.abs(transaction.amount).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
        
        <View style={styles.monthlySpending}>
          <Text style={styles.sectionTitle}>Monthly Spending</Text>
          {monthlySpending.map((item, i) => (
            <View key={i} style={styles.spendingItem}>
              <View style={styles.spendingLeft}>
                <View style={[styles.spendingColor, { backgroundColor: item.color }]} />
                <Text style={styles.spendingCategory}>{item.category}</Text>
              </View>
              <View style={styles.spendingRight}>
                <View style={styles.spendingBar}>
                  <View 
                    style={[styles.spendingProgress, { 
                      width: `${item.percentage}%`, 
                      backgroundColor: item.color 
                    }]} 
                  />
                </View>
                <Text style={styles.spendingAmount}>₹{item.amount}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Simple Map Screen
const MapScreen = () => (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
    <ScrollView style={styles.scrollView}>
      <Text style={styles.pageTitle}>Live Map & Navigation</Text>
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapIcon}>🗺️</Text>
          <Text style={styles.mapTitle}>Interactive Map</Text>
          <Text style={styles.mapSubtitle}>Real-time vehicle tracking</Text>
        </View>
      </View>
    </ScrollView>
  </SafeAreaView>
);

// Simple Safety Screen
const SafetyScreen = () => (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
    <ScrollView style={styles.scrollView}>
      <Text style={styles.pageTitle}>Driver Safety</Text>
      <View style={styles.scoreCard}>
        <Text style={styles.scoreTitle}>Overall Safety Score</Text>
        <Text style={styles.scoreValue}>88</Text>
        <Text style={styles.scoreLabel}>Excellent Driver</Text>
      </View>
    </ScrollView>
  </SafeAreaView>
);

// Simple Profile Screen
const ProfileScreen = ({ user, onLogout }) => (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
    <ScrollView style={styles.scrollView}>
      <Text style={styles.pageTitle}>Profile Settings</Text>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
        </View>
        <Text style={styles.profileName}>{user.name}</Text>
        <Text style={styles.profileEmail}>{user.email}</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutButtonText}>🚪 Log Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  </SafeAreaView>
);

// Tab Navigator
const UserTabNavigator = ({ user, onLogout }) => (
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
      tabBarStyle: { backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingBottom: 5, paddingTop: 5, height: 60 },
      headerShown: false
    })}
  >
    <Tab.Screen name="Dashboard">{() => <DashboardScreen user={user} />}</Tab.Screen>
    <Tab.Screen name="Map" component={MapScreen} />
    <Tab.Screen name="Wallet">{() => <WalletScreen user={user} />}</Tab.Screen>
    <Tab.Screen name="Safety" component={SafetyScreen} />
    <Tab.Screen name="Profile">{() => <ProfileScreen user={user} onLogout={onLogout} />}</Tab.Screen>
  </Tab.Navigator>
);

// Main App
const App = () => {
  const [appStatus, setAppStatus] = useState('auth');
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setAppStatus('ready');
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
    setAppStatus('auth');
  };

  const renderApp = () => {
    switch(appStatus) {
      case 'auth': return <AuthScreen onLogin={handleLogin} />;
      case 'ready': return <UserTabNavigator user={user} onLogout={handleLogout} />;
      default: return <AuthScreen onLogin={handleLogin} />;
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

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  scrollView: { flex: 1, padding: 16 },
  
  // Auth
  authContainer: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 32, color: '#1F2937' },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, padding: 16, marginBottom: 16, fontSize: 16 },
  button: { backgroundColor: '#3B82F6', padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 16 },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  switchText: { textAlign: 'center', color: '#3B82F6', fontSize: 14 },
  
  // Dashboard
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 20 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  statCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, width: (width - 48) / 2, marginBottom: 12, borderLeftWidth: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  statHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  statIcon: { fontSize: 20, marginRight: 8 },
  statTitle: { fontSize: 12, color: '#6B7280', fontWeight: '500' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  todayActivity: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 12 },
  activityGrid: { flexDirection: 'row', justifyContent: 'space-around' },
  activityItem: { alignItems: 'center' },
  activityValue: { fontSize: 20, fontWeight: 'bold', color: '#3B82F6' },
  activityLabel: { fontSize: 12, color: '#6B7280', marginTop: 4 },
  
  // Wallet
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 16 },
  walletHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  filterButtons: { flexDirection: 'row', gap: 8 },
  filterButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, backgroundColor: '#E5E7EB' },
  filterButtonActive: { backgroundColor: '#3B82F6' },
  filterButtonText: { fontSize: 12, color: '#374151', fontWeight: '500' },
  filterButtonTextActive: { color: '#FFFFFF' },
  balanceCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  balanceTitle: { fontSize: 16, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 },
  balanceAmount: { fontSize: 36, fontWeight: 'bold', color: '#3B82F6', marginBottom: 8 },
  balanceSubtitle: { fontSize: 12, color: '#6B7280', marginBottom: 8 },
  vehicleInfo: { fontSize: 10, color: '#9CA3AF' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statItem: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, alignItems: 'center', width: (width - 48) / 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  statItemTitle: { fontSize: 14, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 },
  statItemValue: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  statItemLabel: { fontSize: 12, color: '#6B7280' },
  walletActions: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  addFundsButton: { backgroundColor: '#3B82F6', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  addFundsButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  fundAmounts: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 12 },
  amountButton: { backgroundColor: '#E5E7EB', padding: 8, borderRadius: 6, width: (width - 80) / 4, alignItems: 'center', marginBottom: 8 },
  amountButtonText: { fontSize: 12, color: '#374151', fontWeight: '500' },
  autoTopupContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F9FAFB', padding: 12, borderRadius: 8 },
  autoTopupLabel: { fontSize: 14, fontWeight: '500', color: '#1F2937' },
  transactionHistory: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  transactionItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  transactionLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  transactionIcon: { fontSize: 20, marginRight: 12 },
  transactionType: { fontSize: 14, fontWeight: '600', color: '#1F2937' },
  transactionLocation: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  transactionDate: { fontSize: 10, color: '#9CA3AF', marginTop: 2 },
  transactionAmount: { fontSize: 14, fontWeight: 'bold' },
  monthlySpending: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  spendingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  spendingLeft: { flexDirection: 'row', alignItems: 'center' },
  spendingColor: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  spendingCategory: { fontSize: 14, fontWeight: '500', color: '#1F2937' },
  spendingRight: { flexDirection: 'row', alignItems: 'center' },
  spendingBar: { width: 80, height: 6, backgroundColor: '#E5E7EB', borderRadius: 3, marginRight: 12 },
  spendingProgress: { height: 6, borderRadius: 3 },
  spendingAmount: { fontSize: 14, fontWeight: 'bold', color: '#1F2937', minWidth: 60, textAlign: 'right' },
  
  // Map
  mapContainer: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 16, height: 200, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  mapPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F9FF', borderRadius: 8 },
  mapIcon: { fontSize: 48, marginBottom: 8 },
  mapTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 4 },
  mapSubtitle: { fontSize: 14, color: '#6B7280' },
  
  // Safety
  scoreCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  scoreTitle: { fontSize: 16, fontWeight: 'bold', color: '#1F2937', marginBottom: 16 },
  scoreValue: { fontSize: 48, fontWeight: 'bold', color: '#10B981', marginBottom: 8 },
  scoreLabel: { fontSize: 14, fontWeight: '600', color: '#10B981' },
  
  // Profile
  profileCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF' },
  profileName: { fontSize: 20, fontWeight: 'bold', color: '#1F2937', marginBottom: 4 },
  profileEmail: { fontSize: 14, color: '#6B7280', marginBottom: 20 },
  logoutButton: { backgroundColor: '#EF4444', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  logoutButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  
  // Error Toast
  errorToast: { position: 'absolute', top: 50, left: 16, right: 16, padding: 16, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', zIndex: 1000 },
  errorText: { color: '#FFFFFF', fontSize: 14, fontWeight: '500', flex: 1 },
  errorClose: { marginLeft: 12, padding: 4 },
  errorCloseText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});

export default App;
import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, RefreshControl, Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './SmartTransportApp';

const DashboardScreen = ({ user, api, mockData }) => {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [liveData, setLiveData] = useState({
    speed: 0,
    battery: 82,
    distance: 0,
    todayTrips: 3,
    weeklyDistance: 456.2
  });
  const [refreshing, setRefreshing] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = await AsyncStorage.getItem('token');
      if (token) {
        await api.setToken(token);
      }
      
      const data = await api.getDashboard();
      setDashboardData(data);
      setVehicles(data.vehicles || []);
      
      if (data.vehicles && data.vehicles.length > 0 && !selectedVehicleId) {
        setSelectedVehicleId(data.vehicles[0].id);
      }
      
      setLiveData(prev => ({
        ...prev,
        todayTrips: data.stats?.todayTrips || 3,
        weeklyDistance: data.stats?.weeklyDistance || 456.2
      }));
    } catch (error) {
      console.log('Using offline data');
      setError('Using offline mode');
      setVehicles(mockData.vehicles);
      setSelectedVehicleId(mockData.vehicles[0].id);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    
    // Simulate live data updates
    const interval = setInterval(() => {
      setLiveData(prev => ({
        ...prev,
        speed: Math.max(0, prev.speed + Math.floor(Math.random() * 21) - 10),
        battery: Math.max(10, prev.battery - 0.1),
        distance: prev.distance + 0.1
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.safeArea}>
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
        {error && (
          <View style={[styles.card, { backgroundColor: '#fef3c7' }]}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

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
            <Text style={styles.scoreText}>{selectedVehicle?.driver_score || 88}</Text>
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
            ₹{selectedVehicle?.wallet_balance?.toFixed(2) || '1250.75'}
          </Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Add Funds</Text>
          </TouchableOpacity>
        </View>

        {/* Today's Activity */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today's Activity</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#3b82f6' }}>
                {liveData.todayTrips}
              </Text>
              <Text style={{ color: '#6b7280' }}>Trips</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#10b981' }}>
                ₹{(liveData.todayTrips * 45).toFixed(0)}
              </Text>
              <Text style={{ color: '#6b7280' }}>Tolls Paid</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#8b5cf6' }}>
                {liveData.weeklyDistance.toFixed(0)}
              </Text>
              <Text style={{ color: '#6b7280' }}>Weekly km</Text>
            </View>
          </View>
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
    </View>
  );
};

export default DashboardScreen;
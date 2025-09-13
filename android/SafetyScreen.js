import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Linking, Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './SmartTransportApp';

const SafetyScreen = ({ user, api, mockData }) => {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [driverScore, setDriverScore] = useState(88);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [showTips, setShowTips] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSafetyData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = await AsyncStorage.getItem('token');
      if (token) {
        await api.setToken(token);
      }
      
      const data = await api.getDashboard();
      setVehicles(data.vehicles || []);
      
      if (data.vehicles && data.vehicles.length > 0 && !selectedVehicleId) {
        setSelectedVehicleId(data.vehicles[0].id);
        setDriverScore(data.vehicles[0].driver_score);
      }
    } catch (error) {
      console.log('Using offline safety data');
      setError('Using offline mode');
      setVehicles(mockData.vehicles);
      setSelectedVehicleId(mockData.vehicles[0].id);
      setDriverScore(mockData.vehicles[0].driver_score);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSafetyData();
  }, []);

  useEffect(() => {
    if (selectedVehicleId && vehicles.length > 0) {
      const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);
      if (selectedVehicle) {
        setDriverScore(selectedVehicle.driver_score);
      }
    }
  }, [selectedVehicleId, vehicles]);

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);

  const periods = [
    { id: 'week', name: 'Week' },
    { id: 'month', name: 'Month' },
    { id: 'year', name: 'Year' }
  ];

  const safetyMetrics = [
    { name: 'Smooth Braking', score: 92, trend: 'up', icon: '🚗' },
    { name: 'Speed Control', score: 85, trend: 'stable', icon: '⚡' },
    { name: 'Cornering', score: 89, trend: 'up', icon: '🔄' },
    { name: 'Acceleration', score: 87, trend: 'down', icon: '🚀' }
  ];

  const drivingEvents = [
    { type: 'Harsh Braking', location: 'Janpath Rd', time: '10:12 AM', impact: -1, icon: '⚠️' },
    { type: 'Speeding', location: 'NH-16', time: '9:45 AM', details: '68km/h in a 60km/h zone', impact: -2, icon: '🚨' },
    { type: 'Smooth Driving', location: 'Cuttack-Puri Rd', time: 'Yesterday', details: 'Consistent speed and braking', impact: +1, icon: '😊' }
  ];

  const safetyTips = [
    { icon: '🚗', tip: 'Maintain 3-second following distance', priority: 'high' },
    { icon: '⚡', tip: 'Avoid sudden acceleration on wet roads', priority: 'medium' },
    { icon: '🔍', tip: 'Check blind spots before lane changes', priority: 'high' },
    { icon: '🌙', tip: 'Reduce speed during night driving', priority: 'low' }
  ];

  const achievements = [
    { name: 'Safe Driver', description: '30 days without incidents', earned: true, date: '2024-01-15', icon: '🏆' },
    { name: 'Eco Champion', description: 'Top 10% fuel efficiency', earned: true, date: '2024-01-10', icon: '🌱' },
    { name: 'Speed Master', description: '95% time within limits', earned: false, progress: 87, icon: '🎯' },
    { name: 'Night Owl', description: '50 safe night trips', earned: false, progress: 34, icon: '🌙' }
  ];

  const emergencyContacts = [
    { name: 'Emergency Services', number: '112', description: 'Police, Fire, Medical', icon: '🆘', color: '#ef4444' },
    { name: 'Roadside Assistance', number: '1800-XXX-XXXX', description: '24/7 Support', icon: '🚑', color: '#3b82f6' },
    { name: 'Nearest Hospital', number: '1800-XXX-YYYY', description: '1.5 km away', icon: '🏥', color: '#10b981' }
  ];

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading safety data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Driver Safety</Text>
      </View>
      
      <ScrollView style={styles.content}>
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
                  {vehicle.plate}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Period Selector */}
        <View style={styles.vehicleSelector}>
          {periods.map(period => (
            <TouchableOpacity
              key={period.id}
              style={[
                styles.vehicleOption,
                selectedPeriod === period.id && styles.vehicleOptionActive
              ]}
              onPress={() => setSelectedPeriod(period.id)}
            >
              <Text style={[
                styles.vehicleOptionText,
                selectedPeriod === period.id && styles.vehicleOptionTextActive
              ]}>
                {period.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Safety Score */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Overall Safety Score</Text>
          {selectedVehicle && (
            <Text style={{ textAlign: 'center', color: '#6b7280', marginBottom: 16 }}>
              {selectedVehicle.name} ({selectedVehicle.plate})
            </Text>
          )}
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreText}>{driverScore}</Text>
          </View>
          <Text style={{ textAlign: 'center', color: '#10b981', fontWeight: 'bold', marginBottom: 8 }}>
            Excellent Driver
          </Text>
          <Text style={{ textAlign: 'center', color: '#6b7280', marginBottom: 16 }}>
            20% insurance discount eligible
          </Text>
          
          <View style={[styles.card, { backgroundColor: '#f0fdf4', marginTop: 0 }]}>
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
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 20, marginRight: 8 }}>{metric.icon}</Text>
                <Text style={styles.statLabel}>{metric.name}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 60, backgroundColor: '#e5e7eb', borderRadius: 10, height: 8, marginRight: 8 }}>
                  <View 
                    style={{
                      width: `${metric.score}%`,
                      backgroundColor: metric.score >= 90 ? '#10b981' : metric.score >= 80 ? '#f59e0b' : '#ef4444',
                      height: 8,
                      borderRadius: 10
                    }}
                  />
                </View>
                <Text style={[styles.statValue, { width: 30 }]}>{metric.score}</Text>
                <Text style={{ 
                  color: metric.trend === 'up' ? '#10b981' : metric.trend === 'down' ? '#ef4444' : '#6b7280',
                  fontSize: 16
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
            <View 
              key={index}
              style={[
                styles.alertItem,
                event.impact > 0 ? { backgroundColor: '#f0fdf4' } : { backgroundColor: '#fef2f2' }
              ]}
            >
              <Text style={styles.alertIcon}>{event.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.alertText, { fontWeight: 'bold' }]}>
                  {event.type}
                </Text>
                <Text style={[styles.alertText, { fontSize: 12, color: '#6b7280' }]}>
                  {event.location} • {event.time}
                </Text>
                {event.details && (
                  <Text style={[styles.alertText, { fontSize: 12, color: '#6b7280' }]}>
                    {event.details}
                  </Text>
                )}
              </View>
              <Text style={{
                fontWeight: 'bold',
                color: event.impact > 0 ? '#10b981' : '#ef4444',
                fontSize: 16
              }}>
                {event.impact > 0 ? '+' : ''}{event.impact}
              </Text>
            </View>
          ))}
        </View>

        {/* Safety Achievements */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Safety Achievements</Text>
          {achievements.map((achievement, index) => (
            <View 
              key={index}
              style={[
                styles.alertItem,
                achievement.earned ? { backgroundColor: '#f0fdf4' } : { backgroundColor: '#f9fafb' }
              ]}
            >
              <Text style={styles.alertIcon}>{achievement.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.alertText, { fontWeight: 'bold' }]}>
                  {achievement.name}
                </Text>
                <Text style={[styles.alertText, { fontSize: 12, color: '#6b7280' }]}>
                  {achievement.description}
                </Text>
                {achievement.earned ? (
                  <Text style={[styles.alertText, { fontSize: 12, color: '#10b981' }]}>
                    Earned on {achievement.date}
                  </Text>
                ) : (
                  <View style={{ marginTop: 4 }}>
                    <Text style={[styles.alertText, { fontSize: 12, color: '#6b7280' }]}>
                      Progress: {achievement.progress}%
                    </Text>
                    <View style={{ width: '100%', backgroundColor: '#e5e7eb', borderRadius: 10, height: 4, marginTop: 2 }}>
                      <View 
                        style={{
                          width: `${achievement.progress}%`,
                          backgroundColor: '#3b82f6',
                          height: 4,
                          borderRadius: 10
                        }}
                      />
                    </View>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Safety Tips */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Safety Tips</Text>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => setShowTips(!showTips)}
          >
            <Text style={styles.buttonText}>
              {showTips ? 'Hide Tips' : 'Show Safety Tips'}
            </Text>
          </TouchableOpacity>
          
          {showTips && (
            <View style={{ marginTop: 16 }}>
              {safetyTips.map((tip, index) => (
                <View 
                  key={index}
                  style={[
                    styles.alertItem,
                    tip.priority === 'high' ? { backgroundColor: '#fef2f2' } :
                    tip.priority === 'medium' ? { backgroundColor: '#fef3c7' } :
                    { backgroundColor: '#dbeafe' }
                  ]}
                >
                  <Text style={styles.alertIcon}>{tip.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.alertText}>{tip.tip}</Text>
                    <Text style={[
                      styles.alertText, 
                      { 
                        fontSize: 12, 
                        fontWeight: 'bold',
                        color: tip.priority === 'high' ? '#dc2626' :
                               tip.priority === 'medium' ? '#d97706' : '#2563eb'
                      }
                    ]}>
                      {tip.priority.toUpperCase()} PRIORITY
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Emergency Contacts */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Emergency Contacts</Text>
          {emergencyContacts.map((contact, index) => (
            <TouchableOpacity 
              key={index}
              style={[styles.alertItem, { backgroundColor: `${contact.color}20` }]}
              onPress={() => {
                if (contact.number !== '1800-XXX-XXXX' && contact.number !== '1800-XXX-YYYY') {
                  Linking.openURL(`tel:${contact.number}`);
                } else {
                  Alert.alert('Demo Mode', 'This would call the emergency service in a real app');
                }
              }}
            >
              <Text style={styles.alertIcon}>{contact.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.alertText, { fontWeight: 'bold', color: contact.color }]}>
                  {contact.name}
                </Text>
                <Text style={[styles.alertText, { fontSize: 12, color: contact.color }]}>
                  {contact.description}
                </Text>
                <Text style={[styles.alertText, { fontSize: 12, color: '#6b7280' }]}>
                  {contact.number}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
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
          
          <View style={[styles.alertItem, { backgroundColor: '#f0f9ff', marginTop: 16 }]}>
            <Text style={styles.alertIcon}>💡</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.alertText, { fontWeight: 'bold', color: '#0369a1' }]}>
                Improve Your Score
              </Text>
              <Text style={[styles.alertText, { color: '#0369a1' }]}>
                Focus on smooth braking and speed control to reach the next tier
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SafetyScreen;
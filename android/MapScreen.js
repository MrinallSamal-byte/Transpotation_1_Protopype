import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Alert
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { styles } from './SmartTransportApp';

const MapScreen = ({ mockData }) => {
  const [location, setLocation] = useState(null);
  const [activeTrip, setActiveTrip] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState('fastest');
  const [showTraffic, setShowTraffic] = useState(true);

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

  const routes = [
    { id: 'fastest', name: 'Fastest Route', time: '28 min', distance: '15.2 km', tolls: '₹45' },
    { id: 'shortest', name: 'Shortest Route', time: '35 min', distance: '12.8 km', tolls: '₹30' },
    { id: 'eco', name: 'Eco Route', time: '32 min', distance: '14.1 km', tolls: '₹35' }
  ];

  const nearbyPOIs = [
    { name: 'Fuel Station', distance: '0.8 km', type: 'fuel', icon: '⛽' },
    { name: 'Rest Area', distance: '2.1 km', type: 'rest', icon: '🛏️' },
    { name: 'Hospital', distance: '1.5 km', type: 'hospital', icon: '🏥' },
    { name: 'Police Station', distance: '3.2 km', type: 'police', icon: '👮' }
  ];

  const trafficAlerts = [
    { type: 'Accident', message: 'NH-16 near Cuttack - 15 min delay', severity: 'high', icon: '🚨' },
    { type: 'Heavy Traffic', message: 'Janpath Road - Slow moving', severity: 'medium', icon: '⚠️' },
    { type: 'Road Work', message: 'Airport Road - Lane closure', severity: 'low', icon: '🚧' }
  ];

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live Map & Navigation</Text>
      </View>
      
      <ScrollView style={styles.content}>
        {/* Map Placeholder */}
        <View style={[styles.card, { height: 200, justifyContent: 'center', alignItems: 'center', backgroundColor: '#e5e7eb' }]}>
          <Text style={{ fontSize: 48, marginBottom: 8 }}>🗺️</Text>
          <Text style={{ fontSize: 18, fontWeight: 'bold', textAlign: 'center' }}>
            Interactive Map
          </Text>
          <Text style={{ fontSize: 14, color: '#6b7280', textAlign: 'center', marginTop: 4 }}>
            Real-time vehicle tracking
          </Text>
          {location && (
            <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 8 }}>
              Current: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
            </Text>
          )}
          {activeTrip && (
            <View style={{ position: 'absolute', top: 16, left: 16, backgroundColor: '#ef4444', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 }}>
              <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>🔴 Live Trip</Text>
            </View>
          )}
        </View>

        {/* Trip Control */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Trip Control</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
            <TouchableOpacity 
              onPress={() => setShowTraffic(!showTraffic)}
              style={[styles.button, { flex: 1, marginRight: 8, backgroundColor: showTraffic ? '#10b981' : '#6b7280' }]}
            >
              <Text style={styles.buttonText}>Traffic Layer</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.button, { flex: 1, marginLeft: 8, backgroundColor: activeTrip ? '#ef4444' : '#3b82f6' }]}
              onPress={() => setActiveTrip(!activeTrip)}
            >
              <Text style={styles.buttonText}>
                {activeTrip ? '🔴 End Trip' : '▶️ Start Trip'}
              </Text>
            </TouchableOpacity>
          </View>
          
          {activeTrip && (
            <View>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Current Speed</Text>
                <Text style={[styles.statValue, { color: '#3b82f6' }]}>65 km/h</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>ETA</Text>
                <Text style={[styles.statValue, { color: '#10b981' }]}>22 min</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Distance Remaining</Text>
                <Text style={styles.statValue}>12.3 km</Text>
              </View>
            </View>
          )}
        </View>

        {/* Route Options */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Route Options</Text>
          {routes.map(route => (
            <TouchableOpacity 
              key={route.id} 
              style={[
                styles.quickAction, 
                { backgroundColor: selectedRoute === route.id ? '#dbeafe' : '#f9fafb' }
              ]}
              onPress={() => setSelectedRoute(route.id)}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.quickActionText, { fontWeight: 'bold' }]}>
                  {route.name}
                </Text>
                <Text style={[styles.quickActionText, { fontSize: 14, color: '#6b7280' }]}>
                  {route.time} • {route.distance} • {route.tolls} tolls
                </Text>
              </View>
              {selectedRoute === route.id && (
                <Text style={{ color: '#3b82f6', fontSize: 18 }}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Charging Stations */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Nearby Charging Stations</Text>
          {mockData.chargingStations.map(station => (
            <View key={station.id} style={[styles.quickAction, { justifyContent: 'space-between' }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.quickActionText, { fontWeight: 'bold' }]}>
                  ⚡ {station.name}
                </Text>
                <Text style={[styles.quickActionText, { fontSize: 14, color: '#6b7280' }]}>
                  {station.location} • {station.distance}
                </Text>
                <Text style={[styles.quickActionText, { fontSize: 12, color: station.available > 0 ? '#10b981' : '#ef4444' }]}>
                  {station.available}/{station.total} available • {station.type} charging
                </Text>
              </View>
              <TouchableOpacity style={[styles.button, { backgroundColor: '#10b981', paddingVertical: 8, paddingHorizontal: 16 }]}>
                <Text style={[styles.buttonText, { fontSize: 14 }]}>Navigate</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Nearby Points */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Nearby Points of Interest</Text>
          {nearbyPOIs.map((poi, index) => (
            <View key={index} style={styles.statRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.quickActionIcon, { marginRight: 8 }]}>{poi.icon}</Text>
                <Text style={styles.statLabel}>{poi.name}</Text>
              </View>
              <Text style={styles.statValue}>{poi.distance}</Text>
            </View>
          ))}
        </View>

        {/* Live Traffic Alerts */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Live Traffic Alerts</Text>
          {trafficAlerts.map((alert, index) => (
            <View 
              key={index}
              style={[
                styles.alertItem,
                alert.severity === 'high' ? { backgroundColor: '#fef2f2' } :
                alert.severity === 'medium' ? { backgroundColor: '#fef3c7' } :
                { backgroundColor: '#dbeafe' }
              ]}
            >
              <Text style={styles.alertIcon}>{alert.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.alertText, { fontWeight: 'bold' }]}>{alert.type}</Text>
                <Text style={styles.alertText}>{alert.message}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Navigation Controls */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Navigation Controls</Text>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🎯</Text>
            <Text style={styles.quickActionText}>Set Destination</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>📍</Text>
            <Text style={styles.quickActionText}>Add Waypoint</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🔄</Text>
            <Text style={styles.quickActionText}>Recalculate Route</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>📢</Text>
            <Text style={styles.quickActionText}>Voice Navigation</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default MapScreen;
import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Alert, Modal
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './SmartTransportApp';

const WalletScreen = ({ user, api, mockData }) => {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const fetchWalletData = async () => {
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
      }
      
      // Get transactions for selected vehicle
      if (selectedVehicleId || data.vehicles[0]?.id) {
        const vehicleId = selectedVehicleId || data.vehicles[0].id;
        try {
          const transactionData = await api.getTransactions(vehicleId);
          setTransactions(transactionData);
        } catch (transError) {
          console.log('Using mock transactions');
          const mockTransactions = mockData.transactions.filter(t => t.vehicle_id === vehicleId);
          setTransactions(mockTransactions);
        }
      }
    } catch (error) {
      console.log('Using offline wallet data');
      setError('Using offline mode');
      setVehicles(mockData.vehicles);
      setSelectedVehicleId(mockData.vehicles[0].id);
      const mockTransactions = mockData.transactions.filter(t => t.vehicle_id === mockData.vehicles[0].id);
      setTransactions(mockTransactions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWalletData();
  }, []);

  useEffect(() => {
    if (selectedVehicleId) {
      // Fetch transactions for newly selected vehicle
      const fetchVehicleTransactions = async () => {
        try {
          const token = await AsyncStorage.getItem('token');
          if (token) {
            await api.setToken(token);
          }
          const transactionData = await api.getTransactions(selectedVehicleId);
          setTransactions(transactionData);
        } catch (error) {
          const mockTransactions = mockData.transactions.filter(t => t.vehicle_id === selectedVehicleId);
          setTransactions(mockTransactions);
        }
      };
      fetchVehicleTransactions();
    }
  }, [selectedVehicleId]);

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);

  const handleAddFunds = (amount) => {
    Alert.alert(
      'Add Funds',
      `Add ₹${amount} to your wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm', 
          onPress: () => {
            // Update wallet balance locally
            const updatedVehicles = vehicles.map(v => 
              v.id === selectedVehicleId 
                ? { ...v, wallet_balance: (parseFloat(v.wallet_balance) || 0) + amount }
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

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    } catch (error) {
      return dateString;
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading wallet...</Text>
      </View>
    );
  }

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Digital Wallet</Text>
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
            ₹{selectedVehicle?.wallet_balance?.toFixed(2) || '1250.75'}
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
            <Text style={styles.statValue}>{transactions.length}</Text>
          </View>
        </View>

        {/* Transaction Filters */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Filter Transactions</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {['all', 'toll', 'topup', 'parking', 'fine'].map(filter => {
              const isSelected = selectedFilter === filter;
              const filterCount = transactions.filter(t => {
                if (filter === 'all') return true;
                if (filter === 'topup') return t.type.toLowerCase() === 'topup' || t.type.toLowerCase() === 'top-up';
                return t.type.toLowerCase() === filter;
              }).length;
              
              return (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setSelectedFilter(filter)}
                  style={[
                    styles.filterButton,
                    isSelected && styles.filterButtonActive
                  ]}
                >
                  <Text style={[
                    styles.filterButtonText,
                    isSelected && styles.filterButtonTextActive
                  ]}>
                    {filter.charAt(0).toUpperCase() + filter.slice(1)} ({filterCount})
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Transaction History */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent Transactions</Text>
          {transactions.length > 0 ? (
            transactions.filter(t => {
              if (selectedFilter === 'all') return true;
              if (selectedFilter === 'topup') return t.type.toLowerCase() === 'topup' || t.type.toLowerCase() === 'top-up';
              return t.type.toLowerCase() === selectedFilter;
            }).map((transaction, index) => {
              const isPositive = transaction.type === 'topup' || transaction.type === 'Top-up';
              const amount = Math.abs(parseFloat(transaction.amount) || 0);
              return (
                <View key={transaction.id || index} style={styles.transactionItem}>
                  <View style={styles.transactionLeft}>
                    <Text style={styles.transactionType}>{transaction.type}</Text>
                    <Text style={styles.transactionLocation}>{transaction.location || 'Unknown Location'}</Text>
                    <Text style={[styles.transactionLocation, { fontSize: 12 }]}>
                      {formatDate(transaction.created_at)}
                    </Text>
                  </View>
                  <Text style={[
                    styles.transactionAmount,
                    isPositive ? styles.transactionAmountPositive : styles.transactionAmountNegative
                  ]}>
                    {isPositive ? '+' : '-'}₹{amount.toFixed(2)}
                  </Text>
                </View>
              );
            })
          ) : (
            <View style={{ alignItems: 'center', padding: 16 }}>
              <Text style={{ color: '#6b7280', marginBottom: 8 }}>
                No {selectedFilter === 'all' ? 'transactions' : `${selectedFilter} transactions`} found
              </Text>
              {selectedFilter !== 'all' && (
                <TouchableOpacity onPress={() => setSelectedFilter('all')}>
                  <Text style={{ color: '#3b82f6', fontSize: 14 }}>View all transactions</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        {/* Quick Pay */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Pay</Text>
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={() => Alert.alert('Pay Toll', 'Toll payment feature coming soon!')}
          >
            <Text style={styles.quickActionIcon}>🛣️</Text>
            <Text style={styles.quickActionText}>Pay Toll</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={() => Alert.alert('Pay Parking', 'Parking payment feature coming soon!')}
          >
            <Text style={styles.quickActionIcon}>🅿️</Text>
            <Text style={styles.quickActionText}>Pay Parking</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={() => Alert.alert('Fuel Payment', 'Fuel payment feature coming soon!')}
          >
            <Text style={styles.quickActionIcon}>⛽</Text>
            <Text style={styles.quickActionText}>Fuel Payment</Text>
          </TouchableOpacity>
        </View>

        {/* Rewards */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Rewards & Offers</Text>
          <View style={[styles.alertItem, { backgroundColor: '#f3e8ff' }]}>
            <Text style={styles.alertIcon}>🎉</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.alertText, { fontWeight: 'bold', color: '#7c3aed' }]}>
                Cashback Offer
              </Text>
              <Text style={[styles.alertText, { color: '#7c3aed' }]}>
                Get 5% back on next 5 toll payments
              </Text>
            </View>
          </View>
          <View style={[styles.alertItem, { backgroundColor: '#f0fdf4' }]}>
            <Text style={styles.alertIcon}>🌱</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.alertText, { fontWeight: 'bold', color: '#15803d' }]}>
                Eco Bonus
              </Text>
              <Text style={[styles.alertText, { color: '#15803d' }]}>
                Earned ₹45 this month from eco driving
              </Text>
            </View>
          </View>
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
    </View>
  );
};

export default WalletScreen;
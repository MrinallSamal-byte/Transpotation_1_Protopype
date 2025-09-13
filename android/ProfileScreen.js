import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './SmartTransportApp';

const ProfileScreen = ({ user, onLogout, api }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: '+91 98765 43210'
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleUpdateProfile = async () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    if (!formData.name.trim() || !formData.phone.trim()) {
      Alert.alert('Error', 'Name and phone are required');
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        await api.setToken(token);
      }
      
      await api.updateProfile({
        name: formData.name,
        phone: formData.phone
      });
      
      Alert.alert('Success', 'Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      console.log('Profile update failed, using local update');
      Alert.alert('Success', 'Profile updated locally!');
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email,
      phone: '+91 98765 43210'
    });
    setIsEditing(false);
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

  const appSettings = [
    { name: 'Notifications', icon: '🔔', description: 'Push notifications and alerts' },
    { name: 'Dark Mode', icon: '🌙', description: 'Switch to dark theme' },
    { name: 'Privacy Settings', icon: '🔒', description: 'Data and privacy controls' },
    { name: 'Language', icon: '🌐', description: 'Change app language' },
    { name: 'Auto Backup', icon: '☁️', description: 'Backup data to cloud' }
  ];

  const supportOptions = [
    { name: 'Help & FAQ', icon: '❓', description: 'Frequently asked questions' },
    { name: 'Contact Support', icon: '📞', description: '24/7 customer support' },
    { name: 'Rate App', icon: '⭐', description: 'Rate us on app store' },
    { name: 'Send Feedback', icon: '💬', description: 'Share your thoughts' },
    { name: 'Report Issue', icon: '🐛', description: 'Report bugs or problems' }
  ];

  const accountStats = [
    { label: 'Member Since', value: 'Jan 2024', icon: '📅' },
    { label: 'Total Trips', value: '156', icon: '🚗' },
    { label: 'Distance Traveled', value: '2,847 km', icon: '📍' },
    { label: 'Eco Score', value: '88/100', icon: '🌱' }
  ];

  return (
    <View style={styles.safeArea}>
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
              {formData.name.charAt(0)}
            </Text>
          </View>
          <Text style={{ textAlign: 'center', fontSize: 20, fontWeight: 'bold', marginBottom: 4 }}>
            {formData.name}
          </Text>
          <Text style={{ textAlign: 'center', color: '#6b7280' }}>
            {formData.email}
          </Text>
          <Text style={{ textAlign: 'center', color: '#6b7280', fontSize: 12, marginTop: 4 }}>
            {user.role === 'admin' ? 'Administrator' : 'Premium User'}
          </Text>
        </View>

        {/* Account Statistics */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Statistics</Text>
          {accountStats.map((stat, index) => (
            <View key={index} style={styles.statRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 20, marginRight: 12 }}>{stat.icon}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
            </View>
          ))}
        </View>

        {/* Account Information */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Information</Text>
          
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 4, color: '#374151' }}>
            Full Name
          </Text>
          <TextInput
            style={[styles.input, !isEditing && { backgroundColor: '#f9fafb', color: '#6b7280' }]}
            value={formData.name}
            onChangeText={(value) => handleInputChange('name', value)}
            editable={isEditing}
          />
          
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 4, color: '#374151' }}>
            Email
          </Text>
          <TextInput
            style={[styles.input, { backgroundColor: '#f9fafb', color: '#6b7280' }]}
            value={formData.email}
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
            value={formData.phone}
            onChangeText={(value) => handleInputChange('phone', value)}
            editable={isEditing}
            keyboardType="phone-pad"
          />
          
          <TouchableOpacity 
            style={[styles.button, loading && { opacity: 0.7 }]} 
            onPress={handleUpdateProfile}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Updating...' : (isEditing ? 'Save Changes' : 'Edit Profile')}
            </Text>
          </TouchableOpacity>
          
          {isEditing && (
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: '#6b7280' }]}
              onPress={handleCancel}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* App Settings */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>App Settings</Text>
          {appSettings.map((setting, index) => (
            <TouchableOpacity key={index} style={styles.quickAction}>
              <Text style={styles.quickActionIcon}>{setting.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.quickActionText}>{setting.name}</Text>
                <Text style={[styles.quickActionText, { fontSize: 12, color: '#6b7280' }]}>
                  {setting.description}
                </Text>
              </View>
              <Text style={{ color: '#6b7280', fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Support */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Support & Help</Text>
          {supportOptions.map((option, index) => (
            <TouchableOpacity key={index} style={styles.quickAction}>
              <Text style={styles.quickActionIcon}>{option.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.quickActionText}>{option.name}</Text>
                <Text style={[styles.quickActionText, { fontSize: 12, color: '#6b7280' }]}>
                  {option.description}
                </Text>
              </View>
              <Text style={{ color: '#6b7280', fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Privacy & Security */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Privacy & Security</Text>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🔐</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.quickActionText}>Change Password</Text>
              <Text style={[styles.quickActionText, { fontSize: 12, color: '#6b7280' }]}>
                Update your account password
              </Text>
            </View>
            <Text style={{ color: '#6b7280', fontSize: 18 }}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>🛡️</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.quickActionText}>Two-Factor Authentication</Text>
              <Text style={[styles.quickActionText, { fontSize: 12, color: '#6b7280' }]}>
                Add extra security to your account
              </Text>
            </View>
            <Text style={{ color: '#6b7280', fontSize: 18 }}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Text style={styles.quickActionIcon}>📱</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.quickActionText}>Trusted Devices</Text>
              <Text style={[styles.quickActionText, { fontSize: 12, color: '#6b7280' }]}>
                Manage your trusted devices
              </Text>
            </View>
            <Text style={{ color: '#6b7280', fontSize: 18 }}>›</Text>
          </TouchableOpacity>
        </View>

        {/* App Information */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>App Information</Text>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Version</Text>
            <Text style={styles.statValue}>1.0.0</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Build</Text>
            <Text style={styles.statValue}>2024.01.15</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Last Updated</Text>
            <Text style={styles.statValue}>Jan 15, 2024</Text>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#ef4444', marginBottom: 32 }]}
          onPress={handleLogout}
        >
          <Text style={styles.buttonText}>🚪 Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
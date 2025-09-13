// Safety Screen
const SafetyScreen = () => {
  const [driverScore, setDriverScore] = useState(88);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [showTips, setShowTips] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState(1);
  const [userVehicles, setUserVehicles] = useState(mockVehicles);

  const periods = [
    { id: 'week', name: 'Week' },
    { id: 'month', name: 'Month' },
    { id: 'year', name: 'Year' }
  ];

  const safetyMetrics = [
    { name: 'Smooth Braking', score: 92, trend: 'up' },
    { name: 'Speed Control', score: 85, trend: 'stable' },
    { name: 'Cornering', score: 89, trend: 'up' },
    { name: 'Acceleration', score: 87, trend: 'down' }
  ];

  const drivingEvents = [
    { type: 'Harsh Braking', location: 'Janpath Rd', time: '10:12 AM', scoreImpact: -1, positive: false },
    { type: 'Speeding', location: 'NH-16', time: '9:45 AM', details: '68km/h in a 60km/h zone', scoreImpact: -2, positive: false },
    { type: 'Smooth Driving', location: 'Cuttack-Puri Rd', time: 'Yesterday', details: 'Consistent speed and braking', scoreImpact: +1, positive: true },
  ];

  const safetyTips = [
    { icon: '🚗', tip: 'Maintain 3-second following distance', priority: 'high' },
    { icon: '⚡', tip: 'Avoid sudden acceleration on wet roads', priority: 'medium' },
    { icon: '🔍', tip: 'Check blind spots before lane changes', priority: 'high' },
    { icon: '🌙', tip: 'Reduce speed during night driving', priority: 'low' }
  ];

  const achievements = [
    { name: 'Safe Driver', description: '30 days without incidents', earned: true, date: '2024-01-15' },
    { name: 'Eco Champion', description: 'Top 10% fuel efficiency', earned: true, date: '2024-01-10' },
    { name: 'Speed Master', description: '95% time within limits', earned: false, progress: 87 },
    { name: 'Night Owl', description: '50 safe night trips', earned: false, progress: 34 }
  ];

  const selectedVehicle = userVehicles.find(v => v.id === selectedVehicleId);

  useEffect(() => {
    if (selectedVehicle) {
      setDriverScore(selectedVehicle.driver_score);
    }
  }, [selectedVehicleId, selectedVehicle]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView>
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={styles.header}>Driver Safety</Text>
            <View style={{ flexDirection: 'row' }}>
              {periods.map(period => (
                <TouchableOpacity
                  key={period.id}
                  onPress={() => setSelectedPeriod(period.id)}
                  style={{
                    backgroundColor: selectedPeriod === period.id ? '#3B82F6' : '#E5E7EB',
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 6,
                    marginLeft: 4,
                  }}
                >
                  <Text style={{
                    color: selectedPeriod === period.id ? '#FFFFFF' : '#374151',
                    fontSize: 12,
                    fontWeight: '600'
                  }}>
                    {period.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {userVehicles.length > 1 && (
            <View style={{ marginTop: 16 }}>
              <Text style={styles.text}>Select Vehicle:</Text>
              <View style={{ flexDirection: 'row', marginTop: 8 }}>
                {userVehicles.map(vehicle => (
                  <TouchableOpacity
                    key={vehicle.id}
                    onPress={() => setSelectedVehicleId(vehicle.id)}
                    style={{
                      backgroundColor: selectedVehicleId === vehicle.id ? '#3B82F6' : '#E5E7EB',
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 6,
                      marginRight: 8,
                    }}
                  >
                    <Text style={{
                      color: selectedVehicleId === vehicle.id ? '#FFFFFF' : '#374151',
                      fontSize: 12,
                      fontWeight: '600'
                    }}>
                      {vehicle.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </View>

        <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
          <View style={[styles.statCard, { flex: 2 }]}>
            <Text style={styles.subHeader}>Overall Safety Score</Text>
            {selectedVehicle && (
              <Text style={[styles.statLabel, { marginBottom: 16 }]}>
                {selectedVehicle.name} ({selectedVehicle.plate})
              </Text>
            )}
            
            <View style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              borderWidth: 8,
              borderColor: '#E5E7EB',
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
              marginBottom: 16,
              position: 'relative',
            }}>
              <View style={{
                position: 'absolute',
                width: 120,
                height: 120,
                borderRadius: 60,
                borderWidth: 8,
                borderColor: '#10B981',
                borderRightColor: 'transparent',
                borderBottomColor: 'transparent',
                transform: [{ rotate: `${(driverScore / 100) * 360 - 90}deg` }],
              }} />
              <Text style={[styles.statValue, { fontSize: 32, color: '#10B981' }]}>{driverScore}</Text>
            </View>
            
            <Text style={{ color: '#10B981', fontWeight: '600', textAlign: 'center', marginBottom: 8 }}>
              Excellent Driver
            </Text>
            <Text style={[styles.statLabel, { textAlign: 'center' }]}>
              20% insurance discount eligible
            </Text>
            
            <View style={{
              backgroundColor: '#D1FAE5',
              padding: 12,
              borderRadius: 8,
              marginTop: 16,
            }}>
              <Text style={{ fontWeight: '600', color: '#065F46', textAlign: 'center' }}>
                Potential Savings
              </Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#10B981', textAlign: 'center' }}>
                ₹2,400/year
              </Text>
            </View>
          </View>
          
          <View style={[styles.statCard, { flex: 1 }]}>
            <Text style={styles.subHeader}>Safety Metrics</Text>
            {safetyMetrics.map((metric, i) => (
              <View key={i} style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontSize: 12, fontWeight: '500' }}>{metric.name}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 12, fontWeight: 'bold', marginRight: 4 }}>{metric.score}</Text>
                    <Text style={{
                      fontSize: 10,
                      color: metric.trend === 'up' ? '#10B981' : metric.trend === 'down' ? '#EF4444' : '#6B7280'
                    }}>
                      {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'}
                    </Text>
                  </View>
                </View>
                <View style={{
                  height: 4,
                  backgroundColor: '#E5E7EB',
                  borderRadius: 2,
                }}>
                  <View style={{
                    width: `${metric.score}%`,
                    height: 4,
                    backgroundColor: metric.score >= 90 ? '#10B981' : metric.score >= 80 ? '#F59E0B' : '#EF4444',
                    borderRadius: 2,
                  }} />
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Recent Driving Events</Text>
          {drivingEvents.map((event, i) => (
            <View key={i} style={{
              backgroundColor: event.positive ? '#D1FAE5' : '#FEE2E2',
              padding: 12,
              borderRadius: 8,
              marginBottom: 8,
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                    <Text style={{ fontSize: 18, marginRight: 8 }}>{event.positive ? '😊' : '⚠️'}</Text>
                    <Text style={{ fontWeight: '600', color: event.positive ? '#065F46' : '#991B1B' }}>
                      {event.type}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>
                    {event.location} • {event.time}
                  </Text>
                  {event.details && (
                    <Text style={{ fontSize: 10, color: '#9CA3AF' }}>{event.details}</Text>
                  )}
                </View>
                <View style={{
                  backgroundColor: event.positive ? '#10B981' : '#EF4444',
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 12,
                }}>
                  <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>
                    {event.scoreImpact > 0 ? '+' : ''}{event.scoreImpact}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Safety Achievements</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {achievements.map((achievement, i) => (
              <View key={i} style={{
                width: '48%',
                backgroundColor: achievement.earned ? '#D1FAE5' : '#F9FAFB',
                borderWidth: 2,
                borderColor: achievement.earned ? '#10B981' : '#E5E7EB',
                padding: 12,
                borderRadius: 8,
                margin: '1%',
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <Text style={{ fontSize: 20, marginRight: 8 }}>
                    {achievement.earned ? '🏆' : '🔒'}
                  </Text>
                  <Text style={{ fontWeight: '600', flex: 1, fontSize: 12 }}>{achievement.name}</Text>
                </View>
                <Text style={{ fontSize: 10, color: '#6B7280', marginBottom: 8 }}>
                  {achievement.description}
                </Text>
                {achievement.earned ? (
                  <Text style={{ fontSize: 10, color: '#10B981' }}>
                    Earned on {achievement.date}
                  </Text>
                ) : (
                  <View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                      <Text style={{ fontSize: 10 }}>Progress</Text>
                      <Text style={{ fontSize: 10 }}>{achievement.progress}%</Text>
                    </View>
                    <View style={{
                      height: 4,
                      backgroundColor: '#E5E7EB',
                      borderRadius: 2,
                    }}>
                      <View style={{
                        width: `${achievement.progress}%`,
                        height: 4,
                        backgroundColor: '#3B82F6',
                        borderRadius: 2,
                      }} />
                    </View>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Safety Tips</Text>
          <TouchableOpacity
            onPress={() => setShowTips(!showTips)}
            style={[styles.button, { marginBottom: 16 }]}
          >
            <Text style={styles.buttonText}>{showTips ? 'Hide Tips' : 'Show Tips'}</Text>
          </TouchableOpacity>
          
          {showTips && (
            <View>
              {safetyTips.map((tip, i) => (
                <View key={i} style={{
                  backgroundColor: tip.priority === 'high' ? '#FEE2E2' : tip.priority === 'medium' ? '#FEF3C7' : '#DBEAFE',
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 8,
                }}>
                  <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                    <Text style={{ fontSize: 18, marginRight: 8 }}>{tip.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontWeight: '500', marginBottom: 4 }}>{tip.tip}</Text>
                      <View style={{
                        backgroundColor: tip.priority === 'high' ? '#DC2626' : tip.priority === 'medium' ? '#D97706' : '#2563EB',
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 10,
                        alignSelf: 'flex-start',
                      }}>
                        <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '600' }}>
                          {tip.priority} priority
                        </Text>
                      </View>
                    </div>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Emergency Contacts</Text>
          <TouchableOpacity style={{
            backgroundColor: '#FEE2E2',
            padding: 12,
            borderRadius: 8,
            marginBottom: 8,
          }}>
            <Text style={{ fontWeight: '600', color: '#991B1B' }}>🆘 Emergency Services</Text>
            <Text style={{ fontSize: 14, color: '#DC2626' }}>Call 112</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={{
            backgroundColor: '#DBEAFE',
            padding: 12,
            borderRadius: 8,
            marginBottom: 8,
          }}>
            <Text style={{ fontWeight: '600', color: '#1E40AF' }}>🚑 Roadside Assistance</Text>
            <Text style={{ fontSize: 14, color: '#2563EB' }}>24/7 Support</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={{
            backgroundColor: '#D1FAE5',
            padding: 12,
            borderRadius: 8,
          }}>
            <Text style={{ fontWeight: '600', color: '#065F46' }}>🏥 Nearest Hospital</Text>
            <Text style={{ fontSize: 14, color: '#10B981' }}>1.5 km away</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Insurance Benefits</Text>
          <View style={{ flexDirection: 'row' }}>
            <View style={[styles.statCard, { flex: 1, backgroundColor: '#D1FAE5' }]}>
              <Text style={[styles.statLabel, { color: '#065F46' }]}>Current Discount</Text>
              <Text style={[styles.statValue, { color: '#10B981', fontSize: 28 }]}>20%</Text>
              <Text style={[styles.statLabel, { color: '#10B981' }]}>Saving ₹2,400/year</Text>
            </View>
            <View style={[styles.statCard, { flex: 1, backgroundColor: '#DBEAFE' }]}>
              <Text style={[styles.statLabel, { color: '#1E40AF' }]}>Next Tier</Text>
              <Text style={[styles.statValue, { color: '#3B82F6', fontSize: 18 }]}>25% at score 95</Text>
              <Text style={[styles.statLabel, { color: '#3B82F6' }]}>7 points to go</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Profile Screen
const ProfileScreen = ({ user, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: '+91 98765 43210'
  });
  const [loading, setLoading] = useState(false);
  const { showError } = useError();

  const handleUpdateProfile = async () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    if (!formData.name || formData.name.trim().length < 2) {
      showError('Name must be at least 2 characters long.');
      return;
    }
    
    if (!formData.phone || formData.phone.trim().length < 10) {
      showError('Please enter a valid phone number.');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      showError('Profile updated successfully!', 'success');
      setIsEditing(false);
    } catch (error) {
      showError('Failed to update profile.');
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

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.header}>Profile Settings</Text>
        </View>

        <View style={styles.card}>
          <View style={{ alignItems: 'center', marginBottom: 24 }}>
            <View style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: '#3B82F6',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 16,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' }}>
                {formData.name.charAt(0)}
              </Text>
            </View>
            <Text style={[styles.subHeader, { textAlign: 'center' }]}>{formData.name}</Text>
            <Text style={[styles.text, { textAlign: 'center' }]}>{formData.email}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Account Information</Text>
          
          <View style={{ marginBottom: 16 }}>
            <Text style={[styles.text, { marginBottom: 8 }]}>Full Name</Text>
            <TextInput
              style={[styles.input, !isEditing && { backgroundColor: '#F9FAFB', color: '#6B7280' }]}
              value={formData.name}
              onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
              editable={isEditing}
            />
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={[styles.text, { marginBottom: 8 }]}>Email</Text>
            <TextInput
              style={[styles.input, { backgroundColor: '#F9FAFB', color: '#6B7280' }]}
              value={formData.email}
              editable={false}
            />
            <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>
              Email cannot be changed for security reasons
            </Text>
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={[styles.text, { marginBottom: 8 }]}>Phone</Text>
            <TextInput
              style={[styles.input, !isEditing && { backgroundColor: '#F9FAFB', color: '#6B7280' }]}
              value={formData.phone}
              onChangeText={(text) => setFormData(prev => ({ ...prev, phone: text }))}
              editable={isEditing}
              keyboardType="phone-pad"
            />
          </View>

          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={handleUpdateProfile}
              disabled={loading}
              style={[styles.button, { flex: 1, marginRight: isEditing ? 8 : 0, opacity: loading ? 0.7 : 1 }]}
            >
              {loading ? (
                <LoadingSpinner />
              ) : (
                <Text style={styles.buttonText}>
                  {isEditing ? 'Save Changes' : 'Edit Profile'}
                </Text>
              )}
            </TouchableOpacity>
            
            {isEditing && (
              <TouchableOpacity
                onPress={handleCancel}
                style={[styles.button, { flex: 1, marginLeft: 8, backgroundColor: '#6B7280' }]}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>App Settings</Text>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: '#E5E7EB'
          }}>
            <Text style={styles.text}>🔔 Push Notifications</Text>
            <Switch
              value={true}
              trackColor={{ false: '#D1D5DB', true: '#10B981' }}
              thumbColor={'#FFFFFF'}
            />
          </View>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: '#E5E7EB'
          }}>
            <Text style={styles.text}>📍 Location Services</Text>
            <Switch
              value={true}
              trackColor={{ false: '#D1D5DB', true: '#10B981' }}
              thumbColor={'#FFFFFF'}
            />
          </View>
          
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>🌙 Dark Mode</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>🔒 Privacy Settings</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={{ paddingVertical: 12 }}>
            <Text style={styles.text}>📱 App Version: 1.0.0</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Support</Text>
          
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>❓ Help & FAQ</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>📞 Contact Support</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>⭐ Rate App</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={{ paddingVertical: 12 }}>
            <Text style={styles.text}>📄 Terms & Privacy</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            onPress={onLogout}
            style={[styles.button, { backgroundColor: '#EF4444' }]}
          >
            <Text style={styles.buttonText}>🚪 Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
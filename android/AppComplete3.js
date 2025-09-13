// Safety Screen
const SafetyScreen = () => {
  const [driverScore, setDriverScore] = useState(88);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [showTips, setShowTips] = useState(false);
  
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
    { type: 'Harsh Braking', location: 'Janpath Rd', time: '10:12 AM', scoreImpact: -1 },
    { type: 'Speeding', location: 'NH-16', time: '9:45 AM', details: '68km/h in a 60km/h zone', scoreImpact: -2 },
    { type: 'Smooth Driving', location: 'Cuttack-Puri Rd', time: 'Yesterday', details: 'Consistent speed and braking', scoreImpact: +1 },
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
  
  const getScoreColor = (score) => {
    if (score >= 90) return '#10B981';
    if (score >= 80) return '#F59E0B';
    return '#EF4444';
  };
  
  const getTrendIcon = (trend) => {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  };
  
  const getTrendColor = (trend) => {
    if (trend === 'up') return '#10B981';
    if (trend === 'down') return '#EF4444';
    return '#6B7280';
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView style={styles.scrollView}>
        <View style={styles.safetyHeader}>
          <Text style={styles.pageTitle}>Driver Safety</Text>
          <View style={styles.periodButtons}>
            {periods.map(period => (
              <TouchableOpacity 
                key={period.id}
                style={[styles.periodButton, selectedPeriod === period.id && styles.periodButtonActive]}
                onPress={() => setSelectedPeriod(period.id)}
              >
                <Text style={[styles.periodButtonText, selectedPeriod === period.id && styles.periodButtonTextActive]}>
                  {period.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.scoreContainer}>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreTitle}>Overall Safety Score</Text>
            <Text style={styles.vehicleInfo}>Tata Nexon EV (OD 02 AB 1234)</Text>
            
            <View style={styles.scoreCircle}>
              <Text style={[styles.scoreValue, { color: getScoreColor(driverScore) }]}>{driverScore}</Text>
            </View>
            
            <Text style={[styles.scoreLabel, { color: getScoreColor(driverScore) }]}>Excellent Driver</Text>
            <Text style={styles.scoreSubtitle}>20% insurance discount eligible</Text>
            
            <View style={styles.savingsCard}>
              <Text style={styles.savingsTitle}>Potential Savings</Text>
              <Text style={styles.savingsAmount}>₹2,400/year</Text>
            </View>
          </View>
          
          <View style={styles.metricsCard}>
            <Text style={styles.metricsTitle}>Safety Metrics</Text>
            {safetyMetrics.map((metric, i) => (
              <View key={i} style={styles.metricItem}>
                <Text style={styles.metricName}>{metric.name}</Text>
                <View style={styles.metricRight}>
                  <View style={styles.metricBar}>
                    <View 
                      style={[styles.metricProgress, { 
                        width: `${metric.score}%`, 
                        backgroundColor: getScoreColor(metric.score) 
                      }]} 
                    />
                  </View>
                  <Text style={styles.metricScore}>{metric.score}</Text>
                  <Text style={[styles.metricTrend, { color: getTrendColor(metric.trend) }]}>
                    {getTrendIcon(metric.trend)}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
        
        <View style={styles.drivingEvents}>
          <Text style={styles.sectionTitle}>Recent Driving Events</Text>
          {drivingEvents.map((event, i) => (
            <View key={i} style={[
              styles.eventItem,
              event.scoreImpact > 0 ? styles.eventPositive : styles.eventNegative
            ]}>
              <View style={styles.eventLeft}>
                <Text style={styles.eventIcon}>{event.scoreImpact > 0 ? '😊' : '⚠️'}</Text>
                <View>
                  <Text style={styles.eventType}>{event.type}</Text>
                  <Text style={styles.eventLocation}>{event.location} • {event.time}</Text>
                  {event.details && <Text style={styles.eventDetails}>{event.details}</Text>}
                </View>
              </View>
              <View style={[
                styles.eventImpact,
                event.scoreImpact > 0 ? styles.eventImpactPositive : styles.eventImpactNegative
              ]}>
                <Text style={styles.eventImpactText}>
                  {event.scoreImpact > 0 ? '+' : ''}{event.scoreImpact}
                </Text>
              </View>
            </View>
          ))}
        </View>
        
        <View style={styles.achievements}>
          <Text style={styles.sectionTitle}>Safety Achievements</Text>
          <View style={styles.achievementGrid}>
            {achievements.map((achievement, i) => (
              <View key={i} style={[
                styles.achievementCard,
                achievement.earned ? styles.achievementEarned : styles.achievementLocked
              ]}>
                <View style={styles.achievementHeader}>
                  <Text style={styles.achievementIcon}>{achievement.earned ? '🏆' : '🔒'}</Text>
                  <Text style={styles.achievementName}>{achievement.name}</Text>
                </View>
                <Text style={styles.achievementDescription}>{achievement.description}</Text>
                {achievement.earned ? (
                  <Text style={styles.achievementDate}>Earned on {achievement.date}</Text>
                ) : (
                  <View style={styles.achievementProgress}>
                    <View style={styles.achievementProgressBar}>
                      <View 
                        style={[styles.achievementProgressFill, { width: `${achievement.progress}%` }]} 
                      />
                    </View>
                    <Text style={styles.achievementProgressText}>{achievement.progress}%</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>
        
        <View style={styles.safetyTips}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          <TouchableOpacity 
            style={styles.tipsToggle}
            onPress={() => setShowTips(!showTips)}
          >
            <Text style={styles.tipsToggleText}>
              {showTips ? 'Hide Tips' : 'Show Tips'}
            </Text>
          </TouchableOpacity>
          
          {showTips && (
            <View style={styles.tipsContainer}>
              {safetyTips.map((tip, i) => (
                <View key={i} style={[
                  styles.tipItem,
                  tip.priority === 'high' ? styles.tipHigh :
                  tip.priority === 'medium' ? styles.tipMedium : styles.tipLow
                ]}>
                  <Text style={styles.tipIcon}>{tip.icon}</Text>
                  <View style={styles.tipContent}>
                    <Text style={styles.tipText}>{tip.tip}</Text>
                    <Text style={[
                      styles.tipPriority,
                      tip.priority === 'high' ? styles.tipPriorityHigh :
                      tip.priority === 'medium' ? styles.tipPriorityMedium : styles.tipPriorityLow
                    ]}>
                      {tip.priority} priority
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
        
        <View style={styles.emergencyContacts}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          <TouchableOpacity style={styles.emergencyButton}>
            <Text style={styles.emergencyTitle}>🆘 Emergency Services</Text>
            <Text style={styles.emergencyNumber}>Call 112</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.emergencyButton}>
            <Text style={styles.emergencyTitle}>🚑 Roadside Assistance</Text>
            <Text style={styles.emergencyNumber}>24/7 Support</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.emergencyButton}>
            <Text style={styles.emergencyTitle}>🏥 Nearest Hospital</Text>
            <Text style={styles.emergencyNumber}>1.5 km away</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.insuranceBenefits}>
          <Text style={styles.sectionTitle}>Insurance Benefits</Text>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitTitle}>Current Discount</Text>
            <Text style={styles.benefitValue}>20%</Text>
            <Text style={styles.benefitSavings}>Saving ₹2,400/year</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitTitle}>Next Tier</Text>
            <Text style={styles.benefitValue}>25% at score 95</Text>
            <Text style={styles.benefitSavings}>7 points to go</Text>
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

    setLoading(true);
    try {
      await api.put('/user/profile', {
        name: formData.name,
        phone: formData.phone
      });
      showError('Profile updated successfully!', 'success');
      setIsEditing(false);
    } catch (error) {
      showError('Failed to update profile. Please try again.', 'error');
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
      <ScrollView style={styles.scrollView}>
        <Text style={styles.pageTitle}>Profile Settings</Text>
        
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{formData.name.charAt(0)}</Text>
            </View>
            <Text style={styles.profileName}>{formData.name}</Text>
            <Text style={styles.profileEmail}>{formData.email}</Text>
          </View>
        </View>
        
        <View style={styles.profileForm}>
          <Text style={styles.formSectionTitle}>Account Information</Text>
          
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Full Name</Text>
            <TextInput
              style={[styles.formInput, !isEditing && styles.formInputDisabled]}
              value={formData.name}
              onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
              editable={isEditing}
            />
          </View>
          
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Email</Text>
            <TextInput
              style={[styles.formInput, styles.formInputDisabled]}
              value={formData.email}
              editable={false}
            />
            <Text style={styles.formHint}>Email cannot be changed for security reasons</Text>
          </View>
          
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Phone</Text>
            <TextInput
              style={[styles.formInput, !isEditing && styles.formInputDisabled]}
              value={formData.phone}
              onChangeText={(text) => setFormData(prev => ({ ...prev, phone: text }))}
              editable={isEditing}
              keyboardType="phone-pad"
            />
          </View>
          
          <View style={styles.formActions}>
            <TouchableOpacity 
              style={[styles.formButton, styles.formButtonPrimary]}
              onPress={handleUpdateProfile}
              disabled={loading}
            >
              {loading ? (
                <LoadingSpinner />
              ) : (
                <Text style={styles.formButtonText}>
                  {isEditing ? 'Save Changes' : 'Edit Profile'}
                </Text>
              )}
            </TouchableOpacity>
            
            {isEditing && (
              <TouchableOpacity 
                style={[styles.formButton, styles.formButtonSecondary]}
                onPress={handleCancel}
              >
                <Text style={styles.formButtonTextSecondary}>Cancel</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        
        <View style={styles.profileSettings}>
          <Text style={styles.formSectionTitle}>Settings</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>🔔 Notifications</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>🔒 Privacy & Security</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>💳 Payment Methods</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>📱 App Preferences</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>❓ Help & Support</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.profileActions}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.logoutButton]}
            onPress={onLogout}
          >
            <Text style={styles.logoutButtonText}>🚪 Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
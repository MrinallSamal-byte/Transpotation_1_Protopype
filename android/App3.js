// Safety Screen
const SafetyScreen = () => {
  const [driverScore] = useState(88);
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
    { type: 'Harsh Braking', location: 'Janpath Rd', time: '10:12 AM', scoreImpact: -1, icon: '⚠️' },
    { type: 'Speeding', location: 'NH-16', time: '9:45 AM', details: '68km/h in a 60km/h zone', scoreImpact: -2, icon: '🚨' },
    { type: 'Smooth Driving', location: 'Cuttack-Puri Rd', time: 'Yesterday', details: 'Consistent speed and braking', scoreImpact: +1, icon: '😊' }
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
    { name: 'Night Owl', description: '50 safe night trips', earned: false, progress: 34, icon: '🦉' }
  ];

  const getScoreColor = (score) => {
    if (score >= 90) return '#10B981';
    if (score >= 80) return '#F59E0B';
    return '#EF4444';
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return '↗️';
    if (trend === 'down') return '↘️';
    return '➡️';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.safetyHeader}>
          <Text style={styles.pageTitle}>🛡️ Driver Safety</Text>
          <View style={styles.periodSelector}>
            {periods.map(period => (
              <TouchableOpacity 
                key={period.id}
                style={[
                  styles.periodButton, 
                  selectedPeriod === period.id && styles.periodButtonActive
                ]}
                onPress={() => setSelectedPeriod(period.id)}
              >
                <Text style={[
                  styles.periodButtonText,
                  selectedPeriod === period.id && styles.periodButtonTextActive
                ]}>
                  {period.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.scoreSection}>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreTitle}>Overall Safety Score</Text>
            <View style={styles.scoreCircle}>
              <Text style={[styles.scoreValue, { color: getScoreColor(driverScore) }]}>
                {driverScore}
              </Text>
            </View>
            <Text style={[styles.scoreLabel, { color: getScoreColor(driverScore) }]}>
              Excellent Driver
            </Text>
            <Text style={styles.scoreSubtext}>20% insurance discount eligible</Text>
            
            <View style={styles.savingsCard}>
              <Text style={styles.savingsLabel}>Potential Savings</Text>
              <Text style={styles.savingsAmount}>₹2,400/year</Text>
            </View>
          </View>

          <View style={styles.metricsCard}>
            <Text style={styles.metricsTitle}>Safety Metrics</Text>
            {safetyMetrics.map((metric, i) => (
              <View key={i} style={styles.metricItem}>
                <View style={styles.metricLeft}>
                  <Text style={styles.metricName}>{metric.name}</Text>
                </View>
                <View style={styles.metricRight}>
                  <View style={styles.metricBar}>
                    <View 
                      style={[
                        styles.metricBarFill, 
                        { 
                          width: `${metric.score}%`,
                          backgroundColor: getScoreColor(metric.score)
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.metricScore}>{metric.score}</Text>
                  <Text style={styles.metricTrend}>{getTrendIcon(metric.trend)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.eventsSection}>
          <Text style={styles.sectionTitle}>Recent Driving Events</Text>
          {drivingEvents.map((event, i) => (
            <View key={i} style={[
              styles.eventCard,
              { backgroundColor: event.scoreImpact > 0 ? '#F0FDF4' : '#FEF2F2' }
            ]}>
              <View style={styles.eventHeader}>
                <Text style={styles.eventIcon}>{event.icon}</Text>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventType}>{event.type}</Text>
                  <Text style={styles.eventLocation}>{event.location} • {event.time}</Text>
                  {event.details && (
                    <Text style={styles.eventDetails}>{event.details}</Text>
                  )}
                </View>
                <View style={[
                  styles.scoreImpact,
                  { backgroundColor: event.scoreImpact > 0 ? '#10B981' : '#EF4444' }
                ]}>
                  <Text style={styles.scoreImpactText}>
                    {event.scoreImpact > 0 ? '+' : ''}{event.scoreImpact}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Safety Achievements</Text>
          <View style={styles.achievementsGrid}>
            {achievements.map((achievement, i) => (
              <View key={i} style={[
                styles.achievementCard,
                { 
                  backgroundColor: achievement.earned ? '#F0FDF4' : '#F9FAFB',
                  borderColor: achievement.earned ? '#10B981' : '#E5E7EB'
                }
              ]}>
                <Text style={styles.achievementIcon}>
                  {achievement.earned ? achievement.icon : '🔒'}
                </Text>
                <Text style={styles.achievementName}>{achievement.name}</Text>
                <Text style={styles.achievementDescription}>{achievement.description}</Text>
                
                {achievement.earned ? (
                  <Text style={styles.achievementDate}>Earned on {achievement.date}</Text>
                ) : (
                  <View style={styles.progressContainer}>
                    <Text style={styles.progressText}>Progress: {achievement.progress}%</Text>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressBarFill, 
                          { width: `${achievement.progress}%` }
                        ]} 
                      />
                    </View>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.tipsSection}>
          <View style={styles.tipsHeader}>
            <Text style={styles.sectionTitle}>Safety Tips</Text>
            <TouchableOpacity 
              style={styles.tipsToggle}
              onPress={() => setShowTips(!showTips)}
            >
              <Text style={styles.tipsToggleText}>
                {showTips ? 'Hide Tips' : 'Show Tips'}
              </Text>
            </TouchableOpacity>
          </View>
          
          {showTips && (
            <View style={styles.tipsList}>
              {safetyTips.map((tip, i) => (
                <View key={i} style={[
                  styles.tipCard,
                  { 
                    backgroundColor: 
                      tip.priority === 'high' ? '#FEF2F2' :
                      tip.priority === 'medium' ? '#FFFBEB' : '#EFF6FF'
                  }
                ]}>
                  <Text style={styles.tipIcon}>{tip.icon}</Text>
                  <View style={styles.tipContent}>
                    <Text style={styles.tipText}>{tip.tip}</Text>
                    <View style={[
                      styles.priorityBadge,
                      { 
                        backgroundColor: 
                          tip.priority === 'high' ? '#EF4444' :
                          tip.priority === 'medium' ? '#F59E0B' : '#3B82F6'
                      }
                    ]}>
                      <Text style={styles.priorityText}>{tip.priority} priority</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.emergencySection}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          <TouchableOpacity style={styles.emergencyButton}>
            <Text style={styles.emergencyIcon}>🆘</Text>
            <View>
              <Text style={styles.emergencyTitle}>Emergency Services</Text>
              <Text style={styles.emergencySubtitle}>Call 112</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.emergencyButton}>
            <Text style={styles.emergencyIcon}>🚑</Text>
            <View>
              <Text style={styles.emergencyTitle}>Roadside Assistance</Text>
              <Text style={styles.emergencySubtitle}>24/7 Support</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.emergencyButton}>
            <Text style={styles.emergencyIcon}>🏥</Text>
            <View>
              <Text style={styles.emergencyTitle}>Nearest Hospital</Text>
              <Text style={styles.emergencySubtitle}>1.5 km away</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.insuranceSection}>
          <Text style={styles.sectionTitle}>Insurance Benefits</Text>
          <View style={styles.insuranceGrid}>
            <View style={styles.insuranceCard}>
              <Text style={styles.insuranceLabel}>Current Discount</Text>
              <Text style={styles.insuranceValue}>20%</Text>
              <Text style={styles.insuranceSubtext}>Saving ₹2,400/year</Text>
            </View>
            <View style={styles.insuranceCard}>
              <Text style={styles.insuranceLabel}>Next Tier</Text>
              <Text style={styles.insuranceValue}>25%</Text>
              <Text style={styles.insuranceSubtext}>At score 95 (7 points to go)</Text>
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
      <ScrollView style={styles.scrollView}>
        <Text style={styles.pageTitle}>👤 Profile Settings</Text>
        
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{formData.name.charAt(0)}</Text>
          </View>
          <Text style={styles.profileName}>{formData.name}</Text>
          <Text style={styles.profileEmail}>{formData.email}</Text>
        </View>

        <View style={styles.profileForm}>
          <Text style={styles.formSectionTitle}>Account Information</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              style={[
                styles.profileInput,
                !isEditing && styles.profileInputDisabled
              ]}
              value={formData.name}
              onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
              editable={isEditing}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={[styles.profileInput, styles.profileInputDisabled]}
              value={formData.email}
              editable={false}
            />
            <Text style={styles.inputHelperText}>
              Email cannot be changed for security reasons
            </Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Phone</Text>
            <TextInput
              style={[
                styles.profileInput,
                !isEditing && styles.profileInputDisabled
              ]}
              value={formData.phone}
              onChangeText={(text) => setFormData(prev => ({ ...prev, phone: text }))}
              editable={isEditing}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.formActions}>
            <TouchableOpacity 
              style={[styles.profileButton, styles.profileButtonPrimary]}
              onPress={handleUpdateProfile}
              disabled={loading}
            >
              {loading ? (
                <LoadingSpinner />
              ) : (
                <Text style={styles.profileButtonText}>
                  {isEditing ? 'Save Changes' : 'Edit Profile'}
                </Text>
              )}
            </TouchableOpacity>
            
            {isEditing && (
              <TouchableOpacity 
                style={[styles.profileButton, styles.profileButtonSecondary]}
                onPress={handleCancel}
              >
                <Text style={styles.profileButtonTextSecondary}>Cancel</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.profileSection}>
          <Text style={styles.formSectionTitle}>Account Settings</Text>
          
          <TouchableOpacity style={styles.profileItem}>
            <Text style={styles.profileItemIcon}>🚗</Text>
            <Text style={styles.profileItemText}>My Vehicles</Text>
            <Text style={styles.profileItemArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileItem}>
            <Text style={styles.profileItemIcon}>🔔</Text>
            <Text style={styles.profileItemText}>Notifications</Text>
            <Text style={styles.profileItemArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileItem}>
            <Text style={styles.profileItemIcon}>🔒</Text>
            <Text style={styles.profileItemText}>Privacy Settings</Text>
            <Text style={styles.profileItemArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileItem}>
            <Text style={styles.profileItemIcon}>📞</Text>
            <Text style={styles.profileItemText}>Emergency Contacts</Text>
            <Text style={styles.profileItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.profileItem}>
            <Text style={styles.profileItemIcon}>📊</Text>
            <Text style={styles.profileItemText}>Trip History</Text>
            <Text style={styles.profileItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.profileItem}>
            <Text style={styles.profileItemIcon}>💳</Text>
            <Text style={styles.profileItemText}>Payment Methods</Text>
            <Text style={styles.profileItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.profileItem}>
            <Text style={styles.profileItemIcon}>❓</Text>
            <Text style={styles.profileItemText}>Help & Support</Text>
            <Text style={styles.profileItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.profileItem}>
            <Text style={styles.profileItemIcon}>ℹ️</Text>
            <Text style={styles.profileItemText}>About App</Text>
            <Text style={styles.profileItemArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};
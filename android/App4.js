// Admin Dashboard Screen
const AdminDashboardScreen = ({ onLogout }) => {
  const [activeView, setActiveView] = useState('Overview');
  const [adminStats, setAdminStats] = useState({
    vehiclesOnline: 18765,
    activeIncidents: 4,
    dailyRevenue: 4587200,
    avgSpeed: 62,
    totalUsers: 45230,
    systemHealth: 98
  });
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { showError } = useError();

  const fetchAdminData = async () => {
    try {
      const [statsRes, incidentsRes] = await Promise.all([
        api.get('/admin/stats').catch(() => ({ data: adminStats })),
        api.get('/admin/incidents').catch(() => ({ data: [] }))
      ]);
      
      setAdminStats(statsRes.data);
      setIncidents(incidentsRes.data);
    } catch (error) {
      showError('Failed to load admin data', 'warning');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
    
    const interval = setInterval(() => {
      setAdminStats(prev => ({
        ...prev,
        vehiclesOnline: prev.vehiclesOnline + Math.floor(Math.random() * 21) - 10,
        avgSpeed: Math.max(30, prev.avgSpeed + Math.floor(Math.random() * 5) - 2)
      }));
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchAdminData();
  };

  const AdminStatCard = ({ title, value, unit, color, icon }) => (
    <View style={[styles.adminStatCard, { borderLeftColor: color }]}>
      <View style={styles.adminStatHeader}>
        <Text style={styles.adminStatIcon}>{icon}</Text>
        <Text style={styles.adminStatTitle}>{title}</Text>
      </View>
      <Text style={styles.adminStatValue}>
        {typeof value === 'number' && value > 1000 ? value.toLocaleString() : value}{unit}
      </Text>
    </View>
  );

  const renderOverview = () => (
    <ScrollView 
      style={styles.adminContent}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.adminStatsGrid}>
        <AdminStatCard 
          title="Vehicles Online" 
          value={adminStats.vehiclesOnline} 
          unit="" 
          color="#3B82F6" 
          icon="🚗" 
        />
        <AdminStatCard 
          title="Daily Revenue" 
          value={`₹${(adminStats.dailyRevenue/100000).toFixed(1)}L`} 
          unit="" 
          color="#10B981" 
          icon="💰" 
        />
        <AdminStatCard 
          title="Active Incidents" 
          value={adminStats.activeIncidents} 
          unit="" 
          color="#EF4444" 
          icon="🚨" 
        />
        <AdminStatCard 
          title="Total Users" 
          value={adminStats.totalUsers} 
          unit="" 
          color="#8B5CF6" 
          icon="👥" 
        />
        <AdminStatCard 
          title="Avg Speed" 
          value={adminStats.avgSpeed} 
          unit=" km/h" 
          color="#F59E0B" 
          icon="⚡" 
        />
        <AdminStatCard 
          title="System Health" 
          value={adminStats.systemHealth} 
          unit="%" 
          color="#06B6D4" 
          icon="🖥️" 
        />
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Live Traffic Monitor</Text>
        <View style={styles.trafficList}>
          {[
            { route: 'NH-16 Bhubaneswar', speed: 58, status: 'normal' },
            { route: 'Cuttack Ring Road', speed: 42, status: 'slow' },
            { route: 'Janpath Road', speed: 28, status: 'congested' },
            { route: 'Airport Road', speed: 72, status: 'normal' }
          ].map((route, i) => (
            <View key={i} style={[
              styles.trafficItem,
              { 
                backgroundColor: 
                  route.speed > 50 ? '#F0FDF4' : 
                  route.speed > 35 ? '#FFFBEB' : '#FEF2F2'
              }
            ]}>
              <Text style={styles.trafficRoute}>{route.route}</Text>
              <Text style={[
                styles.trafficSpeed,
                { 
                  color: 
                    route.speed > 50 ? '#10B981' : 
                    route.speed > 35 ? '#F59E0B' : '#EF4444'
                }
              ]}>
                {route.speed} km/h
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Recent Violations</Text>
        <View style={styles.violationsList}>
          {[
            { plate: 'OD 02 AB 1234', type: 'Speeding', location: 'NH-16', amount: 500, status: 'Unpaid' },
            { plate: 'OD 01 C 5678', type: 'Red Light', location: 'Janpath Rd', amount: 1000, status: 'Paid' },
            { plate: 'OD 05 XY 9876', type: 'Illegal Parking', location: 'KIIT Square', amount: 250, status: 'Unpaid' }
          ].map((violation, i) => (
            <View key={i} style={styles.violationItem}>
              <View style={styles.violationLeft}>
                <Text style={styles.violationPlate}>{violation.plate}</Text>
                <Text style={styles.violationDetails}>
                  {violation.type} - {violation.location}
                </Text>
              </View>
              <View style={styles.violationRight}>
                <Text style={styles.violationAmount}>₹{violation.amount}</Text>
                <Text style={[
                  styles.violationStatus,
                  { color: violation.status === 'Paid' ? '#10B981' : '#EF4444' }
                ]}>
                  {violation.status}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );

  const renderIncidents = () => (
    <ScrollView style={styles.adminContent}>
      <View style={styles.incidentsHeader}>
        <Text style={styles.adminSectionTitle}>Incident Management</Text>
        <View style={styles.incidentsBadges}>
          <View style={styles.incidentBadge}>
            <Text style={styles.incidentBadgeText}>
              {incidents.filter(i => i.status === 'Active').length} Active
            </Text>
          </View>
          <View style={[styles.incidentBadge, { backgroundColor: '#FEF3C7' }]}>
            <Text style={[styles.incidentBadgeText, { color: '#92400E' }]}>
              {incidents.filter(i => i.status === 'Dispatched').length} Dispatched
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.incidentsList}>
        {incidents.length > 0 ? incidents.map((incident, i) => (
          <View key={i} style={styles.incidentCard}>
            <View style={styles.incidentHeader}>
              <Text style={styles.incidentId}>INC{String(incident.id).padStart(3, '0')}</Text>
              <View style={[
                styles.severityBadge,
                { 
                  backgroundColor: 
                    incident.severity === 'High' ? '#FEE2E2' :
                    incident.severity === 'Medium' ? '#FEF3C7' : '#DCFCE7'
                }
              ]}>
                <Text style={[
                  styles.severityText,
                  { 
                    color: 
                      incident.severity === 'High' ? '#DC2626' :
                      incident.severity === 'Medium' ? '#D97706' : '#16A34A'
                  }
                ]}>
                  {incident.severity}
                </Text>
              </View>
            </View>
            
            <Text style={styles.incidentType}>{incident.type}</Text>
            <Text style={styles.incidentLocation}>{incident.location}</Text>
            <Text style={styles.incidentTime}>
              {incident.reported || Math.floor(Math.random() * 60) + ' mins ago'}
            </Text>
            
            <View style={styles.incidentActions}>
              <View style={[
                styles.statusBadge,
                { 
                  backgroundColor: 
                    incident.status === 'Active' ? '#FEE2E2' :
                    incident.status === 'Dispatched' ? '#FEF3C7' : '#DCFCE7'
                }
              ]}>
                <Text style={[
                  styles.statusText,
                  { 
                    color: 
                      incident.status === 'Active' ? '#DC2626' :
                      incident.status === 'Dispatched' ? '#D97706' : '#16A34A'
                  }
                ]}>
                  {incident.status}
                </Text>
              </View>
              
              {incident.status === 'Active' && (
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>Dispatch</Text>
                </TouchableOpacity>
              )}
              
              {incident.status === 'Dispatched' && (
                <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#10B981' }]}>
                  <Text style={styles.actionButtonText}>Resolve</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )) : (
          <Text style={styles.noDataText}>No incidents to display</Text>
        )}
      </View>
    </ScrollView>
  );

  const renderSystemHealth = () => (
    <ScrollView style={styles.adminContent}>
      <View style={styles.adminStatsGrid}>
        <AdminStatCard title="System Health" value={98} unit="%" color="#10B981" icon="🖥️" />
        <AdminStatCard title="Database" value="99.9" unit="%" color="#3B82F6" icon="💾" />
        <AdminStatCard title="API Response" value="45" unit="ms" color="#8B5CF6" icon="⚡" />
        <AdminStatCard title="CPU Usage" value="23" unit="%" color="#F59E0B" icon="🔧" />
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>System Services</Text>
        <View style={styles.servicesList}>
          {[
            { name: 'Authentication Service', status: 'Online', uptime: '99.9%' },
            { name: 'Payment Gateway', status: 'Online', uptime: '99.8%' },
            { name: 'GPS Tracking', status: 'Online', uptime: '99.7%' },
            { name: 'Notification Service', status: 'Online', uptime: '99.9%' },
            { name: 'Analytics Engine', status: 'Online', uptime: '99.6%' }
          ].map((service, i) => (
            <View key={i} style={styles.serviceItem}>
              <View style={styles.serviceLeft}>
                <View style={styles.serviceIndicator} />
                <Text style={styles.serviceName}>{service.name}</Text>
              </View>
              <View style={styles.serviceRight}>
                <Text style={styles.serviceStatus}>{service.status}</Text>
                <Text style={styles.serviceUptime}>{service.uptime} uptime</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Recent System Events</Text>
        <View style={styles.eventsList}>
          {[
            { time: '2 mins ago', event: 'Database backup completed successfully', type: 'success' },
            { time: '15 mins ago', event: 'SSL certificate renewed', type: 'info' },
            { time: '1 hour ago', event: 'System maintenance completed', type: 'success' },
            { time: '3 hours ago', event: 'High traffic detected - auto-scaling triggered', type: 'warning' }
          ].map((log, i) => (
            <View key={i} style={[
              styles.eventItem,
              { 
                backgroundColor: 
                  log.type === 'success' ? '#F0FDF4' :
                  log.type === 'warning' ? '#FFFBEB' : '#EFF6FF'
              }
            ]}>
              <View style={styles.eventContent}>
                <Text style={styles.eventText}>{log.event}</Text>
                <Text style={styles.eventTime}>{log.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );

  const adminViews = [
    { name: 'Overview', icon: '📊' },
    { name: 'Incidents', icon: '🚨' },
    { name: 'System Health', icon: '🖥️' }
  ];

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]}>
        <LoadingSpinner size="large" />
        <Text style={styles.loadingText}>Loading admin dashboard...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.adminHeader}>
        <Text style={styles.adminTitle}>🛡️ Smart Transport Admin</Text>
        <TouchableOpacity style={styles.adminLogoutButton} onPress={onLogout}>
          <Text style={styles.adminLogoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.adminNavigation}>
        {adminViews.map(view => (
          <TouchableOpacity 
            key={view.name}
            style={[
              styles.adminNavButton,
              activeView === view.name && styles.adminNavButtonActive
            ]}
            onPress={() => setActiveView(view.name)}
          >
            <Text style={styles.adminNavIcon}>{view.icon}</Text>
            <Text style={[
              styles.adminNavText,
              activeView === view.name && styles.adminNavTextActive
            ]}>
              {view.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeView === 'Overview' && renderOverview()}
      {activeView === 'Incidents' && renderIncidents()}
      {activeView === 'System Health' && renderSystemHealth()}
    </SafeAreaView>
  );
};

// Permissions Modal Component
const PermissionsModal = ({ visible, onAllow }) => {
  if (!visible) return null;
  
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.permissionsModal}>
          <Text style={styles.permissionsTitle}>Permissions Required</Text>
          <Text style={styles.permissionsText}>
            To provide the best experience, our Smart Transport System needs access to your device's sensors. 
            This allows us to offer features like live trip tracking, driver safety analysis, and accident detection.
          </Text>
          
          <View style={styles.permissionsList}>
            <View style={styles.permissionItem}>
              <Text style={styles.permissionIcon}>📍</Text>
              <View style={styles.permissionContent}>
                <Text style={styles.permissionTitle}>Location (GPS):</Text>
                <Text style={styles.permissionDescription}>
                  For real-time map tracking, route optimization, and toll calculation.
                </Text>
              </View>
            </View>
            
            <View style={styles.permissionItem}>
              <Text style={styles.permissionIcon}>📱</Text>
              <View style={styles.permissionContent}>
                <Text style={styles.permissionTitle}>Motion Sensors:</Text>
                <Text style={styles.permissionDescription}>
                  For analyzing driving behavior like harsh braking, sharp turns, and providing you with a safety score.
                </Text>
              </View>
            </View>
          </View>
          
          <Text style={styles.privacyText}>
            Your data is handled securely and with respect for your privacy.
          </Text>
          
          <TouchableOpacity style={styles.allowButton} onPress={onAllow}>
            <Text style={styles.allowButtonText}>Allow Access</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

// Main App Component
const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPermissions, setShowPermissions] = useState(false);
  const [appStatus, setAppStatus] = useState('auth');

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');
      
      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setAppStatus('show_welcome');
        
        // Check if permissions were already granted
        const permissionsGranted = await AsyncStorage.getItem('permissionsGranted');
        if (!permissionsGranted) {
          setShowPermissions(true);
        }
      }
    } catch (error) {
      console.log('Auth check error:', error);
    }
    setLoading(false);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setAppStatus('show_welcome');
    setShowPermissions(true);
  };

  const handleWelcomeFinish = () => {
    setAppStatus('ready');
  };

  const handlePermissionsAllow = async () => {
    try {
      await AsyncStorage.setItem('permissionsGranted', 'true');
      setShowPermissions(false);
    } catch (error) {
      console.log('Permission error:', error);
      setShowPermissions(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.multiRemove(['token', 'user', 'permissionsGranted']);
    setUser(null);
    setShowPermissions(false);
    setAppStatus('auth');
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <LoadingSpinner size="large" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const renderApp = () => {
    switch(appStatus) {
      case 'auth':
        return <AuthScreen onLogin={handleLogin} />;
      case 'show_welcome':
        return <WelcomeScreen user={user} onFinish={handleWelcomeFinish} />;
      case 'ready':
        return user?.role === 'admin' ? (
          <AdminDashboardScreen onLogout={handleLogout} />
        ) : (
          <NavigationContainer>
            <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
            <Tab.Navigator
              screenOptions={{
                tabBarActiveTintColor: '#3B82F6',
                tabBarInactiveTintColor: '#6B7280',
                headerShown: false,
                tabBarStyle: styles.tabBar
              }}
            >
              <Tab.Screen 
                name="Dashboard" 
                children={() => <DashboardScreen user={user} />}
                options={{ 
                  tabBarLabel: 'Home',
                  tabBarIcon: () => <Text style={styles.tabIcon}>🏠</Text>
                }}
              />
              <Tab.Screen 
                name="Map" 
                component={MapScreen}
                options={{ 
                  tabBarIcon: () => <Text style={styles.tabIcon}>🗺️</Text>
                }}
              />
              <Tab.Screen 
                name="Wallet" 
                component={WalletScreen}
                options={{ 
                  tabBarIcon: () => <Text style={styles.tabIcon}>💰</Text>
                }}
              />
              <Tab.Screen 
                name="Safety" 
                component={SafetyScreen}
                options={{ 
                  tabBarIcon: () => <Text style={styles.tabIcon}>🛡️</Text>
                }}
              />
              <Tab.Screen 
                name="Profile" 
                children={() => <ProfileScreen user={user} onLogout={handleLogout} />}
                options={{ 
                  tabBarIcon: () => <Text style={styles.tabIcon}>👤</Text>
                }}
              />
            </Tab.Navigator>
          </NavigationContainer>
        );
      default:
        return <AuthScreen onLogin={handleLogin} />;
    }
  };

  return (
    <ErrorProvider>
      <View style={styles.appContainer}>
        <ErrorToastWrapper />
        {renderApp()}
        <PermissionsModal 
          visible={showPermissions} 
          onAllow={handlePermissionsAllow} 
        />
      </View>
    </ErrorProvider>
  );
};

const ErrorToastWrapper = () => {
  const { error, clearError } = useError();
  return <ErrorToast error={error} onClose={clearError} />;
};
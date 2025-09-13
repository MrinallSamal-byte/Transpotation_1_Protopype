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
  const [incidents, setIncidents] = useState(mockIncidents);
  const [refreshing, setRefreshing] = useState(false);

  const adminViews = [
    { id: 'Overview', name: 'Overview', icon: '📊' },
    { id: 'Traffic', name: 'Traffic Monitor', icon: '🚦' },
    { id: 'Incidents', name: 'Incidents', icon: '⚠️' },
    { id: 'Revenue', name: 'Revenue', icon: '💰' },
    { id: 'Users', name: 'Users', icon: '👥' },
    { id: 'System', name: 'System Health', icon: '🖥️' }
  ];

  const trafficData = [
    { route: 'NH-16 Bhubaneswar', speed: 58, status: 'normal' },
    { route: 'Cuttack Ring Road', speed: 42, status: 'slow' },
    { route: 'Janpath Road', speed: 28, status: 'congested' },
    { route: 'Kalinga Stadium Road', speed: 65, status: 'normal' },
    { route: 'Patia-Infocity Road', speed: 38, status: 'slow' },
    { route: 'Airport Road', speed: 72, status: 'normal' }
  ];

  const recentViolations = [
    { plate: 'OD 02 AB 1234', type: 'Speeding', location: 'NH-16', amount: 500, status: 'Paid' },
    { plate: 'OD 01 C 5678', type: 'Red Light', location: 'Janpath', amount: 1000, status: 'Pending' },
    { plate: 'OD 05 XY 9876', type: 'Parking', location: 'Mall', amount: 200, status: 'Paid' }
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate live data update
    setAdminStats(prev => ({
      ...prev,
      vehiclesOnline: prev.vehiclesOnline + Math.floor(Math.random() * 21) - 10,
      avgSpeed: Math.max(30, prev.avgSpeed + Math.floor(Math.random() * 5) - 2)
    }));
    setTimeout(() => setRefreshing(false), 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setAdminStats(prev => ({
        ...prev,
        vehiclesOnline: prev.vehiclesOnline + Math.floor(Math.random() * 21) - 10,
        avgSpeed: Math.max(30, prev.avgSpeed + Math.floor(Math.random() * 5) - 2)
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderOverview = () => (
    <ScrollView
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 }}>
        <StatCard title="Vehicles Online" value={adminStats.vehiclesOnline.toLocaleString()} unit="" color="#3B82F6" />
        <StatCard title="Daily Revenue" value={`₹${(adminStats.dailyRevenue/100000).toFixed(1)}L`} unit="" color="#10B981" />
        <StatCard title="Active Incidents" value={adminStats.activeIncidents} unit="" color="#EF4444" />
        <StatCard title="Total Users" value={adminStats.totalUsers.toLocaleString()} unit="" color="#8B5CF6" />
        <StatCard title="Avg Speed" value={adminStats.avgSpeed} unit=" km/h" color="#F59E0B" />
        <StatCard title="System Health" value={adminStats.systemHealth} unit="%" color="#10B981" />
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Live Traffic Monitor</Text>
        {trafficData.map((route, i) => {
          const bgColor = route.speed > 50 ? '#D1FAE5' : route.speed > 35 ? '#FEF3C7' : '#FEE2E2';
          const textColor = route.speed > 50 ? '#10B981' : route.speed > 35 ? '#F59E0B' : '#EF4444';
          const statusIcon = route.speed > 50 ? '🟢' : route.speed > 35 ? '🟡' : '🔴';
          
          return (
            <View key={i} style={{
              backgroundColor: bgColor,
              padding: 12,
              borderRadius: 8,
              marginBottom: 8,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <Text style={{ fontSize: 16, marginRight: 8 }}>{statusIcon}</Text>
                <View>
                  <Text style={{ fontWeight: '600' }}>{route.route}</Text>
                  <Text style={{ fontSize: 12, color: '#6B7280', textTransform: 'capitalize' }}>
                    {route.status} traffic
                  </Text>
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: textColor }}>
                  {route.speed} km/h
                </Text>
                <Text style={{ fontSize: 10, color: '#6B7280' }}>Avg Speed</Text>
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Recent Violations</Text>
        {recentViolations.map((violation, i) => (
          <View key={i} style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: i < recentViolations.length - 1 ? 1 : 0,
            borderBottomColor: '#E5E7EB'
          }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '600' }}>{violation.plate}</Text>
              <Text style={{ fontSize: 12, color: '#6B7280' }}>
                {violation.type} - {violation.location}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontWeight: 'bold' }}>₹{violation.amount}</Text>
              <Text style={{
                fontSize: 10,
                color: violation.status === 'Paid' ? '#10B981' : '#EF4444'
              }}>
                {violation.status}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderIncidents = () => (
    <ScrollView>
      <View style={styles.card}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text style={styles.subHeader}>Incident Management</Text>
          <View style={{ flexDirection: 'row' }}>
            <View style={{
              backgroundColor: '#FEE2E2',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
              marginRight: 8,
            }}>
              <Text style={{ fontSize: 10, fontWeight: '600', color: '#991B1B' }}>
                {incidents.filter(i => i.status === 'Active').length} Active
              </Text>
            </View>
            <View style={{
              backgroundColor: '#FEF3C7',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
            }}>
              <Text style={{ fontSize: 10, fontWeight: '600', color: '#92400E' }}>
                {incidents.filter(i => i.status === 'Dispatched').length} Dispatched
              </Text>
            </View>
          </View>
        </View>

        {incidents.map(incident => (
          <View key={incident.id} style={{
            backgroundColor: '#F9FAFB',
            padding: 12,
            borderRadius: 8,
            marginBottom: 8,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', marginBottom: 4 }}>
                  INC{String(incident.id).padStart(3, '0')} - {incident.type}
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>
                  📍 {incident.location}
                </Text>
                <Text style={{ fontSize: 10, color: '#9CA3AF' }}>
                  ⏰ {incident.time}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <View style={{
                  backgroundColor: incident.severity === 'High' ? '#EF4444' : 
                                 incident.severity === 'Medium' ? '#F59E0B' : '#10B981',
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 12,
                  marginBottom: 4,
                }}>
                  <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '600' }}>
                    {incident.severity}
                  </Text>
                </View>
                <View style={{
                  backgroundColor: incident.status === 'Active' ? '#EF4444' : 
                                 incident.status === 'Dispatched' ? '#F59E0B' : '#10B981',
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 12,
                }}>
                  <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '600' }}>
                    {incident.status}
                  </Text>
                </View>
              </View>
            </View>
            
            {incident.status === 'Active' && (
              <TouchableOpacity style={{
                backgroundColor: '#3B82F6',
                paddingVertical: 8,
                paddingHorizontal: 16,
                borderRadius: 6,
                alignSelf: 'flex-start',
              }}>
                <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>
                  Dispatch
                </Text>
              </TouchableOpacity>
            )}
            
            {incident.status === 'Dispatched' && (
              <TouchableOpacity style={{
                backgroundColor: '#10B981',
                paddingVertical: 8,
                paddingHorizontal: 16,
                borderRadius: 6,
                alignSelf: 'flex-start',
              }}>
                <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>
                  Resolve
                </Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderTrafficMonitor = () => (
    <ScrollView>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 }}>
        <StatCard title="Avg Speed" value={adminStats.avgSpeed} unit=" km/h" color="#3B82F6" />
        <StatCard title="Active Vehicles" value="18.7K" unit="" color="#10B981" />
        <StatCard title="Incidents" value={trafficData.filter(t => t.status === 'congested').length} unit="" color="#EF4444" />
        <StatCard title="Toll Booths" value="24" unit="" color="#8B5CF6" />
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Live Traffic Status</Text>
        {trafficData.map((route, i) => {
          const bgColor = route.speed > 50 ? '#D1FAE5' : route.speed > 35 ? '#FEF3C7' : '#FEE2E2';
          const textColor = route.speed > 50 ? '#10B981' : route.speed > 35 ? '#F59E0B' : '#EF4444';
          const statusIcon = route.speed > 50 ? '🟢' : route.speed > 35 ? '🟡' : '🔴';
          
          return (
            <View key={i} style={{
              backgroundColor: bgColor,
              padding: 16,
              borderRadius: 8,
              marginBottom: 8,
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <Text style={{ fontSize: 20, marginRight: 12 }}>{statusIcon}</Text>
                  <View>
                    <Text style={{ fontWeight: '600', fontSize: 16 }}>{route.route}</Text>
                    <Text style={{ fontSize: 12, color: '#6B7280', textTransform: 'capitalize' }}>
                      {route.status} traffic
                    </Text>
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontSize: 24, fontWeight: 'bold', color: textColor }}>
                    {route.speed} km/h
                  </Text>
                  <Text style={{ fontSize: 12, color: '#6B7280' }}>Avg Speed</Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Prediction Accuracy</Text>
        <View style={{ flexDirection: 'row' }}>
          <View style={[styles.statCard, { flex: 1, backgroundColor: '#D1FAE5' }]}>
            <Text style={[styles.statValue, { color: '#10B981' }]}>92.3%</Text>
            <Text style={[styles.statLabel, { color: '#065F46' }]}>Overall Accuracy</Text>
          </View>
          <View style={[styles.statCard, { flex: 1, backgroundColor: '#DBEAFE' }]}>
            <Text style={[styles.statValue, { color: '#3B82F6' }]}>±3.2</Text>
            <Text style={[styles.statLabel, { color: '#1E40AF' }]}>Avg Error (km/h)</Text>
          </View>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#F3E8FF' }]}>
          <Text style={[styles.statValue, { color: '#8B5CF6' }]}>15min</Text>
          <Text style={[styles.statLabel, { color: '#6B21A8' }]}>Prediction Window</Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderRevenue = () => (
    <ScrollView>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 }}>
        <StatCard title="Total Revenue" value="₹58.5L" unit="" color="#10B981" />
        <StatCard title="Monthly Growth" value="8.5" unit="%" color="#3B82F6" />
        <StatCard title="Toll Revenue" value="₹485K" unit="" color="#8B5CF6" />
        <StatCard title="Fine Revenue" value="₹188K" unit="" color="#F59E0B" />
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Revenue Sources</Text>
        {[
          { name: 'Toll Collection', amount: 485000, percentage: 65, color: '#10B981' },
          { name: 'Traffic Fines', amount: 187500, percentage: 25, color: '#3B82F6' },
          { name: 'Parking Fees', amount: 74700, percentage: 10, color: '#8B5CF6' }
        ].map((source, i) => (
          <View key={i} style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: source.color,
                marginRight: 12,
              }} />
              <Text style={{ fontWeight: '600' }}>{source.name}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontWeight: 'bold' }}>₹{(source.amount/1000).toFixed(0)}K</Text>
              <Text style={{ fontSize: 12, color: '#6B7280' }}>{source.percentage}%</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Revenue Analytics</Text>
        <View style={{ flexDirection: 'row' }}>
          <View style={[styles.statCard, { flex: 1, backgroundColor: '#D1FAE5' }]}>
            <Text style={[styles.statValue, { color: '#10B981' }]}>₹195K</Text>
            <Text style={[styles.statLabel, { color: '#065F46' }]}>Daily Average</Text>
          </View>
          <View style={[styles.statCard, { flex: 1, backgroundColor: '#DBEAFE' }]}>
            <Text style={[styles.statValue, { color: '#3B82F6' }]}>₹70.2M</Text>
            <Text style={[styles.statLabel, { color: '#1E40AF' }]}>Projected Annual</Text>
          </View>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#F3E8FF' }]}>
          <Text style={[styles.statValue, { color: '#8B5CF6' }]}>{adminStats.vehiclesOnline.toLocaleString()}</Text>
          <Text style={[styles.statLabel, { color: '#6B21A8' }]}>Revenue Sources</Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderUsers = () => (
    <ScrollView>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 }}>
        <StatCard title="Total Users" value="47,850" unit="" color="#8B5CF6" />
        <StatCard title="Active Users" value="13,420" unit="" color="#10B981" />
        <StatCard title="New Today" value="38" unit="" color="#3B82F6" />
        <StatCard title="Avg Session" value="32" unit=" min" color="#F59E0B" />
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Recent Users</Text>
        {[
          { name: 'Rajesh Kumar', email: 'rajesh@example.com', status: 'Active', time: '2 hours ago' },
          { name: 'Priya Patel', email: 'priya@example.com', status: 'Active', time: '5 hours ago' },
          { name: 'Amit Singh', email: 'amit@example.com', status: 'Inactive', time: '8 hours ago' },
          { name: 'Sneha Reddy', email: 'sneha@example.com', status: 'Active', time: '12 hours ago' },
          { name: 'Vikram Sharma', email: 'vikram@example.com', status: 'Active', time: '1 day ago' }
        ].map((user, i) => (
          <View key={i} style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: i < 4 ? 1 : 0,
            borderBottomColor: '#E5E7EB'
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: '#3B82F6',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12,
              }}>
                <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' }}>
                  {user.name.charAt(0)}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600' }}>{user.name}</Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>{user.email}</Text>
              </View>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <View style={{
                backgroundColor: user.status === 'Active' ? '#D1FAE5' : '#F3F4F6',
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 12,
                marginBottom: 4,
              }}>
                <Text style={{
                  fontSize: 10,
                  fontWeight: '600',
                  color: user.status === 'Active' ? '#065F46' : '#6B7280'
                }}>
                  {user.status}
                </Text>
              </View>
              <Text style={{ fontSize: 10, color: '#9CA3AF' }}>{user.time}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>User Statistics</Text>
        <View style={{ flexDirection: 'row' }}>
          <View style={[styles.statCard, { flex: 1, backgroundColor: '#EBF8FF' }]}>
            <Text style={[styles.statValue, { color: '#3B82F6' }]}>4,250</Text>
            <Text style={[styles.statLabel, { color: '#1E40AF' }]}>Premium Users</Text>
          </View>
          <View style={[styles.statCard, { flex: 1, backgroundColor: '#D1FAE5' }]}>
            <Text style={[styles.statValue, { color: '#10B981' }]}>85%</Text>
            <Text style={[styles.statLabel, { color: '#065F46' }]}>Retention Rate</Text>
          </View>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#DBEAFE' }]}>
          <Text style={[styles.statValue, { color: '#3B82F6' }]}>28%</Text>
          <Text style={[styles.statLabel, { color: '#1E40AF' }]}>Active Rate</Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderSystemHealth = () => (
    <ScrollView>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 }}>
        <StatCard title="System Health" value={adminStats.systemHealth} unit="%" color="#10B981" />
        <StatCard title="Database" value="99.9" unit="%" color="#3B82F6" />
        <StatCard title="API Response" value="45" unit=" ms" color="#8B5CF6" />
        <StatCard title="CPU Usage" value="23" unit="%" color="#F59E0B" />
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>System Services</Text>
        {[
          { name: 'Authentication Service', status: 'Online', uptime: '99.9%' },
          { name: 'Payment Gateway', status: 'Online', uptime: '99.8%' },
          { name: 'GPS Tracking', status: 'Online', uptime: '99.7%' },
          { name: 'Notification Service', status: 'Online', uptime: '99.9%' },
          { name: 'Analytics Engine', status: 'Online', uptime: '99.6%' }
        ].map((service, i) => (
          <View key={i} style={{
            backgroundColor: '#D1FAE5',
            padding: 12,
            borderRadius: 8,
            marginBottom: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: '#10B981',
                marginRight: 12,
              }} />
              <Text style={{ fontWeight: '600' }}>{service.name}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ color: '#10B981', fontWeight: '600' }}>{service.status}</Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>{service.uptime} uptime</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Server Metrics</Text>
        {[
          { name: 'Memory Usage', value: 67, color: '#3B82F6' },
          { name: 'Disk Usage', value: 45, color: '#10B981' },
          { name: 'Network I/O', value: 32, color: '#8B5CF6' }
        ].map((metric, i) => (
          <View key={i} style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text style={{ fontWeight: '500' }}>{metric.name}</Text>
              <Text style={{ fontSize: 12, color: '#6B7280' }}>{metric.value}%</Text>
            </View>
            <View style={{
              height: 6,
              backgroundColor: '#E5E7EB',
              borderRadius: 3,
            }}>
              <View style={{
                width: `${metric.value}%`,
                height: 6,
                backgroundColor: metric.color,
                borderRadius: 3,
              }} />
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>Recent System Events</Text>
        {[
          { time: '2 mins ago', event: 'Database backup completed successfully', type: 'success' },
          { time: '15 mins ago', event: 'SSL certificate renewed', type: 'info' },
          { time: '1 hour ago', event: 'System maintenance completed', type: 'success' },
          { time: '3 hours ago', event: 'High traffic detected - auto-scaling triggered', type: 'warning' }
        ].map((log, i) => (
          <View key={i} style={{
            backgroundColor: log.type === 'success' ? '#D1FAE5' : 
                           log.type === 'warning' ? '#FEF3C7' : '#DBEAFE',
            padding: 12,
            borderRadius: 8,
            marginBottom: 8,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Text style={{ fontWeight: '600', flex: 1 }}>{log.event}</Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>{log.time}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderContent = () => {
    switch(activeView) {
      case 'Overview': return renderOverview();
      case 'Incidents': return renderIncidents();
      case 'Traffic': return renderTrafficMonitor();
      case 'Revenue': return renderRevenue();
      case 'Users': return renderUsers();
      case 'System': return renderSystemHealth();
      default: return renderOverview();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <Text style={[styles.header, { marginBottom: 0 }]}>Smart Transport Admin</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: '#10B981',
            marginRight: 8,
          }} />
          <Text style={{ fontSize: 12, fontWeight: '600' }}>System Online</Text>
          <TouchableOpacity
            onPress={onLogout}
            style={{
              backgroundColor: '#EF4444',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 6,
              marginLeft: 12,
            }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Navigation Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
        }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}
      >
        {adminViews.map(view => (
          <TouchableOpacity
            key={view.id}
            onPress={() => setActiveView(view.id)}
            style={{
              backgroundColor: activeView === view.id ? '#3B82F6' : '#F3F4F6',
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 20,
              marginRight: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 14, marginRight: 4 }}>{view.icon}</Text>
            <Text style={{
              color: activeView === view.id ? '#FFFFFF' : '#374151',
              fontSize: 12,
              fontWeight: '600'
            }}>
              {view.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Content */}
      <View style={{ flex: 1 }}>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
};
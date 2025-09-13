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
  const [loading, setLoading] = useState(false);
  const { showError } = useError();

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
    { plate: 'OD 05 XY 9876', type: 'Parking', location: 'Esplanade', amount: 200, status: 'Paid' },
  ];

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

  const AdminStatCard = ({ title, value, unit, color, icon }) => (
    <View style={[styles.adminStatCard, { borderLeftColor: color }]}>
      <View style={styles.adminStatHeader}>
        <Text style={styles.adminStatIcon}>{icon}</Text>
        <Text style={styles.adminStatTitle}>{title}</Text>
      </View>
      <Text style={styles.adminStatValue}>{value}{unit}</Text>
    </View>
  );

  const renderOverview = () => (
    <ScrollView style={styles.adminContent}>
      <View style={styles.adminStatsGrid}>
        <AdminStatCard 
          title="Vehicles Online" 
          value={adminStats.vehiclesOnline.toLocaleString()} 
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
          icon="⚠️" 
        />
        <AdminStatCard 
          title="Total Users" 
          value={adminStats.totalUsers.toLocaleString()} 
          unit="" 
          color="#8B5CF6" 
          icon="👥" 
        />
        <AdminStatCard 
          title="Avg Speed" 
          value={adminStats.avgSpeed} 
          unit=" km/h" 
          color="#F59E0B" 
          icon="🚦" 
        />
        <AdminStatCard 
          title="System Health" 
          value={adminStats.systemHealth} 
          unit="%" 
          color="#10B981" 
          icon="🖥️" 
        />
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Live Traffic Monitor</Text>
        {trafficData.map((route, i) => {
          const bgColor = route.speed > 50 ? '#DCFCE7' : 
                         route.speed > 35 ? '#FEF3C7' : '#FEE2E2';
          const textColor = route.speed > 50 ? '#16A34A' : 
                           route.speed > 35 ? '#D97706' : '#DC2626';
          return (
            <View key={i} style={[styles.trafficItem, { backgroundColor: bgColor }]}>
              <Text style={styles.trafficRoute}>{route.route}</Text>
              <Text style={[styles.trafficSpeed, { color: textColor }]}>{route.speed} km/h</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Recent Violations</Text>
        {recentViolations.map((violation, i) => (
          <View key={i} style={styles.violationItem}>
            <View style={styles.violationLeft}>
              <Text style={styles.violationPlate}>{violation.plate}</Text>
              <Text style={styles.violationDetails}>{violation.type} - {violation.location}</Text>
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
    </ScrollView>
  );

  const renderIncidents = () => (
    <ScrollView style={styles.adminContent}>
      <View style={styles.incidentHeader}>
        <Text style={styles.adminSectionTitle}>Incident Management</Text>
        <View style={styles.incidentStats}>
          <View style={styles.incidentStat}>
            <Text style={styles.incidentStatValue}>{incidents.filter(i => i.status === 'Active').length}</Text>
            <Text style={styles.incidentStatLabel}>Active</Text>
          </View>
          <View style={styles.incidentStat}>
            <Text style={styles.incidentStatValue}>{incidents.filter(i => i.status === 'Dispatched').length}</Text>
            <Text style={styles.incidentStatLabel}>Dispatched</Text>
          </View>
        </View>
      </View>

      {incidents.map(incident => (
        <View key={incident.id} style={styles.incidentCard}>
          <View style={styles.incidentHeader}>
            <Text style={styles.incidentId}>{incident.id}</Text>
            <View style={[
              styles.incidentSeverity,
              incident.severity === 'High' ? styles.severityHigh :
              incident.severity === 'Medium' ? styles.severityMedium : styles.severityLow
            ]}>
              <Text style={styles.incidentSeverityText}>{incident.severity}</Text>
            </View>
          </View>
          <Text style={styles.incidentType}>{incident.type}</Text>
          <Text style={styles.incidentLocation}>{incident.location}</Text>
          <Text style={styles.incidentTime}>{incident.reported}</Text>
          <View style={styles.incidentActions}>
            <View style={[
              styles.incidentStatus,
              incident.status === 'Active' ? styles.statusActive :
              incident.status === 'Dispatched' ? styles.statusDispatched : styles.statusResolved
            ]}>
              <Text style={styles.incidentStatusText}>{incident.status}</Text>
            </View>
            {incident.status === 'Active' && (
              <TouchableOpacity style={styles.dispatchButton}>
                <Text style={styles.dispatchButtonText}>Dispatch</Text>
              </TouchableOpacity>
            )}
            {incident.status === 'Dispatched' && (
              <TouchableOpacity style={styles.resolveButton}>
                <Text style={styles.resolveButtonText}>Resolve</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}
    </ScrollView>
  );

  const renderTrafficMonitor = () => (
    <ScrollView style={styles.adminContent}>
      <View style={styles.adminStatsGrid}>
        <AdminStatCard title="Avg Speed" value={adminStats.avgSpeed} unit=" km/h" color="#3B82F6" icon="🚦" />
        <AdminStatCard title="Active Vehicles" value="18.7K" unit="" color="#10B981" icon="🚗" />
        <AdminStatCard title="Incidents" value={trafficData.filter(t => t.status === 'congested').length} unit="" color="#EF4444" icon="⚠️" />
        <AdminStatCard title="Toll Booths" value="24" unit="" color="#8B5CF6" icon="🛣️" />
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Live Traffic Status</Text>
        {trafficData.map((route, i) => {
          const bgColor = route.speed > 50 ? '#DCFCE7' : 
                         route.speed > 35 ? '#FEF3C7' : '#FEE2E2';
          const textColor = route.speed > 50 ? '#16A34A' : 
                           route.speed > 35 ? '#D97706' : '#DC2626';
          const statusIcon = route.speed > 50 ? '🟢' : route.speed > 35 ? '🟡' : '🔴';
          return (
            <View key={i} style={[styles.trafficStatusItem, { backgroundColor: bgColor }]}>
              <View style={styles.trafficStatusLeft}>
                <Text style={styles.trafficStatusIcon}>{statusIcon}</Text>
                <View>
                  <Text style={styles.trafficStatusRoute}>{route.route}</Text>
                  <Text style={styles.trafficStatusText}>{route.status} traffic</Text>
                </View>
              </View>
              <View style={styles.trafficStatusRight}>
                <Text style={[styles.trafficStatusSpeed, { color: textColor }]}>{route.speed} km/h</Text>
                <Text style={styles.trafficStatusLabel}>Avg Speed</Text>
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Prediction Accuracy</Text>
        <View style={styles.predictionStats}>
          <View style={styles.predictionStat}>
            <Text style={styles.predictionValue}>92.3%</Text>
            <Text style={styles.predictionLabel}>Overall Accuracy</Text>
          </View>
          <View style={styles.predictionStat}>
            <Text style={styles.predictionValue}>±3.2</Text>
            <Text style={styles.predictionLabel}>Avg Error (km/h)</Text>
          </View>
          <View style={styles.predictionStat}>
            <Text style={styles.predictionValue}>15min</Text>
            <Text style={styles.predictionLabel}>Prediction Window</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderRevenue = () => (
    <ScrollView style={styles.adminContent}>
      <View style={styles.adminStatsGrid}>
        <AdminStatCard title="Total Revenue" value="₹58.5L" unit="" color="#10B981" icon="💰" />
        <AdminStatCard title="Monthly Growth" value="8.5" unit="%" color="#3B82F6" icon="📈" />
        <AdminStatCard title="Toll Revenue" value="₹485K" unit="" color="#8B5CF6" icon="🛣️" />
        <AdminStatCard title="Fine Revenue" value="₹188K" unit="" color="#F59E0B" icon="⚠️" />
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Revenue Sources</Text>
        {[
          { name: 'Toll Collection', amount: 485000, percentage: 65, color: '#10B981' },
          { name: 'Traffic Fines', amount: 187500, percentage: 25, color: '#3B82F6' },
          { name: 'Parking Fees', amount: 74700, percentage: 10, color: '#8B5CF6' }
        ].map((source, i) => (
          <View key={i} style={styles.revenueSourceItem}>
            <View style={styles.revenueSourceLeft}>
              <View style={[styles.revenueSourceColor, { backgroundColor: source.color }]} />
              <Text style={styles.revenueSourceName}>{source.name}</Text>
            </View>
            <View style={styles.revenueSourceRight}>
              <Text style={styles.revenueSourceAmount}>₹{(source.amount/1000).toFixed(0)}K</Text>
              <Text style={styles.revenueSourcePercentage}>{source.percentage}%</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Revenue Analytics</Text>
        <View style={styles.revenueAnalytics}>
          <View style={styles.revenueAnalyticItem}>
            <Text style={styles.revenueAnalyticValue}>₹195K</Text>
            <Text style={styles.revenueAnalyticLabel}>Daily Average</Text>
          </View>
          <View style={styles.revenueAnalyticItem}>
            <Text style={styles.revenueAnalyticValue}>₹70.2M</Text>
            <Text style={styles.revenueAnalyticLabel}>Projected Annual</Text>
          </View>
          <View style={styles.revenueAnalyticItem}>
            <Text style={styles.revenueAnalyticValue}>18,765</Text>
            <Text style={styles.revenueAnalyticLabel}>Revenue Sources</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderUsers = () => (
    <ScrollView style={styles.adminContent}>
      <View style={styles.adminStatsGrid}>
        <AdminStatCard title="Total Users" value="47,850" unit="" color="#8B5CF6" icon="👥" />
        <AdminStatCard title="Active Users" value="13,420" unit="" color="#10B981" icon="🟢" />
        <AdminStatCard title="New Today" value="38" unit="" color="#3B82F6" icon="➕" />
        <AdminStatCard title="Avg Session" value="32" unit=" min" color="#F59E0B" icon="⏱️" />
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Recent Users</Text>
        {[
          { name: 'Rajesh Kumar', email: 'rajesh@example.com', status: 'Active', time: '2 hours ago' },
          { name: 'Priya Patel', email: 'priya@example.com', status: 'Active', time: '5 hours ago' },
          { name: 'Amit Singh', email: 'amit@example.com', status: 'Inactive', time: '8 hours ago' },
          { name: 'Sneha Reddy', email: 'sneha@example.com', status: 'Active', time: '12 hours ago' }
        ].map((user, i) => (
          <View key={i} style={styles.userItem}>
            <View style={styles.userAvatar}>
              <Text style={styles.userAvatarText}>{user.name.charAt(0)}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
            <View style={styles.userStatus}>
              <View style={[
                styles.userStatusBadge,
                user.status === 'Active' ? styles.userStatusActive : styles.userStatusInactive
              ]}>
                <Text style={styles.userStatusText}>{user.status}</Text>
              </View>
              <Text style={styles.userTime}>{user.time}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>User Statistics</Text>
        <View style={styles.userStats}>
          <View style={styles.userStatItem}>
            <Text style={styles.userStatValue}>4,250</Text>
            <Text style={styles.userStatLabel}>Premium Users</Text>
          </View>
          <View style={styles.userStatItem}>
            <Text style={styles.userStatValue}>85%</Text>
            <Text style={styles.userStatLabel}>Retention Rate</Text>
          </View>
          <View style={styles.userStatItem}>
            <Text style={styles.userStatValue}>28%</Text>
            <Text style={styles.userStatLabel}>Active Rate</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderSystemHealth = () => (
    <ScrollView style={styles.adminContent}>
      <View style={styles.adminStatsGrid}>
        <AdminStatCard title="System Health" value="98" unit="%" color="#10B981" icon="🖥️" />
        <AdminStatCard title="Database" value="99.9" unit="%" color="#3B82F6" icon="💾" />
        <AdminStatCard title="API Response" value="45" unit=" ms" color="#8B5CF6" icon="⚡" />
        <AdminStatCard title="CPU Usage" value="23" unit="%" color="#F59E0B" icon="🔧" />
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>System Services</Text>
        {[
          { name: 'Authentication Service', status: 'Online', uptime: '99.9%' },
          { name: 'Payment Gateway', status: 'Online', uptime: '99.8%' },
          { name: 'GPS Tracking', status: 'Online', uptime: '99.7%' },
          { name: 'Notification Service', status: 'Online', uptime: '99.9%' },
          { name: 'Analytics Engine', status: 'Online', uptime: '99.6%' }
        ].map((service, i) => (
          <View key={i} style={styles.serviceItem}>
            <View style={styles.serviceLeft}>
              <View style={styles.serviceStatus} />
              <Text style={styles.serviceName}>{service.name}</Text>
            </View>
            <View style={styles.serviceRight}>
              <Text style={styles.serviceStatusText}>{service.status}</Text>
              <Text style={styles.serviceUptime}>{service.uptime} uptime</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.adminSectionTitle}>Recent System Events</Text>
        {[
          { time: '2 mins ago', event: 'Database backup completed successfully', type: 'success' },
          { time: '15 mins ago', event: 'SSL certificate renewed', type: 'info' },
          { time: '1 hour ago', event: 'System maintenance completed', type: 'success' },
          { time: '3 hours ago', event: 'High traffic detected - auto-scaling triggered', type: 'warning' }
        ].map((log, i) => (
          <View key={i} style={[
            styles.systemEvent,
            log.type === 'success' ? styles.systemEventSuccess :
            log.type === 'warning' ? styles.systemEventWarning : styles.systemEventInfo
          ]}>
            <Text style={styles.systemEventText}>{log.event}</Text>
            <Text style={styles.systemEventTime}>{log.time}</Text>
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
      
      <View style={styles.adminHeader}>
        <Text style={styles.adminTitle}>Smart Transport Admin</Text>
        <View style={styles.adminHeaderRight}>
          <View style={styles.systemStatus}>
            <View style={styles.systemStatusDot} />
            <Text style={styles.systemStatusText}>System Online</Text>
          </View>
          <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.adminNavigation}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {adminViews.map(view => (
            <TouchableOpacity 
              key={view.id}
              style={[styles.adminNavItem, activeView === view.id && styles.adminNavItemActive]}
              onPress={() => setActiveView(view.id)}
            >
              <Text style={styles.adminNavIcon}>{view.icon}</Text>
              <Text style={[styles.adminNavText, activeView === view.id && styles.adminNavTextActive]}>
                {view.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {renderContent()}
    </SafeAreaView>
  );
};
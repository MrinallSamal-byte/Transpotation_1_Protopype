// Map Screen
const MapScreen = () => {
  const [selectedRoute, setSelectedRoute] = useState('fastest');
  const [showTraffic, setShowTraffic] = useState(true);
  const [activeTrip, setActiveTrip] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);

  const routes = [
    { id: 'fastest', name: 'Fastest Route', time: '28 min', distance: '15.2 km', tolls: '₹45' },
    { id: 'shortest', name: 'Shortest Route', time: '35 min', distance: '12.8 km', tolls: '₹30' },
    { id: 'eco', name: 'Eco Route', time: '32 min', distance: '14.1 km', tolls: '₹35' }
  ];

  const nearbyPOIs = [
    { name: 'Fuel Station', distance: '0.8 km', type: 'fuel' },
    { name: 'Rest Area', distance: '2.1 km', type: 'rest' },
    { name: 'Hospital', distance: '1.5 km', type: 'hospital' },
    { name: 'Police Station', distance: '3.2 km', type: 'police' }
  ];

  const chargingStations = [
    { id: 1, name: 'Tata Power Charging', location: 'KIIT Square', available: 3, total: 5, distance: '1.2 km' },
    { id: 2, name: 'ChargeZone', location: 'Esplanade One Mall', available: 1, total: 4, distance: '3.5 km' },
    { id: 3, name: 'Ather Grid', location: 'Patia', available: 2, total: 3, distance: '2.8 km' },
  ];

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const permission = Platform.OS === 'ios' 
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE 
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      
      const result = await request(permission);
      if (result === RESULTS.GRANTED) {
        getCurrentLocation();
      }
    } catch (error) {
      console.log('Location permission error:', error);
    }
  };

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        setCurrentLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => console.log('Location error:', error),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView>
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={styles.header}>Live Map & Navigation</Text>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                onPress={() => setShowTraffic(!showTraffic)}
                style={{
                  backgroundColor: showTraffic ? '#10B981' : '#E5E7EB',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 6,
                  marginRight: 8,
                }}
              >
                <Text style={{ color: showTraffic ? '#FFFFFF' : '#374151', fontSize: 12 }}>
                  Traffic
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setActiveTrip(!activeTrip)}
                style={{
                  backgroundColor: activeTrip ? '#EF4444' : '#3B82F6',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 12 }}>
                  {activeTrip ? 'End Trip' : 'Start Trip'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={{
            height: 200,
            backgroundColor: '#E5E7EB',
            borderRadius: 8,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <Text style={{ fontSize: 48, marginBottom: 8 }}>🗺️</Text>
            <Text style={styles.subHeader}>Interactive Map</Text>
            <Text style={styles.text}>Real-time vehicle tracking and navigation</Text>
            {activeTrip && (
              <View style={{
                position: 'absolute',
                top: 16,
                left: 16,
                backgroundColor: '#FFFFFF',
                padding: 8,
                borderRadius: 6,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}>
                <Text style={{ fontSize: 12, fontWeight: '600' }}>🔴 Live Trip Active</Text>
                <Text style={{ fontSize: 10, color: '#3B82F6' }}>Speed: 65 km/h</Text>
                <Text style={{ fontSize: 10, color: '#10B981' }}>ETA: 22 min</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Route Options</Text>
          {routes.map(route => (
            <TouchableOpacity
              key={route.id}
              onPress={() => setSelectedRoute(route.id)}
              style={{
                backgroundColor: selectedRoute === route.id ? '#EBF8FF' : '#F9FAFB',
                borderWidth: selectedRoute === route.id ? 2 : 1,
                borderColor: selectedRoute === route.id ? '#3B82F6' : '#E5E7EB',
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
              }}
            >
              <Text style={{ fontWeight: '600', color: '#374151' }}>{route.name}</Text>
              <Text style={{ fontSize: 12, color: '#6B7280' }}>{route.time} • {route.distance}</Text>
              <Text style={{ fontSize: 12, color: '#3B82F6' }}>{route.tolls} tolls</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Nearby Points</Text>
          {nearbyPOIs.map((poi, i) => (
            <View key={i} style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 8,
              borderBottomWidth: i < nearbyPOIs.length - 1 ? 1 : 0,
              borderBottomColor: '#E5E7EB'
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ marginRight: 8 }}>
                  {poi.type === 'fuel' ? '⛽' : poi.type === 'rest' ? '🛏️' : poi.type === 'hospital' ? '🏥' : '👮'}
                </Text>
                <Text style={{ fontWeight: '500' }}>{poi.name}</Text>
              </View>
              <Text style={{ fontSize: 12, color: '#6B7280' }}>{poi.distance}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Charging Stations</Text>
          {chargingStations.map(station => (
            <View key={station.id} style={{
              backgroundColor: '#F9FAFB',
              padding: 12,
              borderRadius: 8,
              marginBottom: 8,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', color: '#374151' }}>{station.name}</Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>{station.location} • {station.distance}</Text>
                <Text style={{ fontSize: 12, color: '#10B981' }}>
                  {station.available}/{station.total} available
                </Text>
              </View>
              <TouchableOpacity style={{
                backgroundColor: '#10B981',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
              }}>
                <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>Navigate</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Live Traffic Alerts</Text>
          <View style={{ backgroundColor: '#FEE2E2', padding: 12, borderRadius: 8, marginBottom: 8 }}>
            <Text style={{ fontWeight: '600', color: '#991B1B' }}>🚨 Accident Alert</Text>
            <Text style={{ fontSize: 14, color: '#DC2626' }}>NH-16 near Cuttack - 15 min delay</Text>
          </View>
          <View style={{ backgroundColor: '#FEF3C7', padding: 12, borderRadius: 8, marginBottom: 8 }}>
            <Text style={{ fontWeight: '600', color: '#92400E' }}>⚠️ Heavy Traffic</Text>
            <Text style={{ fontSize: 14, color: '#B45309' }}>Janpath Road - Slow moving</Text>
          </View>
          <View style={{ backgroundColor: '#DBEAFE', padding: 12, borderRadius: 8 }}>
            <Text style={{ fontWeight: '600', color: '#1E40AF' }}>🚧 Road Work</Text>
            <Text style={{ fontSize: 14, color: '#2563EB' }}>Airport Road - Lane closure</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Wallet Screen
const WalletScreen = ({ user }) => {
  const [walletBalance, setWalletBalance] = useState(1250.75);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [autoTopup, setAutoTopup] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState(1);
  const [userVehicles, setUserVehicles] = useState(mockVehicles);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [refreshing, setRefreshing] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [customAmount, setCustomAmount] = useState('');

  const filters = [
    { id: 'all', name: 'All' },
    { id: 'toll', name: 'Tolls' },
    { id: 'topup', name: 'Top-ups' },
    { id: 'parking', name: 'Parking' },
  ];

  const quickAmounts = [500, 1000, 2000, 5000];

  const monthlySpending = [
    { category: 'Tolls', amount: 2450, percentage: 65, color: '#3B82F6' },
    { category: 'Parking', amount: 890, percentage: 24, color: '#10B981' },
    { category: 'Fines', amount: 420, percentage: 11, color: '#EF4444' }
  ];

  const selectedVehicle = userVehicles.find(v => v.id === selectedVehicleId);

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const filteredTransactions = transactions.filter(t => {
    if (selectedFilter === 'all') return true;
    return t.type.toLowerCase().includes(selectedFilter);
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={styles.header}>Digital Wallet</Text>
            <View style={{ flexDirection: 'row' }}>
              {filters.map(filter => (
                <TouchableOpacity
                  key={filter.id}
                  onPress={() => setSelectedFilter(filter.id)}
                  style={{
                    backgroundColor: selectedFilter === filter.id ? '#3B82F6' : '#E5E7EB',
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 4,
                    marginLeft: 4,
                  }}
                >
                  <Text style={{
                    color: selectedFilter === filter.id ? '#FFFFFF' : '#374151',
                    fontSize: 10,
                    fontWeight: '600'
                  }}>
                    {filter.name}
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
                    onPress={() => {
                      setSelectedVehicleId(vehicle.id);
                      setWalletBalance(vehicle.wallet_balance);
                    }}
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
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Text style={styles.statLabel}>Current Balance</Text>
              <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
                <Text style={{ fontSize: 16 }}>{showBalance ? '👁️' : '🙈'}</Text>
              </TouchableOpacity>
            </View>
            <Text style={[styles.statValue, { fontSize: 28, color: '#3B82F6' }]}>
              {showBalance ? `₹${walletBalance.toFixed(2)}` : '₹****'}
            </Text>
            <Text style={[styles.statLabel, { marginTop: 4 }]}>Available for transactions</Text>
            {selectedVehicle && (
              <Text style={[styles.statLabel, { fontSize: 10, marginTop: 4 }]}>
                {selectedVehicle.name} ({selectedVehicle.plate})
              </Text>
            )}
          </View>
          <StatCard title="This Month" value="₹3,760" unit="" color="#EF4444" />
        </View>

        <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
          <StatCard title="Daily Average" value="₹125" unit="" color="#8B5CF6" />
          <StatCard title="Savings" value="₹245" unit="" color="#10B981" />
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Add Funds</Text>
          <TouchableOpacity
            onPress={() => setShowAddFunds(!showAddFunds)}
            style={styles.button}
          >
            <Text style={styles.buttonText}>💳 Add Money</Text>
          </TouchableOpacity>

          {showAddFunds && (
            <View style={{ marginTop: 16, backgroundColor: '#F9FAFB', padding: 16, borderRadius: 8 }}>
              <Text style={[styles.text, { marginBottom: 8 }]}>Quick Amounts</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 }}>
                {quickAmounts.map(amount => (
                  <TouchableOpacity
                    key={amount}
                    onPress={() => setCustomAmount(amount.toString())}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderWidth: 1,
                      borderColor: '#D1D5DB',
                      paddingVertical: 8,
                      paddingHorizontal: 16,
                      borderRadius: 6,
                      marginRight: 8,
                      marginBottom: 8,
                    }}
                  >
                    <Text style={{ fontSize: 14, fontWeight: '600' }}>₹{amount}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={[styles.text, { marginBottom: 8 }]}>Custom Amount</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter amount"
                value={customAmount}
                onChangeText={setCustomAmount}
                keyboardType="numeric"
              />

              <TouchableOpacity style={[styles.button, { backgroundColor: '#10B981' }]}>
                <Text style={styles.buttonText}>Add ₹{customAmount || '0'}</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={{ marginTop: 16 }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#F9FAFB',
              padding: 12,
              borderRadius: 8,
            }}>
              <View>
                <Text style={{ fontWeight: '600' }}>Auto Top-up</Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>Add ₹500 when balance < ₹100</Text>
              </View>
              <Switch
                value={autoTopup}
                onValueChange={setAutoTopup}
                trackColor={{ false: '#D1D5DB', true: '#10B981' }}
                thumbColor={autoTopup ? '#FFFFFF' : '#FFFFFF'}
              />
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Transaction History</Text>
          {filteredTransactions.map((transaction, i) => (
            <View key={i} style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 12,
              borderBottomWidth: i < filteredTransactions.length - 1 ? 1 : 0,
              borderBottomColor: '#E5E7EB'
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: transaction.type === 'Top-up' ? '#D1FAE5' : '#FEE2E2',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                }}>
                  <Text style={{ fontSize: 16 }}>
                    {transaction.type === 'Toll' ? '🚗' : transaction.type === 'Top-up' ? '💰' : '🅿️'}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '600', color: '#374151' }}>{transaction.type}</Text>
                  <Text style={{ fontSize: 12, color: '#6B7280' }}>{transaction.location}</Text>
                  <Text style={{ fontSize: 10, color: '#9CA3AF' }}>{transaction.date}</Text>
                </View>
              </View>
              <Text style={{
                fontWeight: 'bold',
                color: transaction.type === 'Top-up' ? '#10B981' : '#EF4444'
              }}>
                {transaction.type === 'Top-up' ? '+' : ''}₹{Math.abs(transaction.amount).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Spending Analysis</Text>
          {monthlySpending.map((item, i) => (
            <View key={i} style={{
              backgroundColor: '#F9FAFB',
              padding: 12,
              borderRadius: 8,
              marginBottom: 8,
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: item.color,
                    marginRight: 8,
                  }} />
                  <Text style={{ fontWeight: '600' }}>{item.category}</Text>
                </View>
                <Text style={{ fontWeight: 'bold' }}>₹{item.amount.toLocaleString()}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{
                  flex: 1,
                  height: 6,
                  backgroundColor: '#E5E7EB',
                  borderRadius: 3,
                  marginRight: 8,
                }}>
                  <View style={{
                    width: `${item.percentage}%`,
                    height: 6,
                    backgroundColor: item.color,
                    borderRadius: 3,
                  }} />
                </View>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>{item.percentage}%</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.subHeader}>Quick Pay</Text>
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>🛣️ Pay Toll</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
            <Text style={styles.text}>🅿️ Pay Parking</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ paddingVertical: 12 }}>
            <Text style={styles.text}>⛽ Fuel Payment</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
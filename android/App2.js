// Map Screen
const MapScreen = () => {
  const [location, setLocation] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState('fastest');
  const [showTraffic, setShowTraffic] = useState(true);
  const [activeTrip, setActiveTrip] = useState(false);
  const [chargingStations] = useState([
    { id: 1, name: 'Tata Power Charging', location: 'KIIT Square', available: 3, total: 5, distance: '1.2 km' },
    { id: 2, name: 'ChargeZone', location: 'Esplanade One Mall', available: 1, total: 4, distance: '3.5 km' },
    { id: 3, name: 'Ather Grid', location: 'Patia', available: 2, total: 3, distance: '2.8 km' }
  ]);

  const routes = [
    { id: 'fastest', name: 'Fastest Route', time: '28 min', distance: '15.2 km', tolls: '₹45' },
    { id: 'shortest', name: 'Shortest Route', time: '35 min', distance: '12.8 km', tolls: '₹30' },
    { id: 'eco', name: 'Eco Route', time: '32 min', distance: '14.1 km', tolls: '₹35' }
  ];

  useEffect(() => {
    Geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => console.log(error),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.mapHeader}>
          <Text style={styles.mapTitle}>🗺️ Live Map & Navigation</Text>
          <View style={styles.mapControls}>
            <TouchableOpacity 
              style={[styles.controlButton, showTraffic && styles.controlButtonActive]}
              onPress={() => setShowTraffic(!showTraffic)}
            >
              <Text style={[styles.controlButtonText, showTraffic && styles.controlButtonTextActive]}>
                Traffic Layer
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.controlButton, activeTrip ? styles.controlButtonDanger : styles.controlButtonPrimary]}
              onPress={() => setActiveTrip(!activeTrip)}
            >
              <Text style={styles.controlButtonText}>
                {activeTrip ? 'End Trip' : 'Start Trip'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapPlaceholderText}>🗺️ Interactive Map</Text>
            <Text style={styles.mapSubtext}>Real-time vehicle tracking and navigation</Text>
            {activeTrip && (
              <View style={styles.liveTripIndicator}>
                <Text style={styles.liveTripText}>🔴 Live Trip Active</Text>
              </View>
            )}
          </View>
          
          {location && (
            <View style={styles.locationInfo}>
              <Text style={styles.locationText}>📍 Current Location</Text>
              <Text style={styles.coordinates}>
                Lat: {location.latitude.toFixed(6)}, Lng: {location.longitude.toFixed(6)}
              </Text>
            </View>
          )}

          {activeTrip && (
            <View style={styles.tripInfo}>
              <Text style={styles.tripInfoText}>Current Speed: <Text style={styles.highlight}>65 km/h</Text></Text>
              <Text style={styles.tripInfoText}>ETA: <Text style={styles.highlight}>22 min</Text></Text>
            </View>
          )}
        </View>

        <View style={styles.routeOptions}>
          <Text style={styles.sectionTitle}>Route Options</Text>
          {routes.map(route => (
            <TouchableOpacity 
              key={route.id} 
              style={[
                styles.routeCard, 
                selectedRoute === route.id && styles.routeCardSelected
              ]}
              onPress={() => setSelectedRoute(route.id)}
            >
              <Text style={styles.routeName}>{route.name}</Text>
              <Text style={styles.routeDetails}>{route.time} • {route.distance}</Text>
              <Text style={styles.routeTolls}>{route.tolls} tolls</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.chargingStations}>
          <Text style={styles.sectionTitle}>⚡ Charging Stations</Text>
          {chargingStations.map(station => (
            <View key={station.id} style={styles.stationCard}>
              <View style={styles.stationInfo}>
                <Text style={styles.stationName}>{station.name}</Text>
                <Text style={styles.stationLocation}>{station.location} • {station.distance}</Text>
                <Text style={styles.stationAvailability}>
                  {station.available}/{station.total} available
                </Text>
              </View>
              <TouchableOpacity style={styles.navigateButton}>
                <Text style={styles.navigateButtonText}>Navigate</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.trafficAlerts}>
          <Text style={styles.sectionTitle}>🚨 Live Traffic Alerts</Text>
          <View style={styles.alertItem}>
            <Text style={styles.alertType}>🚨 Accident Alert</Text>
            <Text style={styles.alertDescription}>NH-16 near Cuttack - 15 min delay</Text>
          </View>
          <View style={styles.alertItem}>
            <Text style={styles.alertType}>⚠️ Heavy Traffic</Text>
            <Text style={styles.alertDescription}>Janpath Road - Slow moving</Text>
          </View>
          <View style={styles.alertItem}>
            <Text style={styles.alertType}>🚧 Road Work</Text>
            <Text style={styles.alertDescription}>Airport Road - Lane closure</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Wallet Screen
const WalletScreen = () => {
  const [balance, setBalance] = useState(1250.75);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [autoTopup, setAutoTopup] = useState(false);
  const [transactions] = useState([
    { id: 1, type: 'Toll', amount: -65, location: 'NH-16, Bhubaneswar', date: '2025-01-07 10:15 AM' },
    { id: 2, type: 'Top-up', amount: 500, location: 'Online Payment', date: '2025-01-06 08:00 PM' },
    { id: 3, type: 'Toll', amount: -40, location: 'Puri-Konark Marine Drive', date: '2025-01-05 01:20 PM' },
    { id: 4, type: 'Fine', amount: -200, location: 'Speed Violation - NH-16', date: '2025-01-04 02:30 PM' },
    { id: 5, type: 'Top-up', amount: 1000, location: 'UPI Payment', date: '2025-01-03 09:45 AM' }
  ]);

  const filters = [
    { id: 'all', name: 'All' },
    { id: 'toll', name: 'Tolls' },
    { id: 'topup', name: 'Top-ups' },
    { id: 'fine', name: 'Fines' }
  ];

  const monthlySpending = [
    { category: 'Tolls', amount: 2450, percentage: 65, color: '#3B82F6' },
    { category: 'Parking', amount: 890, percentage: 24, color: '#10B981' },
    { category: 'Fines', amount: 420, percentage: 11, color: '#EF4444' }
  ];

  const addFunds = (amount) => {
    setBalance(prev => prev + amount);
    setShowAddFunds(false);
    Alert.alert('Success', `₹${amount} added to wallet`);
  };

  const filteredTransactions = transactions.filter(tx => 
    selectedFilter === 'all' || tx.type.toLowerCase().includes(selectedFilter)
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.pageTitle}>💰 Digital Wallet</Text>
        
        <View style={styles.filterContainer}>
          {filters.map(filter => (
            <TouchableOpacity 
              key={filter.id}
              style={[
                styles.filterButton, 
                selectedFilter === filter.id && styles.filterButtonActive
              ]}
              onPress={() => setSelectedFilter(filter.id)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedFilter === filter.id && styles.filterButtonTextActive
              ]}>
                {filter.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.balanceCards}>
          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Current Balance</Text>
            <Text style={styles.balanceAmount}>₹{balance.toFixed(2)}</Text>
            <Text style={styles.balanceSubtext}>Available for transactions</Text>
          </View>
          
          <View style={styles.statsCards}>
            <View style={styles.statsMiniCard}>
              <Text style={styles.statsLabel}>This Month</Text>
              <Text style={[styles.statsValue, { color: '#EF4444' }]}>₹3,760</Text>
              <Text style={styles.statsSubtext}>Total spent</Text>
            </View>
            <View style={styles.statsMiniCard}>
              <Text style={styles.statsLabel}>Savings</Text>
              <Text style={[styles.statsValue, { color: '#10B981' }]}>₹245</Text>
              <Text style={styles.statsSubtext}>From eco driving</Text>
            </View>
          </View>
        </View>

        <View style={styles.walletActions}>
          <TouchableOpacity 
            style={styles.addFundsButton} 
            onPress={() => setShowAddFunds(true)}
          >
            <Text style={styles.addFundsButtonText}>💰 Add Funds</Text>
          </TouchableOpacity>
          
          <View style={styles.autoTopupContainer}>
            <Text style={styles.autoTopupLabel}>Auto Top-up</Text>
            <Switch
              value={autoTopup}
              onValueChange={setAutoTopup}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor={autoTopup ? '#FFFFFF' : '#FFFFFF'}
            />
          </View>
        </View>

        <View style={styles.spendingAnalysis}>
          <Text style={styles.sectionTitle}>Monthly Spending</Text>
          {monthlySpending.map((item, i) => (
            <View key={i} style={styles.spendingItem}>
              <View style={styles.spendingLeft}>
                <View style={[styles.spendingIndicator, { backgroundColor: item.color }]} />
                <Text style={styles.spendingCategory}>{item.category}</Text>
              </View>
              <View style={styles.spendingRight}>
                <View style={styles.spendingBar}>
                  <View 
                    style={[
                      styles.spendingBarFill, 
                      { width: `${item.percentage}%`, backgroundColor: item.color }
                    ]} 
                  />
                </View>
                <Text style={styles.spendingAmount}>₹{item.amount}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.transactionsList}>
          <Text style={styles.sectionTitle}>Transaction History</Text>
          {filteredTransactions.map(tx => (
            <View key={tx.id} style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <Text style={styles.transactionIcon}>
                  {tx.type === 'Toll' ? '🚗' : 
                   tx.type === 'Top-up' ? '💰' : 
                   tx.type === 'Fine' ? '⚠️' : '💳'}
                </Text>
                <View>
                  <Text style={styles.transactionType}>{tx.type}</Text>
                  <Text style={styles.transactionLocation}>{tx.location}</Text>
                  <Text style={styles.transactionDate}>{tx.date}</Text>
                </View>
              </View>
              <View style={styles.transactionRight}>
                <Text style={[
                  styles.transactionAmount,
                  { color: tx.amount > 0 ? '#10B981' : '#EF4444' }
                ]}>
                  {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toFixed(2)}
                </Text>
                <Text style={styles.transactionBalance}>
                  Balance: ₹{(balance + (tx.amount * tx.id)).toFixed(2)}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.quickPay}>
          <Text style={styles.sectionTitle}>Quick Pay</Text>
          <TouchableOpacity style={styles.quickPayButton}>
            <Text style={styles.quickPayText}>🛣️ Pay Toll</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickPayButton}>
            <Text style={styles.quickPayText}>🅿️ Pay Parking</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickPayButton}>
            <Text style={styles.quickPayText}>⛽ Fuel Payment</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.rewards}>
          <Text style={styles.sectionTitle}>Rewards & Offers</Text>
          <View style={styles.rewardCard}>
            <Text style={styles.rewardTitle}>🎉 Cashback Offer</Text>
            <Text style={styles.rewardDescription}>Get 5% back on next 5 toll payments</Text>
          </View>
          <View style={styles.rewardCard}>
            <Text style={styles.rewardTitle}>🌱 Eco Bonus</Text>
            <Text style={styles.rewardDescription}>Earned ₹45 this month from eco driving</Text>
          </View>
        </View>
      </ScrollView>

      <Modal visible={showAddFunds} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.addFundsModal}>
            <Text style={styles.modalTitle}>Add Funds</Text>
            <Text style={styles.modalSubtitle}>Select amount to add to your wallet</Text>
            
            <View style={styles.amountGrid}>
              {[500, 1000, 2000, 5000].map(amount => (
                <TouchableOpacity 
                  key={amount}
                  style={styles.amountButton}
                  onPress={() => addFunds(amount)}
                >
                  <Text style={styles.amountButtonText}>₹{amount}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <TouchableOpacity 
              style={styles.modalCloseButton}
              onPress={() => setShowAddFunds(false)}
            >
              <Text style={styles.modalCloseButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
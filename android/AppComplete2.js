// Map Screen
const MapScreen = () => {
  const [selectedRoute, setSelectedRoute] = useState('fastest');
  const [showTraffic, setShowTraffic] = useState(true);
  const [activeTrip, setActiveTrip] = useState(false);
  
  const routes = [
    { id: 'fastest', name: 'Fastest Route', time: '28 min', distance: '15.2 km', tolls: '₹45' },
    { id: 'shortest', name: 'Shortest Route', time: '35 min', distance: '12.8 km', tolls: '₹30' },
    { id: 'eco', name: 'Eco Route', time: '32 min', distance: '14.1 km', tolls: '₹35' }
  ];
  
  const nearbyPOIs = [
    { name: 'Fuel Station', distance: '0.8 km', type: 'fuel', icon: '⛽' },
    { name: 'Rest Area', distance: '2.1 km', type: 'rest', icon: '🛏️' },
    { name: 'Hospital', distance: '1.5 km', type: 'hospital', icon: '🏥' },
    { name: 'Police Station', distance: '3.2 km', type: 'police', icon: '👮' }
  ];
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView style={styles.scrollView}>
        <View style={styles.mapHeader}>
          <Text style={styles.pageTitle}>Live Map & Navigation</Text>
          <View style={styles.mapControls}>
            <TouchableOpacity 
              style={[styles.controlButton, showTraffic && styles.controlButtonActive]}
              onPress={() => setShowTraffic(!showTraffic)}
            >
              <Text style={[styles.controlButtonText, showTraffic && styles.controlButtonTextActive]}>
                Traffic
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.controlButton, activeTrip ? styles.controlButtonDanger : styles.controlButtonPrimary]}
              onPress={() => setActiveTrip(!activeTrip)}
            >
              <Text style={styles.controlButtonTextWhite}>
                {activeTrip ? 'End Trip' : 'Start Trip'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapIcon}>🗺️</Text>
            <Text style={styles.mapTitle}>Interactive Map</Text>
            <Text style={styles.mapSubtitle}>Real-time vehicle tracking and navigation</Text>
            {activeTrip && (
              <View style={styles.liveTripIndicator}>
                <Text style={styles.liveTripText}>🔴 Live Trip Active</Text>
              </View>
            )}
          </View>
          {activeTrip && (
            <View style={styles.tripInfo}>
              <Text style={styles.tripInfoText}>Current Speed: <Text style={styles.tripInfoValue}>65 km/h</Text></Text>
              <Text style={styles.tripInfoText}>ETA: <Text style={styles.tripInfoValue}>22 min</Text></Text>
            </View>
          )}
        </View>
        
        <View style={styles.routeOptions}>
          <Text style={styles.sectionTitle}>Route Options</Text>
          {routes.map(route => (
            <TouchableOpacity 
              key={route.id} 
              style={[styles.routeCard, selectedRoute === route.id && styles.routeCardSelected]}
              onPress={() => setSelectedRoute(route.id)}
            >
              <Text style={styles.routeName}>{route.name}</Text>
              <Text style={styles.routeDetails}>{route.time} • {route.distance}</Text>
              <Text style={styles.routeTolls}>{route.tolls} tolls</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.nearbyPoints}>
          <Text style={styles.sectionTitle}>Nearby Points</Text>
          {nearbyPOIs.map((poi, i) => (
            <View key={i} style={styles.poiItem}>
              <View style={styles.poiLeft}>
                <Text style={styles.poiIcon}>{poi.icon}</Text>
                <Text style={styles.poiName}>{poi.name}</Text>
              </View>
              <Text style={styles.poiDistance}>{poi.distance}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.chargingStations}>
          <Text style={styles.sectionTitle}>Charging Stations</Text>
          {mockChargingStations.map(station => (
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
          <Text style={styles.sectionTitle}>Live Traffic Alerts</Text>
          <View style={[styles.alertItem, styles.alertDanger]}>
            <Text style={styles.alertItemTitle}>🚨 Accident Alert</Text>
            <Text style={styles.alertItemText}>NH-16 near Cuttack - 15 min delay</Text>
          </View>
          <View style={[styles.alertItem, styles.alertWarning]}>
            <Text style={styles.alertItemTitle}>⚠️ Heavy Traffic</Text>
            <Text style={styles.alertItemText}>Janpath Road - Slow moving</Text>
          </View>
          <View style={[styles.alertItem, styles.alertInfo]}>
            <Text style={styles.alertItemTitle}>🚧 Road Work</Text>
            <Text style={styles.alertItemText}>Airport Road - Lane closure</Text>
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
  const [selectedVehicleId, setSelectedVehicleId] = useState(101);
  const [transactions, setTransactions] = useState(mockTransactions);
  
  const filters = [
    { id: 'all', name: 'All' },
    { id: 'toll', name: 'Tolls' },
    { id: 'topup', name: 'Top-ups' }
  ];
  
  const monthlySpending = [
    { category: 'Tolls', amount: 2450, percentage: 65, color: '#3B82F6' },
    { category: 'Parking', amount: 890, percentage: 24, color: '#10B981' },
    { category: 'Fines', amount: 420, percentage: 11, color: '#EF4444' }
  ];
  
  const filteredTransactions = transactions.filter(t => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'toll') return t.type === 'Toll';
    if (selectedFilter === 'topup') return t.type === 'Top-up';
    return true;
  });
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView style={styles.scrollView}>
        <View style={styles.walletHeader}>
          <Text style={styles.pageTitle}>Digital Wallet</Text>
          <View style={styles.filterButtons}>
            {filters.map(filter => (
              <TouchableOpacity 
                key={filter.id}
                style={[styles.filterButton, selectedFilter === filter.id && styles.filterButtonActive]}
                onPress={() => setSelectedFilter(filter.id)}
              >
                <Text style={[styles.filterButtonText, selectedFilter === filter.id && styles.filterButtonTextActive]}>
                  {filter.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.walletStats}>
          <View style={styles.balanceCard}>
            <Text style={styles.balanceTitle}>Current Balance</Text>
            <Text style={styles.balanceAmount}>₹{walletBalance.toFixed(2)}</Text>
            <Text style={styles.balanceSubtitle}>Available for transactions</Text>
            <Text style={styles.vehicleInfo}>Tata Nexon EV (OD 02 AB 1234)</Text>
          </View>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statItemTitle}>This Month</Text>
              <Text style={[styles.statItemValue, { color: '#EF4444' }]}>₹3,760</Text>
              <Text style={styles.statItemLabel}>Total spent</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statItemTitle}>Savings</Text>
              <Text style={[styles.statItemValue, { color: '#10B981' }]}>₹245</Text>
              <Text style={styles.statItemLabel}>From eco driving</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.walletActions}>
          <Text style={styles.sectionTitle}>Wallet Actions</Text>
          <TouchableOpacity 
            style={styles.addFundsButton}
            onPress={() => setShowAddFunds(!showAddFunds)}
          >
            <Text style={styles.addFundsButtonText}>💰 Add Funds</Text>
          </TouchableOpacity>
          
          {showAddFunds && (
            <View style={styles.fundAmounts}>
              {[500, 1000, 2000, 5000].map(amount => (
                <TouchableOpacity key={amount} style={styles.amountButton}>
                  <Text style={styles.amountButtonText}>₹{amount}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          
          <View style={styles.autoTopupContainer}>
            <Text style={styles.autoTopupLabel}>Auto Top-up</Text>
            <Switch
              value={autoTopup}
              onValueChange={setAutoTopup}
              trackColor={{ false: '#D1D5DB', true: '#10B981' }}
              thumbColor={autoTopup ? '#FFFFFF' : '#F3F4F6'}
            />
          </View>
        </View>
        
        <View style={styles.transactionHistory}>
          <Text style={styles.sectionTitle}>Transaction History</Text>
          {filteredTransactions.map((transaction, i) => (
            <View key={i} style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <Text style={styles.transactionIcon}>
                  {transaction.type === 'Toll' ? '🚗' : 
                   transaction.type === 'Top-up' ? '💰' : '⚠️'}
                </Text>
                <View>
                  <Text style={styles.transactionType}>{transaction.type}</Text>
                  <Text style={styles.transactionLocation}>{transaction.location}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
              </View>
              <View style={styles.transactionRight}>
                <Text style={[
                  styles.transactionAmount,
                  { color: transaction.amount > 0 ? '#10B981' : '#EF4444' }
                ]}>
                  {transaction.amount > 0 ? '+' : ''}₹{Math.abs(transaction.amount).toFixed(2)}
                </Text>
                <Text style={styles.transactionBalance}>
                  Balance: ₹{(walletBalance + (transaction.amount * transaction.id)).toFixed(2)}
                </Text>
              </View>
            </View>
          ))}
        </View>
        
        <View style={styles.monthlySpending}>
          <Text style={styles.sectionTitle}>Monthly Spending</Text>
          {monthlySpending.map((item, i) => (
            <View key={i} style={styles.spendingItem}>
              <View style={styles.spendingLeft}>
                <View style={[styles.spendingColor, { backgroundColor: item.color }]} />
                <Text style={styles.spendingCategory}>{item.category}</Text>
              </View>
              <View style={styles.spendingRight}>
                <View style={styles.spendingBar}>
                  <View 
                    style={[styles.spendingProgress, { 
                      width: `${item.percentage}%`, 
                      backgroundColor: item.color 
                    }]} 
                  />
                </View>
                <Text style={styles.spendingAmount}>₹{item.amount}</Text>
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
          <Text style={styles.sectionTitle}>Rewards</Text>
          <View style={styles.rewardItem}>
            <Text style={styles.rewardTitle}>🎉 Cashback Offer</Text>
            <Text style={styles.rewardText}>Get 5% back on next 5 toll payments</Text>
          </View>
          <View style={styles.rewardItem}>
            <Text style={styles.rewardTitle}>🌱 Eco Bonus</Text>
            <Text style={styles.rewardText}>Earned ₹45 this month</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
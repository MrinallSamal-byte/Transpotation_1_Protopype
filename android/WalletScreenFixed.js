// Fixed Wallet Screen
const WalletScreen = ({ user }) => {
  const [walletBalance, setWalletBalance] = useState(1250.75);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [autoTopup, setAutoTopup] = useState(false);
  const [transactions] = useState(mockTransactions);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  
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

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <ScrollView 
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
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
// Enhanced Wallet Page Component with detailed features
const EnhancedWalletPage = ({ user }) => {
    const [walletBalance, setWalletBalance] = useState(1250.75);
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [showAddFunds, setShowAddFunds] = useState(false);
    const [autoTopup, setAutoTopup] = useState(false);
    const [selectedVehicleId, setSelectedVehicleId] = useState(null);
    const [userVehicles, setUserVehicles] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showBalance, setShowBalance] = useState(true);
    const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
    const [showPaymentMethods, setShowPaymentMethods] = useState(false);
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('upi');
    const [customAmount, setCustomAmount] = useState('');
    const [showTransactionDetails, setShowTransactionDetails] = useState(null);
    const { showError } = useError();
    
    // Enhanced data structures
    const filters = [
        { id: 'all', name: 'All', icon: Filter },
        { id: 'toll', name: 'Tolls', icon: Car },
        { id: 'topup', name: 'Top-ups', icon: TrendingUp },
        { id: 'parking', name: 'Parking', icon: MapPin },
        { id: 'fine', name: 'Fines', icon: AlertTriangle }
    ];
    
    const timeRanges = [
        { id: '7d', name: '7 Days' },
        { id: '30d', name: '30 Days' },
        { id: '90d', name: '3 Months' },
        { id: '1y', name: '1 Year' }
    ];
    
    const monthlySpending = [
        { category: 'Tolls', amount: 2450, percentage: 65, trend: '+12%', color: 'bg-blue-500' },
        { category: 'Parking', amount: 890, percentage: 24, trend: '-5%', color: 'bg-green-500' },
        { category: 'Fines', amount: 420, percentage: 11, trend: '-18%', color: 'bg-red-500' }
    ];
    
    const walletStats = {
        totalSpent: 3760,
        avgDaily: 125,
        topCategory: 'Tolls',
        savingsThisMonth: 245,
        cashbackEarned: 89,
        loyaltyPoints: 1250
    };
    
    const paymentMethods = [
        { id: 'upi', name: 'UPI', icon: '📱', description: 'Instant payment via UPI' },
        { id: 'card', name: 'Credit/Debit Card', icon: '💳', description: 'Visa, Mastercard, RuPay' },
        { id: 'netbanking', name: 'Net Banking', icon: '🏦', description: 'All major banks supported' },
        { id: 'wallet', name: 'Digital Wallet', icon: '💰', description: 'Paytm, PhonePe, GPay' }
    ];
    
    const recentOffers = [
        { id: 1, title: '5% Cashback on Tolls', description: 'Valid till month end', type: 'cashback', active: true },
        { id: 2, title: 'Free Parking Sundays', description: 'At select malls', type: 'discount', active: true },
        { id: 3, title: 'Fuel Rewards', description: 'Earn points on fuel payments', type: 'points', active: false }
    ];

    // Enhanced wallet balance cards with more details
    const renderBalanceCards = () => (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center relative">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold">Current Balance</h3>
                    <button onClick={() => setShowBalance(!showBalance)} className="text-gray-400 hover:text-gray-600">
                        {showBalance ? <Eye size={16} /> : <EyeOff size={16} />}
                    </button>
                </div>
                <p className="text-4xl font-bold text-indigo-600 mb-2">
                    {showBalance ? `₹${walletBalance.toFixed(2)}` : '₹****'}
                </p>
                <p className="text-sm text-gray-500">Available for transactions</p>
                {selectedVehicle && (
                    <p className="text-xs text-gray-400 mt-2">
                        {selectedVehicle.name} ({selectedVehicle.plate})
                    </p>
                )}
                <div className="mt-3 flex items-center justify-center text-xs text-green-600">
                    <TrendingUp size={12} className="mr-1" />
                    +₹500 this week
                </div>
            </Card>
            
            <Card className="text-center">
                <h3 className="text-lg font-bold mb-2">This Month</h3>
                <p className="text-4xl font-bold text-red-600 mb-2">₹{walletStats.totalSpent.toLocaleString()}</p>
                <p className="text-sm text-gray-500">Total spent</p>
                <div className="mt-3 flex items-center justify-center text-xs text-red-600">
                    <TrendingDown size={12} className="mr-1" />
                    +12% vs last month
                </div>
            </Card>
            
            <Card className="text-center">
                <h3 className="text-lg font-bold mb-2">Daily Average</h3>
                <p className="text-4xl font-bold text-purple-600 mb-2">₹{walletStats.avgDaily}</p>
                <p className="text-sm text-gray-500">Spending per day</p>
                <div className="mt-3 flex items-center justify-center text-xs text-green-600">
                    <Target size={12} className="mr-1" />
                    Under budget
                </div>
            </Card>
            
            <Card className="text-center">
                <h3 className="text-lg font-bold mb-2">Savings</h3>
                <p className="text-4xl font-bold text-green-600 mb-2">₹{walletStats.savingsThisMonth}</p>
                <p className="text-sm text-gray-500">From eco driving</p>
                <div className="mt-3 flex items-center justify-center text-xs text-green-600">
                    <Gift size={12} className="mr-1" />
                    +₹{walletStats.cashbackEarned} cashback
                </div>
            </Card>
        </div>
    );

    // Enhanced spending analysis
    const renderSpendingAnalysis = () => (
        <Card>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Spending Analysis</h3>
                <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center">
                    <BarChart3 size={16} className="mr-1" />
                    View Report
                </button>
            </div>
            <div className="space-y-4">
                {monthlySpending.map((item, i) => (
                    <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center">
                                <div className={`w-4 h-4 rounded-full mr-3 ${item.color}`}></div>
                                <span className="font-medium">{item.category}</span>
                                <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                                    item.trend.startsWith('+') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                                }`}>
                                    {item.trend}
                                </span>
                            </div>
                            <span className="font-bold">₹{item.amount.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div className={`h-2 rounded-full ${item.color}`} style={{width: `${item.percentage}%`}}></div>
                            </div>
                            <span className="text-sm text-gray-500">{item.percentage}%</span>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-center">
                    <p className="text-sm text-gray-500">Cashback Earned</p>
                    <p className="text-lg font-bold text-green-600">₹{walletStats.cashbackEarned}</p>
                </div>
                <div className="text-center">
                    <p className="text-sm text-gray-500">Loyalty Points</p>
                    <p className="text-lg font-bold text-purple-600">{walletStats.loyaltyPoints}</p>
                </div>
                <div className="text-center">
                    <p className="text-sm text-gray-500">Top Category</p>
                    <p className="text-lg font-bold text-blue-600">{walletStats.topCategory}</p>
                </div>
            </div>
        </Card>
    );

    // Enhanced add funds section
    const renderAddFundsSection = () => (
        <Card>
            <h3 className="text-lg font-bold mb-4">Add Funds</h3>
            <div className="space-y-4">
                <button onClick={() => setShowAddFunds(!showAddFunds)}
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 flex items-center justify-center">
                    <CreditCard size={20} className="mr-2" />
                    Add Money
                </button>
                
                {showAddFunds && (
                    <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div>
                            <label className="block text-sm font-medium mb-2">Quick Amounts</label>
                            <div className="grid grid-cols-2 gap-2">
                                {[500, 1000, 2000, 5000].map(amount => (
                                    <button key={amount} 
                                        onClick={() => setCustomAmount(amount.toString())}
                                        className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 py-2 rounded text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
                                        ₹{amount}
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium mb-2">Custom Amount</label>
                            <input 
                                type="number" 
                                value={customAmount}
                                onChange={(e) => setCustomAmount(e.target.value)}
                                placeholder="Enter amount"
                                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium mb-2">Payment Method</label>
                            <button 
                                onClick={() => setShowPaymentMethods(!showPaymentMethods)}
                                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 flex items-center justify-between">
                                <span className="flex items-center">
                                    <span className="mr-2">{paymentMethods.find(p => p.id === selectedPaymentMethod)?.icon}</span>
                                    {paymentMethods.find(p => p.id === selectedPaymentMethod)?.name}
                                </span>
                                <ChevronRight size={16} />
                            </button>
                            
                            {showPaymentMethods && (
                                <div className="mt-2 space-y-2">
                                    {paymentMethods.map(method => (
                                        <button 
                                            key={method.id}
                                            onClick={() => {
                                                setSelectedPaymentMethod(method.id);
                                                setShowPaymentMethods(false);
                                            }}
                                            className="w-full p-3 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                                            <div className="flex items-center">
                                                <span className="mr-3 text-lg">{method.icon}</span>
                                                <div>
                                                    <p className="font-medium">{method.name}</p>
                                                    <p className="text-xs text-gray-500">{method.description}</p>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-medium">
                            Add ₹{customAmount || '0'}
                        </button>
                    </div>
                )}
                
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div>
                            <span className="text-sm font-medium">Auto Top-up</span>
                            <p className="text-xs text-gray-500">Add ₹500 when balance < ₹100</p>
                        </div>
                        <button onClick={() => setAutoTopup(!autoTopup)}
                            className={`w-12 h-6 rounded-full ${autoTopup ? 'bg-green-500' : 'bg-gray-300'} relative`}>
                            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${autoTopup ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                        </button>
                    </div>
                    
                    <button className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-between">
                        <div className="flex items-center">
                            <Download size={16} className="mr-2 text-gray-600" />
                            <span className="text-sm font-medium">Download Statement</span>
                        </div>
                        <ChevronRight size={16} className="text-gray-400" />
                    </button>
                </div>
            </div>
        </Card>
    );

    // Enhanced offers and rewards section
    const renderOffersSection = () => (
        <Card>
            <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold">Offers & Rewards</h3>
                <Star size={16} className="text-yellow-500" />
            </div>
            <div className="space-y-3">
                {recentOffers.map(offer => (
                    <div key={offer.id} className={`p-3 rounded-lg border-l-4 ${
                        offer.active 
                            ? offer.type === 'cashback' ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-500' :
                              offer.type === 'discount' ? 'bg-green-50 dark:bg-green-900/20 border-green-500' :
                              'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                            : 'bg-gray-50 dark:bg-gray-700/50 border-gray-300 opacity-60'
                    }`}>
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="flex items-center">
                                    <p className={`font-medium ${
                                        offer.active 
                                            ? offer.type === 'cashback' ? 'text-purple-700 dark:text-purple-300' :
                                              offer.type === 'discount' ? 'text-green-700 dark:text-green-300' :
                                              'text-blue-700 dark:text-blue-300'
                                            : 'text-gray-600 dark:text-gray-400'
                                    }`}>
                                        {offer.type === 'cashback' ? '💰' : offer.type === 'discount' ? '🎯' : '⭐'} {offer.title}
                                    </p>
                                    {offer.active && (
                                        <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Active</span>
                                    )}
                                </div>
                                <p className={`text-sm mt-1 ${
                                    offer.active 
                                        ? offer.type === 'cashback' ? 'text-purple-600 dark:text-purple-400' :
                                          offer.type === 'discount' ? 'text-green-600 dark:text-green-400' :
                                          'text-blue-600 dark:text-blue-400'
                                        : 'text-gray-500 dark:text-gray-500'
                                }`}>
                                    {offer.description}
                                </p>
                            </div>
                            {offer.active && (
                                <button className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
                                    Use Now
                                </button>
                            )}
                        </div>
                    </div>
                ))}
                
                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium">Loyalty Points</p>
                            <p className="text-xs text-gray-500">Redeem for rewards</p>
                        </div>
                        <div className="text-right">
                            <p className="text-lg font-bold text-purple-600">{walletStats.loyaltyPoints}</p>
                            <button className="text-xs text-indigo-600 hover:text-indigo-800">Redeem</button>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );

    return (
        <div className="space-y-6">
            {/* Header with filters */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Digital Wallet</h1>
                    {userVehicles.length > 1 && (
                        <div className="mt-2">
                            <label className="text-sm font-medium text-gray-600 dark:text-gray-400 mr-3">Select Vehicle:</label>
                            <select 
                                value={selectedVehicleId || ''} 
                                onChange={(e) => setSelectedVehicleId(parseInt(e.target.value))}
                                className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                {userVehicles.map(vehicle => (
                                    <option key={vehicle.id} value={vehicle.id}>
                                        {vehicle.name} ({vehicle.plate})
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}
                </div>
                <div className="flex flex-wrap gap-2">
                    {filters.map(filter => {
                        const Icon = filter.icon;
                        return (
                            <button key={filter.id} onClick={() => setSelectedFilter(filter.id)}
                                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition ${selectedFilter === filter.id ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                <Icon size={16} className="mr-1" />
                                {filter.name}
                            </button>
                        );
                    })}
                    <select 
                        value={selectedTimeRange} 
                        onChange={(e) => setSelectedTimeRange(e.target.value)}
                        className="px-3 py-2 rounded-lg text-sm bg-gray-200 dark:bg-gray-700 border-none focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        {timeRanges.map(range => (
                            <option key={range.id} value={range.id}>{range.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 space-y-6">
                    {renderBalanceCards()}
                    
                    {/* Transaction History */}
                    <Card>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Transaction History</h2>
                            {error && (
                                <button onClick={() => {}} className="flex items-center px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600">
                                    <RefreshCw size={14} className="mr-1" />
                                    Retry
                                </button>
                            )}
                        </div>
                        {/* Transaction list would go here */}
                    </Card>
                    
                    {renderSpendingAnalysis()}
                </div>
                
                <div className="space-y-4">
                    {renderAddFundsSection()}
                    
                    <Card>
                        <h3 className="font-bold mb-3">Quick Pay</h3>
                        <div className="space-y-2">
                            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                🛣️ Pay Toll
                            </button>
                            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                🅿️ Pay Parking
                            </button>
                            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                ⛽ Fuel Payment
                            </button>
                        </div>
                    </Card>
                    
                    {renderOffersSection()}
                </div>
            </div>
        </div>
    );
};
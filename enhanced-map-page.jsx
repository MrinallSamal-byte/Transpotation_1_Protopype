// Enhanced Map Page Component with detailed features

const EnhancedMapPage = ({ selectedVehicle }) => {
    const [activeTab, setActiveTab] = useState('live');
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [showTraffic, setShowTraffic] = useState(true);
    const [showSpeedCameras, setShowSpeedCameras] = useState(true);
    const [navigationMode, setNavigationMode] = useState(false);
    const [selectedPOI, setSelectedPOI] = useState(null);
    const [mapView, setMapView] = useState('standard');
    const [showWeatherLayer, setShowWeatherLayer] = useState(false);
    const [routePreferences, setRoutePreferences] = useState('balanced');
    const [searchQuery, setSearchQuery] = useState('');
    const [showSavedPlaces, setShowSavedPlaces] = useState(false);
    
    // Enhanced route data with more details
    const enhancedRoutes = [
        { 
            id: 1, name: 'Home to Office', distance: '12.5 km', time: '25 min', traffic: 'Medium', 
            toll: '₹45', fuelCost: '₹85', speedCameras: 3, co2: '2.1 kg', difficulty: 'Easy', 
            roadQuality: 'Good', elevation: '+45m', popularity: '85%', avgRating: 4.2,
            waypoints: ['Patia Square', 'Vani Vihar', 'Infocity'], alternateTime: '32 min'
        },
        { 
            id: 2, name: 'Office to Mall', distance: '8.2 km', time: '18 min', traffic: 'Low', 
            toll: '₹25', fuelCost: '₹55', speedCameras: 1, co2: '1.4 kg', difficulty: 'Easy', 
            roadQuality: 'Excellent', elevation: '+12m', popularity: '65%', avgRating: 4.5,
            waypoints: ['Saheed Nagar', 'Jaydev Vihar'], alternateTime: '22 min'
        },
        { 
            id: 3, name: 'Eco-Friendly Route', distance: '13.1 km', time: '28 min', traffic: 'Low', 
            toll: '₹30', fuelCost: '₹65', speedCameras: 2, co2: '1.8 kg', difficulty: 'Easy', 
            roadQuality: 'Good', elevation: '+25m', popularity: '45%', avgRating: 4.7,
            waypoints: ['Ring Road', 'Kalinga Nagar'], alternateTime: '35 min'
        }
    ];

    // Enhanced POI data with comprehensive information
    const detailedPOIs = [
        { 
            id: 1, type: 'fuel', name: 'Indian Oil Petrol Pump', distance: '0.8 km', icon: '⛽', 
            rating: 4.2, price: '₹102.5/L', open: true, hours: '24/7', 
            services: ['Fuel', 'Air', 'Wash', 'Convenience Store'], 
            phone: '+91 98765 43210', offers: ['5% cashback on cards'],
            waitTime: '2 min', fuelTypes: ['Petrol', 'Diesel', 'CNG'], 
            amenities: ['Restroom', 'ATM', 'Food Court'], reviews: 156,
            lastUpdated: '5 min ago', coordinates: '20.354, 85.818'
        },
        { 
            id: 2, type: 'parking', name: 'City Center Mall Parking', distance: '1.2 km', icon: '🅿️', 
            rating: 4.0, price: '₹20/hr', open: true, hours: '6 AM - 11 PM',
            services: ['Covered Parking', 'Security', 'EV Charging', 'Valet'], 
            phone: '+91 98765 43211', capacity: '450 spots', available: '120 spots',
            floors: 4, maxHeight: '2.1m', features: ['CCTV', 'Fire Safety', 'Disabled Access'],
            paymentMethods: ['Cash', 'Card', 'UPI', 'Wallet'], bookingAvailable: true
        },
        { 
            id: 3, type: 'hospital', name: 'AIIMS Bhubaneswar', distance: '3.5 km', icon: '🏥', 
            rating: 4.8, price: 'Emergency 24/7', open: true, hours: '24/7',
            services: ['Emergency', 'OPD', 'Pharmacy', 'Ambulance'], phone: '108',
            speciality: 'Multi-specialty', beds: 750, departments: 25,
            insurance: 'All major insurance accepted', parking: 'Available',
            emergencyWaitTime: '15 min', opdWaitTime: '45 min'
        }
    ];

    // Live traffic and incident data
    const liveIncidents = [
        { 
            id: 1, type: 'Accident', location: 'NH-16 near Cuttack Bridge', 
            severity: 'High', delay: '25 min', icon: '🚨', reported: '5 min ago',
            affectedLanes: 2, alternateRoute: 'Ring Road available', 
            description: 'Multi-vehicle collision, emergency services on site',
            estimatedClearance: '45 min', trafficDiversion: 'Active'
        },
        { 
            id: 2, type: 'Construction', location: 'Janpath Road Signal', 
            severity: 'Medium', delay: '10 min', icon: '🚧', reported: '2 hours ago',
            affectedLanes: 1, alternateRoute: 'Use parallel roads', 
            description: 'Road widening work in progress',
            estimatedCompletion: '3 days', workingHours: '9 AM - 6 PM'
        }
    ];

    // Weather information with driving conditions
    const detailedWeather = {
        current: { temp: '28°C', condition: 'Partly Cloudy', icon: '⛅', humidity: '65%' },
        visibility: '8 km', windSpeed: '12 km/h', uvIndex: 6, airQuality: 'Moderate',
        drivingConditions: 'Good', rainChance: '20%', sunrise: '6:15 AM', sunset: '6:45 PM',
        hourlyForecast: [
            { time: '12 PM', temp: '28°C', condition: '⛅', rain: '10%' },
            { time: '1 PM', temp: '30°C', condition: '☀️', rain: '5%' },
            { time: '2 PM', temp: '32°C', condition: '☀️', rain: '0%' },
            { time: '3 PM', temp: '31°C', condition: '⛅', rain: '15%' }
        ],
        alerts: ['UV levels high - use sun protection', 'Light rain possible after 4 PM']
    };

    // Saved places with categories
    const savedPlaces = [
        { id: 1, name: 'Home', address: 'Plot 123, Patia, Bhubaneswar', icon: '🏠', category: 'Personal', lastVisited: '2 hours ago', frequency: 'Daily' },
        { id: 2, name: 'Office', address: 'Infocity, Bhubaneswar', icon: '🏢', category: 'Work', lastVisited: '8 hours ago', frequency: 'Daily' },
        { id: 3, name: 'Mom\'s House', address: 'Unit 8, Bhubaneswar', icon: '❤️', category: 'Family', lastVisited: '3 days ago', frequency: 'Weekly' },
        { id: 4, name: 'Favorite Restaurant', address: 'Saheed Nagar, Bhubaneswar', icon: '🍽️', category: 'Food', lastVisited: '1 week ago', frequency: 'Monthly' }
    ];

    // Route analytics and insights
    const routeAnalytics = {
        popularTimes: [
            { time: '8 AM', usage: '90%', avgDelay: '15 min' },
            { time: '6 PM', usage: '85%', avgDelay: '20 min' },
            { time: '12 PM', usage: '45%', avgDelay: '5 min' }
        ],
        weeklyPattern: [
            { day: 'Mon', avgTime: '28 min', traffic: 'High' },
            { day: 'Tue', avgTime: '25 min', traffic: 'Medium' },
            { day: 'Wed', avgTime: '26 min', traffic: 'Medium' },
            { day: 'Thu', avgTime: '27 min', traffic: 'High' },
            { day: 'Fri', avgTime: '32 min', traffic: 'Very High' },
            { day: 'Sat', avgTime: '22 min', traffic: 'Low' },
            { day: 'Sun', avgTime: '20 min', traffic: 'Low' }
        ]
    };

    // Smart suggestions based on current conditions
    const smartSuggestions = [
        { 
            type: 'route', icon: '🚦', priority: 'high',
            message: 'Heavy traffic on NH-16. Use Ring Road to save 15 minutes.',
            action: 'Switch Route', savings: '15 min'
        },
        { 
            type: 'fuel', icon: '⛽', priority: 'medium',
            message: 'Fuel station 2 km ahead offers ₹2/L discount today.',
            action: 'Navigate', savings: '₹40'
        },
        { 
            type: 'weather', icon: '🌧️', priority: 'low',
            message: 'Rain expected in 30 minutes. Consider covered parking.',
            action: 'Plan Ahead', impact: 'Weather'
        }
    ];

    return (
        <div className="space-y-6">
            {/* Enhanced Search and Controls */}
            <div className="space-y-4">
                {/* Search Bar with Voice Input */}
                <div className="flex items-center space-x-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20}/>
                        <input 
                            type="text" 
                            placeholder="Search places, addresses, or coordinates..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-500">
                            🎤
                        </button>
                    </div>
                    <button className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                        Search
                    </button>
                    <button 
                        onClick={() => setShowSavedPlaces(!showSavedPlaces)} 
                        className={`px-4 py-3 rounded-lg font-medium transition flex items-center space-x-2 ${showSavedPlaces ? 'bg-purple-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
                    >
                        <span>⭐</span><span>Saved</span>
                    </button>
                </div>
                
                {/* Enhanced Tab Navigation */}
                <div className="flex flex-wrap gap-2 items-center justify-between">
                    <div className="flex gap-2">
                        {[
                            { id: 'live', icon: Activity, label: 'Live View' },
                            { id: 'routes', icon: MapPin, label: 'Routes' },
                            { id: 'nearby', icon: Search, label: 'Nearby' },
                            { id: 'weather', icon: Globe, label: 'Weather' },
                            { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
                            { id: 'saved', icon: Star, label: 'Saved Places' }
                        ].map(tab => {
                            const Icon = tab.icon;
                            return (
                                <button 
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)} 
                                    className={`px-4 py-2 rounded-lg font-medium transition flex items-center space-x-2 ${activeTab === tab.id ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                                >
                                    <Icon size={16}/><span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                    
                    {/* Advanced Map Controls */}
                    <div className="flex gap-2">
                        <select 
                            value={mapView} 
                            onChange={(e) => setMapView(e.target.value)} 
                            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                        >
                            <option value="standard">🗺️ Standard</option>
                            <option value="satellite">🛰️ Satellite</option>
                            <option value="terrain">🏔️ Terrain</option>
                            <option value="traffic">🚦 Traffic</option>
                        </select>
                        
                        {[
                            { key: 'traffic', label: 'Traffic', icon: AlertTriangle, state: showTraffic, setter: setShowTraffic, color: 'red' },
                            { key: 'cameras', label: 'Cameras', icon: '📷', state: showSpeedCameras, setter: setShowSpeedCameras, color: 'orange' },
                            { key: 'weather', label: 'Weather', icon: '🌤️', state: showWeatherLayer, setter: setShowWeatherLayer, color: 'blue' }
                        ].map(control => (
                            <button 
                                key={control.key}
                                onClick={() => control.setter(!control.state)} 
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1 ${control.state ? `bg-${control.color}-500 text-white shadow-lg` : 'bg-gray-200 dark:bg-gray-700'}`}
                            >
                                {typeof control.icon === 'string' ? <span>{control.icon}</span> : <control.icon size={14}/>}
                                <span>{control.label}</span>
                            </button>
                        ))}
                        
                        <button 
                            onClick={() => setNavigationMode(!navigationMode)} 
                            className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1 ${navigationMode ? 'bg-green-500 text-white shadow-lg animate-pulse' : 'bg-gray-200 dark:bg-gray-700 hover:bg-green-100'}`}
                        >
                            <ChevronRight size={14}/>
                            <span>{navigationMode ? 'Stop Nav' : 'Navigate'}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Smart Suggestions Bar */}
            {smartSuggestions.length > 0 && (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4">
                    <h3 className="font-semibold mb-3 flex items-center">
                        <span className="mr-2">💡</span>
                        Smart Suggestions
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {smartSuggestions.map((suggestion, i) => (
                            <div key={i} className={`p-3 bg-white dark:bg-gray-800 rounded-lg border-l-4 ${
                                suggestion.priority === 'high' ? 'border-red-500' : 
                                suggestion.priority === 'medium' ? 'border-yellow-500' : 'border-blue-500'
                            }`}>
                                <div className="flex items-start space-x-2">
                                    <span className="text-lg">{suggestion.icon}</span>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{suggestion.message}</p>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="text-xs text-green-600 font-medium">
                                                {suggestion.savings && `Save ${suggestion.savings}`}
                                                {suggestion.impact && suggestion.impact}
                                            </span>
                                            <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition">
                                                {suggestion.action}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Enhanced Map Display */}
                <Card className="lg:col-span-3 h-[70vh] p-2">
                    <div className="h-full bg-gradient-to-br from-green-100 to-blue-100 dark:from-gray-700 dark:to-gray-600 rounded-lg overflow-hidden relative">
                        {/* Enhanced Map with more details */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 600">
                            {/* Background */}
                            <rect width="800" height="600" fill="#f0f9ff" className="dark:fill-gray-700"/>
                            
                            {/* Enhanced Road Network */}
                            <path d="M0 200 L800 200" stroke="#374151" strokeWidth="8" opacity="0.8"/>
                            <path d="M0 400 L800 400" stroke="#374151" strokeWidth="6" opacity="0.7"/>
                            <path d="M200 0 L200 600" stroke="#374151" strokeWidth="6" opacity="0.7"/>
                            <path d="M500 0 L500 600" stroke="#374151" strokeWidth="8" opacity="0.8"/>
                            
                            {/* Highway with lane markings */}
                            <path d="M0 150 Q200 120 400 150 T800 150" stroke="#1f2937" strokeWidth="12" opacity="0.9"/>
                            <path d="M0 155 Q200 125 400 155 T800 155" stroke="#fbbf24" strokeWidth="2" strokeDasharray="10,5"/>
                            
                            {/* Enhanced Landmarks */}
                            <rect x="50" y="50" width="80" height="60" fill="#10b981" opacity="0.3" rx="5"/>
                            <text x="90" y="85" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300" fontSize="10">City Park</text>
                            
                            <rect x="300" y="250" width="120" height="80" fill="#f59e0b" opacity="0.3" rx="5"/>
                            <text x="360" y="295" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300" fontSize="10">Shopping Mall</text>
                            
                            <rect x="600" y="80" width="100" height="70" fill="#ef4444" opacity="0.3" rx="5"/>
                            <text x="650" y="120" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300" fontSize="10">Hospital</text>
                        </svg>
                        
                        {/* Enhanced Vehicle Location with more info */}
                        <div className="absolute top-[25%] left-[15%] flex flex-col items-center z-10">
                            <div className="relative">
                                <div className="w-8 h-8 bg-blue-500 rounded-full ring-4 ring-white/50 animate-pulse shadow-lg flex items-center justify-center">
                                    <Car className="text-white" size={16}/>
                                </div>
                                <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                            </div>
                            <div className="bg-white dark:bg-gray-800 px-3 py-2 rounded-lg shadow-lg mt-2 text-xs font-medium border min-w-max">
                                <div className="font-semibold">{selectedVehicle.name}</div>
                                <div className="text-gray-500">68 km/h • Online</div>
                            </div>
                        </div>
                        
                        {/* Enhanced Traffic Indicators */}
                        {showTraffic && (
                            <>
                                <div className="absolute top-[32%] left-[20%] space-y-1">
                                    <div className="w-20 h-3 bg-red-500 opacity-80 rounded-full animate-pulse"></div>
                                    <div className="text-xs text-red-700 font-bold">Heavy Traffic</div>
                                    <div className="text-xs text-gray-600">+25 min delay</div>
                                </div>
                                <div className="absolute top-[65%] left-[35%] space-y-1">
                                    <div className="w-16 h-3 bg-yellow-500 opacity-80 rounded-full"></div>
                                    <div className="text-xs text-yellow-700 font-bold">Moderate</div>
                                    <div className="text-xs text-gray-600">+8 min delay</div>
                                </div>
                            </>
                        )}
                        
                        {/* Weather Layer */}
                        {showWeatherLayer && (
                            <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 rounded-lg p-3 shadow-lg">
                                <div className="flex items-center space-x-2 mb-2">
                                    <span className="text-2xl">{detailedWeather.current.icon}</span>
                                    <div>
                                        <div className="font-semibold">{detailedWeather.current.temp}</div>
                                        <div className="text-xs text-gray-500">{detailedWeather.current.condition}</div>
                                    </div>
                                </div>
                                <div className="text-xs space-y-1">
                                    <div>Visibility: {detailedWeather.visibility}</div>
                                    <div>Wind: {detailedWeather.windSpeed}</div>
                                    <div className="font-medium text-green-600">Driving: {detailedWeather.drivingConditions}</div>
                                </div>
                            </div>
                        )}
                        
                        {/* Navigation Overlay */}
                        {navigationMode && (
                            <div className="absolute top-4 left-4 right-4 bg-green-600 text-white p-4 rounded-lg shadow-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                                        <span className="font-semibold">Navigation Active</span>
                                    </div>
                                    <span className="text-sm">ETA: 12 min</span>
                                </div>
                                <p className="text-lg font-bold">Turn right in 800m</p>
                                <p className="text-sm opacity-90">onto Janpath Road</p>
                                <div className="flex justify-between items-center mt-2 text-sm">
                                    <span>Speed: 68/50 km/h</span>
                                    <span>8.5 km remaining</span>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
                
                {/* Enhanced Side Panel with detailed information */}
                <div className="space-y-4">
                    {/* Content based on active tab with more details */}
                    {activeTab === 'live' && (
                        <>
                            <Card>
                                <h3 className="font-bold mb-3 flex items-center">
                                    <Activity className="mr-2 text-blue-500" size={20}/>
                                    Live Vehicle Status
                                </h3>
                                <div className="space-y-3">
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                            <div className="text-sm text-gray-600 dark:text-gray-400">Speed</div>
                                            <div className="text-xl font-bold text-blue-600">68 km/h</div>
                                            <div className="text-xs text-gray-500">Limit: 50 km/h</div>
                                        </div>
                                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                            <div className="text-sm text-gray-600 dark:text-gray-400">ETA</div>
                                            <div className="text-xl font-bold text-green-600">12 min</div>
                                            <div className="text-xs text-gray-500">8.5 km left</div>
                                        </div>
                                    </div>
                                    
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm font-medium">Fuel/Battery</span>
                                            <span className="text-sm font-bold">{selectedVehicle.type === 'EV' ? '80%' : '75%'}</span>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div className="bg-green-500 h-2 rounded-full" style={{width: selectedVehicle.type === 'EV' ? '80%' : '75%'}}></div>
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            Range: {selectedVehicle.type === 'EV' ? '320 km' : '450 km'}
                                        </div>
                                    </div>
                                    
                                    <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-medium">Next Toll</span>
                                            <span className="font-semibold text-orange-600">₹45 in 3.2 km</span>
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">NH-16 Toll Plaza</div>
                                    </div>
                                </div>
                            </Card>
                            
                            <Card>
                                <h3 className="font-bold mb-3 flex items-center">
                                    <AlertTriangle className="mr-2 text-orange-500" size={20}/>
                                    Live Incidents
                                </h3>
                                <div className="space-y-3 max-h-64 overflow-y-auto">
                                    {liveIncidents.map(incident => (
                                        <div key={incident.id} className={`p-3 rounded-lg border-l-4 ${
                                            incident.severity === 'High' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' : 
                                            incident.severity === 'Medium' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                                        }`}>
                                            <div className="flex items-start space-x-2">
                                                <span className="text-lg">{incident.icon}</span>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <p className="text-sm font-semibold">{incident.type}</p>
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                            incident.severity === 'High' ? 'bg-red-500 text-white' : 
                                                            incident.severity === 'Medium' ? 'bg-yellow-500 text-white' : 'bg-blue-500 text-white'
                                                        }`}>{incident.severity}</span>
                                                    </div>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">{incident.location}</p>
                                                    <p className="text-xs text-gray-500 mb-2">{incident.description}</p>
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className="text-orange-600 font-medium">Delay: {incident.delay}</span>
                                                        <button className="text-blue-600 hover:text-blue-700 font-medium">Avoid Route</button>
                                                    </div>
                                                    {incident.alternateRoute && (
                                                        <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded text-xs">
                                                            <span className="text-green-700 dark:text-green-400">💡 {incident.alternateRoute}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </>
                    )}
                    
                    {activeTab === 'analytics' && (
                        <>
                            <Card>
                                <h3 className="font-bold mb-3 flex items-center">
                                    <TrendingUp className="mr-2 text-purple-500" size={20}/>
                                    Route Analytics
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="text-sm font-semibold mb-2">Popular Travel Times</h4>
                                        {routeAnalytics.popularTimes.map((time, i) => (
                                            <div key={i} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded mb-2">
                                                <span className="text-sm font-medium">{time.time}</span>
                                                <div className="text-right">
                                                    <div className="text-sm font-bold">{time.usage}</div>
                                                    <div className="text-xs text-gray-500">+{time.avgDelay}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <div>
                                        <h4 className="text-sm font-semibold mb-2">Weekly Pattern</h4>
                                        <div className="grid grid-cols-7 gap-1">
                                            {routeAnalytics.weeklyPattern.map((day, i) => (
                                                <div key={i} className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded">
                                                    <div className="text-xs font-medium">{day.day}</div>
                                                    <div className="text-xs text-gray-600">{day.avgTime}</div>
                                                    <div className={`w-2 h-2 rounded-full mx-auto mt-1 ${
                                                        day.traffic === 'Very High' ? 'bg-red-500' :
                                                        day.traffic === 'High' ? 'bg-orange-500' :
                                                        day.traffic === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                                                    }`}></div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </>
                    )}
                    
                    {activeTab === 'saved' && (
                        <Card>
                            <h3 className="font-bold mb-3 flex items-center">
                                <Star className="mr-2 text-yellow-500" size={20}/>
                                Saved Places
                            </h3>
                            <div className="space-y-3">
                                {savedPlaces.map(place => (
                                    <div key={place.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer">
                                        <div className="flex items-start space-x-3">
                                            <span className="text-2xl">{place.icon}</span>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <p className="font-semibold">{place.name}</p>
                                                    <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-xs">
                                                        {place.category}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{place.address}</p>
                                                <div className="flex justify-between items-center text-xs text-gray-500">
                                                    <span>Last visited: {place.lastVisited}</span>
                                                    <span>{place.frequency}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex space-x-2 mt-3">
                                            <button className="flex-1 bg-blue-600 text-white py-1 px-3 rounded text-xs hover:bg-blue-700 transition">
                                                Navigate
                                            </button>
                                            <button className="flex-1 bg-gray-200 dark:bg-gray-700 py-1 px-3 rounded text-xs hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                                                Edit
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EnhancedMapPage;
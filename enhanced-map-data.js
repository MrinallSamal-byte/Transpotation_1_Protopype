// Enhanced Map Data for Smart Transport System

const enhancedWeatherInfo = {
    temp: '28°C',
    condition: 'Partly Cloudy',
    humidity: '65%',
    visibility: '8 km',
    windSpeed: '12 km/h',
    icon: '⛅',
    uvIndex: 6,
    airQuality: 'Moderate',
    sunrise: '6:15 AM',
    sunset: '6:45 PM',
    drivingConditions: 'Good',
    rainChance: '20%',
    hourlyForecast: [
        { time: '12 PM', temp: '28°C', condition: '⛅', rain: '10%' },
        { time: '1 PM', temp: '30°C', condition: '☀️', rain: '5%' },
        { time: '2 PM', temp: '32°C', condition: '☀️', rain: '0%' },
        { time: '3 PM', temp: '31°C', condition: '⛅', rain: '15%' },
        { time: '4 PM', temp: '29°C', condition: '🌤️', rain: '20%' }
    ]
};

const savedPlaces = [
    { id: 1, name: 'Home', address: 'Plot 123, Patia, Bhubaneswar', icon: '🏠', category: 'Personal', lastVisited: '2 hours ago', frequency: 'Daily' },
    { id: 2, name: 'Office', address: 'Infocity, Bhubaneswar', icon: '🏢', category: 'Work', lastVisited: '8 hours ago', frequency: 'Daily' },
    { id: 3, name: 'Mom\'s House', address: 'Unit 8, Bhubaneswar', icon: '❤️', category: 'Family', lastVisited: '3 days ago', frequency: 'Weekly' },
    { id: 4, name: 'Favorite Restaurant', address: 'Saheed Nagar, Bhubaneswar', icon: '🍽️', category: 'Food', lastVisited: '1 week ago', frequency: 'Monthly' },
    { id: 5, name: 'Gym', address: 'Patia Square, Bhubaneswar', icon: '💪', category: 'Health', lastVisited: 'Yesterday', frequency: 'Daily' },
    { id: 6, name: 'Shopping Mall', address: 'Esplanade One, Bhubaneswar', icon: '🛍️', category: 'Shopping', lastVisited: '5 days ago', frequency: 'Weekly' },
    { id: 7, name: 'Airport', address: 'Biju Patnaik Airport', icon: '✈️', category: 'Travel', lastVisited: '2 weeks ago', frequency: 'Rarely' }
];

const mapLayers = [
    { id: 'standard', name: 'Standard', icon: '🗺️', description: 'Default map view' },
    { id: 'satellite', name: 'Satellite', icon: '🛰️', description: 'Aerial satellite imagery' },
    { id: 'terrain', name: 'Terrain', icon: '🏔️', description: 'Topographical features' },
    { id: 'traffic', name: 'Traffic', icon: '🚦', description: 'Real-time traffic data' },
    { id: 'transit', name: 'Transit', icon: '🚌', description: 'Public transportation' }
];

const routePreferenceOptions = [
    { id: 'fastest', name: 'Fastest Route', icon: '⚡', description: 'Minimize travel time', priority: 'Time' },
    { id: 'shortest', name: 'Shortest Route', icon: '📏', description: 'Minimize distance', priority: 'Distance' },
    { id: 'balanced', name: 'Balanced', icon: '⚖️', description: 'Balance time and distance', priority: 'Optimal' },
    { id: 'eco', name: 'Eco-Friendly', icon: '🌱', description: 'Minimize fuel consumption', priority: 'Environment' },
    { id: 'scenic', name: 'Scenic Route', icon: '🌄', description: 'Most beautiful route', priority: 'Experience' },
    { id: 'avoid-tolls', name: 'Avoid Tolls', icon: '🚫', description: 'Minimize toll charges', priority: 'Cost' }
];

const liveTrafficIncidents = [
    { id: 1, type: 'Accident', location: 'NH-16 near Cuttack Bridge', severity: 'High', delay: '25 min', icon: '🚨', reported: '5 min ago', affectedLanes: 2, alternateRoute: 'Available' },
    { id: 2, type: 'Construction', location: 'Janpath Road Signal', severity: 'Medium', delay: '10 min', icon: '🚧', reported: '2 hours ago', affectedLanes: 1, alternateRoute: 'Recommended' },
    { id: 3, type: 'Heavy Traffic', location: 'Patia Flyover', severity: 'Low', delay: '5 min', icon: '🚗', reported: '15 min ago', affectedLanes: 0, alternateRoute: 'Not needed' },
    { id: 4, type: 'Vehicle Breakdown', location: 'Airport Road', severity: 'Medium', delay: '8 min', icon: '🔧', reported: '12 min ago', affectedLanes: 1, alternateRoute: 'Available' }
];

const nearbyServices = {
    emergency: [
        { name: 'Police Station', distance: '1.2 km', phone: '100', available: true },
        { name: 'Fire Station', distance: '2.8 km', phone: '101', available: true },
        { name: 'Hospital', distance: '1.5 km', phone: '108', available: true },
        { name: 'Ambulance', distance: '0.8 km', phone: '108', available: true }
    ],
    automotive: [
        { name: 'Tata Service Center', distance: '3.2 km', rating: 4.5, open: true, services: ['Repair', 'Parts', 'Warranty'] },
        { name: 'Quick Fix Garage', distance: '1.8 km', rating: 4.2, open: true, services: ['Emergency', 'Towing', 'Basic Repair'] },
        { name: 'Tire Shop', distance: '2.1 km', rating: 4.0, open: true, services: ['Tire Change', 'Puncture', 'Alignment'] }
    ]
};

const routeAnalytics = {
    popularRoutes: [
        { route: 'Home to Office', usage: '85%', avgTime: '25 min', peakHours: '8-10 AM, 6-8 PM' },
        { route: 'Office to Mall', usage: '45%', avgTime: '18 min', peakHours: '6-9 PM' },
        { route: 'Home to Airport', usage: '15%', avgTime: '45 min', peakHours: '5-7 AM, 9-11 PM' }
    ],
    trafficPatterns: [
        { time: '6 AM', congestion: 20, avgSpeed: 55 },
        { time: '8 AM', congestion: 80, avgSpeed: 25 },
        { time: '10 AM', congestion: 40, avgSpeed: 45 },
        { time: '12 PM', congestion: 50, avgSpeed: 40 },
        { time: '2 PM', congestion: 35, avgSpeed: 50 },
        { time: '6 PM', congestion: 90, avgSpeed: 20 },
        { time: '8 PM', congestion: 60, avgSpeed: 35 },
        { time: '10 PM', congestion: 25, avgSpeed: 50 }
    ]
};

const smartSuggestions = [
    { type: 'route', message: 'Avoid NH-16 due to heavy traffic. Use Ring Road instead.', savings: '15 min', icon: '🚦' },
    { type: 'fuel', message: 'Fuel station 2 km ahead has ₹2/L discount today.', savings: '₹40', icon: '⛽' },
    { type: 'parking', message: 'Pre-book parking at destination to save time.', savings: '10 min', icon: '🅿️' },
    { type: 'weather', message: 'Rain expected in 30 min. Consider covered parking.', action: 'Plan ahead', icon: '🌧️' }
];

export {
    enhancedWeatherInfo,
    savedPlaces,
    mapLayers,
    routePreferenceOptions,
    liveTrafficIncidents,
    nearbyServices,
    routeAnalytics,
    smartSuggestions
};
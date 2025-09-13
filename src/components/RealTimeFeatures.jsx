import React, { useState, useEffect } from 'react';
import { MapPin, Zap, AlertTriangle, TrendingUp, Activity, Clock } from 'lucide-react';

// Real-time Vehicle Tracking
export const LiveVehicleTracker = ({ vehicleId }) => {
  const [liveData, setLiveData] = useState({
    speed: 0,
    location: { lat: 20.354, lng: 85.818 },
    battery: 85,
    status: 'moving'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        ...prev,
        speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 10),
        battery: Math.max(0, prev.battery - Math.random() * 0.1),
        location: {
          lat: prev.location.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.location.lng + (Math.random() - 0.5) * 0.001
        }
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [vehicleId]);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold flex items-center">
          <Activity className="mr-2 text-blue-500" size={20}/>
          Live Tracking
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-600 font-medium">Live</span>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{Math.round(liveData.speed)}</div>
          <div className="text-xs text-gray-500">km/h</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{Math.round(liveData.battery)}%</div>
          <div className="text-xs text-gray-500">Battery</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">
            {liveData.location.lat.toFixed(3)}
          </div>
          <div className="text-xs text-gray-500">Latitude</div>
        </div>
      </div>
    </div>
  );
};

// Real-time Traffic Alerts
export const TrafficAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const generateAlert = () => {
      const alertTypes = ['Heavy Traffic', 'Accident', 'Road Work', 'Weather Alert'];
      const locations = ['NH-16', 'Janpath Road', 'Cuttack Bridge', 'Airport Road'];
      
      const newAlert = {
        id: Date.now(),
        type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        severity: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
        time: new Date().toLocaleTimeString(),
        delay: `+${Math.floor(Math.random() * 20) + 5} min`
      };

      setAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
    };

    const interval = setInterval(generateAlert, 15000);
    generateAlert(); // Initial alert

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-3">
      <h3 className="font-semibold flex items-center">
        <AlertTriangle className="mr-2 text-orange-500" size={20}/>
        Live Traffic Alerts
      </h3>
      {alerts.map(alert => (
        <div key={alert.id} className={`p-3 rounded-lg border-l-4 animate-slide-in ${
          alert.severity === 'High' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' :
          alert.severity === 'Medium' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500' :
          'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
        }`}>
          <div className="flex justify-between items-start">
            <div>
              <p className="font-medium text-sm">{alert.type}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">{alert.location}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-orange-600">{alert.delay}</p>
              <p className="text-xs text-gray-500">{alert.time}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Real-time Performance Metrics
export const PerformanceMetrics = ({ vehicleData }) => {
  const [metrics, setMetrics] = useState({
    efficiency: 85,
    ecoScore: 92,
    safetyScore: 88,
    trend: 'up'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        efficiency: Math.max(70, Math.min(100, prev.efficiency + (Math.random() - 0.5) * 2)),
        ecoScore: Math.max(70, Math.min(100, prev.ecoScore + (Math.random() - 0.5) * 1)),
        safetyScore: Math.max(70, Math.min(100, prev.safetyScore + (Math.random() - 0.5) * 1.5)),
        trend: Math.random() > 0.5 ? 'up' : 'down'
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
        <div className="flex items-center justify-center mb-2">
          <Zap className="text-green-600" size={20}/>
          <TrendingUp className={`ml-1 ${metrics.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} size={16}/>
        </div>
        <div className="text-2xl font-bold text-green-600">{Math.round(metrics.efficiency)}</div>
        <div className="text-xs text-gray-500">Efficiency</div>
      </div>
      
      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <div className="flex items-center justify-center mb-2">
          <MapPin className="text-blue-600" size={20}/>
          <TrendingUp className={`ml-1 ${metrics.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} size={16}/>
        </div>
        <div className="text-2xl font-bold text-blue-600">{Math.round(metrics.ecoScore)}</div>
        <div className="text-xs text-gray-500">Eco Score</div>
      </div>
      
      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
        <div className="flex items-center justify-center mb-2">
          <AlertTriangle className="text-purple-600" size={20}/>
          <TrendingUp className={`ml-1 ${metrics.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} size={16}/>
        </div>
        <div className="text-2xl font-bold text-purple-600">{Math.round(metrics.safetyScore)}</div>
        <div className="text-xs text-gray-500">Safety</div>
      </div>
    </div>
  );
};

// Real-time Trip Progress
export const TripProgress = ({ tripData }) => {
  const [progress, setProgress] = useState({
    percentage: 0,
    eta: '15 min',
    distance: '8.5 km',
    currentSpeed: 45
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => ({
        percentage: Math.min(100, prev.percentage + Math.random() * 2),
        eta: `${Math.max(1, Math.floor(Math.random() * 20) + 5)} min`,
        distance: `${(Math.random() * 10 + 5).toFixed(1)} km`,
        currentSpeed: Math.floor(Math.random() * 30) + 30
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold flex items-center">
          <Clock className="mr-2 text-indigo-500" size={20}/>
          Trip Progress
        </h3>
        <span className="text-sm font-medium text-indigo-600">ETA: {progress.eta}</span>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span>Progress</span>
          <span>{Math.round(progress.percentage)}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-1000"
            style={{ width: `${progress.percentage}%` }}
          ></div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-500">Distance</span>
          <div className="font-semibold">{progress.distance}</div>
        </div>
        <div>
          <span className="text-gray-500">Speed</span>
          <div className="font-semibold">{progress.currentSpeed} km/h</div>
        </div>
      </div>
    </div>
  );
};
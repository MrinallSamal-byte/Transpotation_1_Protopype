import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { TrendingUp, Target, Award, Zap, DollarSign, Users } from 'lucide-react';

// Advanced Driver Analytics
export const DriverAnalytics = ({ driverData }) => {
  const [analytics, setAnalytics] = useState({
    weeklyScore: [
      { day: 'Mon', score: 85, trips: 12 },
      { day: 'Tue', score: 88, trips: 15 },
      { day: 'Wed', score: 82, trips: 10 },
      { day: 'Thu', score: 90, trips: 18 },
      { day: 'Fri', score: 87, trips: 14 },
      { day: 'Sat', score: 89, trips: 8 },
      { day: 'Sun', score: 91, trips: 6 }
    ],
    behaviorInsights: [
      { behavior: 'Smooth Acceleration', score: 92, improvement: '+5%' },
      { behavior: 'Safe Following Distance', score: 88, improvement: '+2%' },
      { behavior: 'Speed Compliance', score: 85, improvement: '-1%' },
      { behavior: 'Eco Driving', score: 94, improvement: '+8%' }
    ]
  });

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <TrendingUp className="mr-2 text-blue-500" size={20}/>
          Weekly Performance Trend
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={analytics.weeklyScore}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} />
            <Bar dataKey="trips" fill="#10b981" opacity={0.3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Target className="mr-2 text-green-500" size={20}/>
          Behavior Analysis
        </h3>
        <div className="space-y-4">
          {analytics.behaviorInsights.map((insight, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex-1">
                <p className="font-medium">{insight.behavior}</p>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${insight.score}%` }}
                  ></div>
                </div>
              </div>
              <div className="ml-4 text-right">
                <p className="text-2xl font-bold">{insight.score}</p>
                <p className={`text-sm ${insight.improvement.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {insight.improvement}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Predictive Maintenance Analytics
export const MaintenanceAnalytics = ({ vehicleData }) => {
  const [maintenance, setMaintenance] = useState({
    healthScore: 92,
    predictions: [
      { component: 'Engine Oil', daysLeft: 15, urgency: 'medium' },
      { component: 'Brake Pads', daysLeft: 45, urgency: 'low' },
      { component: 'Tire Rotation', daysLeft: 8, urgency: 'high' },
      { component: 'Battery Check', daysLeft: 30, urgency: 'low' }
    ],
    costSavings: 2400
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold flex items-center">
          <Award className="mr-2 text-purple-500" size={20}/>
          Predictive Maintenance
        </h3>
        <div className="text-right">
          <p className="text-2xl font-bold text-purple-600">{maintenance.healthScore}%</p>
          <p className="text-sm text-gray-500">Health Score</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Cost Savings</p>
              <p className="text-2xl font-bold text-green-600">₹{maintenance.costSavings.toLocaleString()}</p>
            </div>
            <DollarSign className="text-green-500" size={32}/>
          </div>
        </div>
        
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Next Service</p>
              <p className="text-2xl font-bold text-blue-600">8 days</p>
            </div>
            <Zap className="text-blue-500" size={32}/>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">Upcoming Maintenance</h4>
        {maintenance.predictions.map((prediction, index) => (
          <div key={index} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                prediction.urgency === 'high' ? 'bg-red-500' :
                prediction.urgency === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
              }`}></div>
              <span className="font-medium">{prediction.component}</span>
            </div>
            <div className="text-right">
              <p className="font-semibold">{prediction.daysLeft} days</p>
              <p className={`text-xs capitalize ${
                prediction.urgency === 'high' ? 'text-red-600' :
                prediction.urgency === 'medium' ? 'text-yellow-600' : 'text-green-600'
              }`}>
                {prediction.urgency}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Financial Analytics Dashboard
export const FinancialAnalytics = ({ transactionData }) => {
  const [financial, setFinancial] = useState({
    monthlySpending: [
      { month: 'Jan', amount: 1650, savings: 150 },
      { month: 'Feb', amount: 1890, savings: 120 },
      { month: 'Mar', amount: 1420, savings: 280 },
      { month: 'Apr', amount: 2100, savings: 90 },
      { month: 'May', amount: 1780, savings: 200 },
      { month: 'Jun', amount: 1840, savings: 160 }
    ],
    categoryBreakdown: [
      { name: 'Tolls', value: 520, color: '#3b82f6' },
      { name: 'Fuel', value: 680, color: '#10b981' },
      { name: 'Parking', value: 340, color: '#f59e0b' },
      { name: 'Maintenance', value: 300, color: '#8b5cf6' }
    ],
    insights: {
      totalSavings: 1200,
      avgMonthly: 1780,
      bestCategory: 'Fuel Efficiency',
      improvement: '+12%'
    }
  });

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <DollarSign className="mr-2 text-green-500" size={20}/>
          Spending Analysis
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={financial.monthlySpending}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#3b82f6" name="Spending" />
            <Bar dataKey="savings" fill="#10b981" name="Savings" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h4 className="font-semibold mb-4">Category Breakdown</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={financial.categoryBreakdown}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {financial.categoryBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h4 className="font-semibold mb-4">Financial Insights</h4>
          <div className="space-y-4">
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Savings</p>
              <p className="text-2xl font-bold text-green-600">₹{financial.insights.totalSavings}</p>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg Monthly</p>
              <p className="text-2xl font-bold text-blue-600">₹{financial.insights.avgMonthly}</p>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Best Performance</p>
              <p className="font-semibold">{financial.insights.bestCategory}</p>
              <p className="text-green-600 font-medium">{financial.insights.improvement}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Admin Analytics Dashboard
export const AdminAnalytics = ({ systemData }) => {
  const [adminData, setAdminData] = useState({
    userGrowth: [
      { month: 'Jan', users: 45000, active: 38000 },
      { month: 'Feb', users: 47500, active: 40500 },
      { month: 'Mar', users: 52000, active: 44000 },
      { month: 'Apr', users: 56000, active: 48000 },
      { month: 'May', users: 61000, active: 52000 },
      { month: 'Jun', users: 65000, active: 55000 }
    ],
    systemMetrics: {
      uptime: 99.9,
      responseTime: 145,
      throughput: 15000,
      errorRate: 0.1
    }
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Uptime</p>
              <p className="text-2xl font-bold text-green-600">{adminData.systemMetrics.uptime}%</p>
            </div>
            <TrendingUp className="text-green-500" size={24}/>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Response</p>
              <p className="text-2xl font-bold text-blue-600">{adminData.systemMetrics.responseTime}ms</p>
            </div>
            <Zap className="text-blue-500" size={24}/>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Throughput</p>
              <p className="text-2xl font-bold text-purple-600">{adminData.systemMetrics.throughput}/h</p>
            </div>
            <Users className="text-purple-500" size={24}/>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Error Rate</p>
              <p className="text-2xl font-bold text-orange-600">{adminData.systemMetrics.errorRate}%</p>
            </div>
            <Target className="text-orange-500" size={24}/>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Users className="mr-2 text-blue-500" size={20}/>
          User Growth Analytics
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={adminData.userGrowth}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} name="Total Users" />
            <Line type="monotone" dataKey="active" stroke="#10b981" strokeWidth={3} name="Active Users" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
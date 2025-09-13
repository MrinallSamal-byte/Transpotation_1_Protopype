import React, { useState, useEffect, useMemo, useCallback, createContext, useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar } from 'recharts';
import { Car, Shield, AlertTriangle, Wallet, MapPin, Users, Zap, DollarSign, Settings, Bell, Sun, Moon, LayoutDashboard, User as UserIcon, LogOut, ChevronRight, ArrowUp, ArrowDown, BatteryCharging, ChevronsUpDown, Siren, Search, Server, Database, Activity, Globe, BrainCircuit, UserPlus, Clock, Wifi, Lock, X, RefreshCw, CreditCard, TrendingUp, TrendingDown, Calendar, Filter, Download, Eye, EyeOff, Gift, Star, Target, BarChart3, CheckCircle, Info, WifiOff } from 'lucide-react';
import { auth, vehicles as vehicleAPI, transactions as transactionAPI, admin as adminAPI, user as userAPI } from './api';

// Error Context
const ErrorContext = createContext();
const useError = () => useContext(ErrorContext);

const ErrorProvider = ({ children }) => {
    const [error, setError] = useState(null);
    const showError = (message, type = 'error', details = null) => setError({ message, type, details, id: Date.now() });
    const clearError = () => setError(null);
    return (
        <ErrorContext.Provider value={{ error, showError, clearError }}>
            {typeof children === 'function' ? children({ error, showError, clearError }) : children}
        </ErrorContext.Provider>
    );
};

// Error Toast Component
const ErrorToast = ({ error, onClose }) => {
    useEffect(() => {
        if (error) {
            const timer = setTimeout(onClose, error.type === 'success' ? 3000 : 7000);
            return () => clearTimeout(timer);
        }
    }, [error, onClose]);

    if (!error) return null;

    const getToastConfig = (type) => {
        switch (type) {
            case 'success':
                return {
                    bgColor: 'bg-green-500',
                    icon: <CheckCircle size={20} />,
                    borderColor: 'border-green-600'
                };
            case 'warning':
                return {
                    bgColor: 'bg-yellow-500',
                    icon: <AlertTriangle size={20} />,
                    borderColor: 'border-yellow-600'
                };
            case 'info':
                return {
                    bgColor: 'bg-blue-500',
                    icon: <Info size={20} />,
                    borderColor: 'border-blue-600'
                };
            default:
                return {
                    bgColor: 'bg-red-500',
                    icon: <AlertTriangle size={20} />,
                    borderColor: 'border-red-600'
                };
        }
    };

    const config = getToastConfig(error.type);

    return (
        <div className={`fixed top-4 right-4 ${config.bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-3 border-l-4 ${config.borderColor} max-w-md transform transition-all duration-300 ease-in-out animate-in slide-in-from-right-full`}>
            {config.icon}
            <div className="flex-1">
                <p className="font-medium">{error.message}</p>
                {error.details && (
                    <p className="text-sm opacity-90 mt-1">{error.details}</p>
                )}
            </div>
            <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition-colors">
                <X size={16} />
            </button>
        </div>
    );
};

// Loading Component
const LoadingSpinner = ({ size = 'md' }) => {
    const sizeClass = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';
    return (
        <div className={`${sizeClass} animate-spin rounded-full border-2 border-gray-300 border-t-indigo-600`}></div>
    );
};

// Error Boundary Component
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error caught by boundary:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                    <div className="max-w-md w-full text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                        <AlertTriangle className="mx-auto text-red-500 mb-4" size={48} />
                        <h2 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Something went wrong</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                            We encountered an unexpected error. Please refresh the page or try again later.
                        </p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center mx-auto"
                        >
                            <RefreshCw size={16} className="mr-2" />
                            Refresh Page
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

// Card Component
const Card = ({ children, className = '' }) => (
  <div className={`bg-white/50 dark:bg-gray-800/40 backdrop-blur-2xl rounded-2xl shadow-lg p-6 border border-white/20 dark:border-gray-700/50 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

// Auth Page Component
const AuthPage = ({ onLogin, onSignup }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);

    const validateForm = () => {
        const errors = {};
        
        if (!isLogin && (!name || name.trim().length < 2)) {
            errors.name = 'Name must be at least 2 characters long';
        }
        
        if (!email) {
            errors.email = 'Email is required';
        } else if (!email.includes('@') || !email.includes('.')) {
            errors.email = 'Please enter a valid email address (e.g., user@example.com)';
        }
        
        if (!password) {
            errors.password = 'Password is required';
        } else if (!isLogin && password.length < 6) {
            errors.password = 'Password must be at least 6 characters long';
        } else if (isLogin && password.length < 3) {
            errors.password = 'Password must be at least 3 characters long';
        }
        
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const getErrorMessage = (error) => {
        if (error.response?.data?.code) {
            const code = error.response.data.code;
            switch (code) {
                case 'USER_NOT_FOUND':
                    return 'No account found with this email address. Please check your email or create a new account.';
                case 'INVALID_PASSWORD':
                    return 'Incorrect password. Please check your password and try again.';
                case 'EMAIL_EXISTS':
                case 'DUPLICATE_EMAIL':
                    return 'An account with this email already exists. Please use a different email or try logging in.';
                case 'INVALID_EMAIL':
                    return 'Please enter a valid email address.';
                case 'WEAK_PASSWORD':
                    return 'Password must be at least 6 characters long.';
                case 'MISSING_CREDENTIALS':
                case 'MISSING_FIELDS':
                    return 'Please fill in all required fields.';
                case 'DB_CONNECTION_ERROR':
                    return 'Database connection failed. Please try again in a few moments.';
                case 'LOGIN_ERROR':
                case 'SIGNUP_ERROR':
                    return 'Authentication failed due to a server error. Please try again.';
                default:
                    return error.response.data.error || 'Authentication failed. Please try again.';
            }
        }
        
        if (error.response?.status) {
            switch (error.response.status) {
                case 400:
                    return error.response.data?.error || 'Invalid request. Please check your input.';
                case 401:
                    return isLogin ? 'Invalid email or password. Please try again.' : 'Authentication failed.';
                case 409:
                    return 'An account with this email already exists. Please use a different email or try logging in.';
                case 429:
                    return 'Too many attempts. Please wait a few minutes before trying again.';
                case 500:
                case 502:
                case 503:
                    return 'Server is temporarily unavailable. Please try again in a few moments.';
                default:
                    return error.response.data?.error || 'An error occurred. Please try again.';
            }
        }
        
        if (!error.response) {
            if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
                return 'Unable to connect to server. Please check your internet connection and try again.';
            }
            return 'Network error. Please check your connection and try again.';
        }
        
        if (error.message) {
            return error.message;
        }
        
        return 'An unexpected error occurred. Please try again.';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setFieldErrors({});
        
        if (!validateForm()) {
            return;
        }
        
        setLoading(true);
        
        try {
            if (isLogin) {
                await onLogin(email.trim().toLowerCase(), password);
            } else {
                await onSignup(name.trim(), email.trim().toLowerCase(), password);
            }
        } catch (error) {
            console.error('Auth error:', error);
            const errorMessage = getErrorMessage(error);
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };
    
    const handleInputChange = (field, value) => {
        if (fieldErrors[field]) {
            setFieldErrors(prev => ({ ...prev, [field]: '' }));
        }
        
        switch (field) {
            case 'name': setName(value); break;
            case 'email': setEmail(value); break;
            case 'password': setPassword(value); break;
        }
    };
    
    return (
        <div className="flex items-center justify-center min-h-screen w-full relative overflow-hidden bg-gray-900">
            <Card className="w-full max-w-md z-10">
                <div className="flex items-center justify-center mb-6">
                    <Shield size={40} className="text-indigo-600 dark:text-indigo-400"/>
                    <h2 className="text-2xl font-bold ml-2 text-gray-800 dark:text-white">Smart Transport System</h2>
                </div>
                
                {isLogin && (
                    <div className="mb-4 p-3 bg-blue-100 dark:bg-blue-900/20 border border-blue-300 dark:border-blue-700 rounded-lg">
                        <div className="flex items-start space-x-2">
                            <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-blue-700 dark:text-blue-300 text-sm">
                                    <strong>Demo Credentials:</strong>
                                </p>
                                <div className="text-blue-600 dark:text-blue-400 text-xs mt-1 space-y-1">
                                    <div>Admin: admin@example.com / admin123</div>
                                    <div>User: anjali@example.com / password123</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-bold text-center mb-4">{isLogin ? 'Login' : 'Sign Up'}</h3>
                    
                    {!isLogin && (
                        <div>
                            <input 
                                type="text" 
                                value={name} 
                                onChange={e => handleInputChange('name', e.target.value)} 
                                placeholder="Full Name" 
                                className={`w-full p-3 rounded-lg bg-gray-100/50 dark:bg-gray-700/50 border-2 transition outline-none ${
                                    fieldErrors.name ? 'border-red-500 focus:border-red-500' : 'border-transparent focus:border-indigo-500'
                                }`}
                                required 
                            />
                            {fieldErrors.name && <p className="text-red-500 text-xs mt-1">{fieldErrors.name}</p>}
                        </div>
                    )}
                    
                    <div>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={e => handleInputChange('email', e.target.value)} 
                            placeholder={isLogin ? "Email (admin@example.com or anjali@example.com)" : "Email"} 
                            className={`w-full p-3 rounded-lg bg-gray-100/50 dark:bg-gray-700/50 border-2 transition outline-none ${
                                fieldErrors.email ? 'border-red-500 focus:border-red-500' : 'border-transparent focus:border-indigo-500'
                            }`}
                            required 
                        />
                        {fieldErrors.email && <p className="text-red-500 text-xs mt-1">{fieldErrors.email}</p>}
                    </div>
                    
                    <div className="relative">
                        <input 
                            type={showPassword ? "text" : "password"} 
                            value={password} 
                            onChange={e => handleInputChange('password', e.target.value)} 
                            placeholder={isLogin ? "Password (admin123 or password123)" : "Password (min 6 characters)"} 
                            className={`w-full p-3 pr-12 rounded-lg bg-gray-100/50 dark:bg-gray-700/50 border-2 transition outline-none ${
                                fieldErrors.password ? 'border-red-500 focus:border-red-500' : 'border-transparent focus:border-indigo-500'
                            }`}
                            required 
                        />
                        <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                        {fieldErrors.password && <p className="text-red-500 text-xs mt-1">{fieldErrors.password}</p>}
                    </div>
                    
                    {error && (
                        <div className="p-3 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg">
                            <div className="flex items-start">
                                <AlertTriangle size={16} className="text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                                <div className="flex-1">
                                    <p className="text-red-700 dark:text-red-300 text-sm font-medium mb-1">Authentication Error</p>
                                    <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                                    {error.includes('email') && (
                                        <p className="text-red-500 dark:text-red-400 text-xs mt-2">
                                            💡 Tip: Make sure your email is in the correct format (e.g., user@example.com)
                                        </p>
                                    )}
                                    {error.includes('password') && isLogin && (
                                        <p className="text-red-500 dark:text-red-400 text-xs mt-2">
                                            💡 Tip: Try the demo credentials above or reset your password
                                        </p>
                                    )}
                                    {error.includes('server') && (
                                        <p className="text-red-500 dark:text-red-400 text-xs mt-2">
                                            💡 Tip: Please wait a moment and try again, or check your internet connection
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                    
                    <button 
                        type="submit" 
                        disabled={loading} 
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {loading ? <LoadingSpinner size="sm" /> : (isLogin ? 'Login' : 'Create Account')}
                    </button>
                    
                    <p className="text-center text-sm">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button 
                            type="button" 
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError('');
                                setFieldErrors({});
                            }} 
                            className="font-semibold text-indigo-500 hover:text-indigo-700"
                        >
                            {isLogin ? 'Sign Up' : 'Login'}
                        </button>
                    </p>
                </form>
            </Card>
        </div>
    );
};

// Welcome Page Component
const WelcomePage = ({ user, onFinish }) => {
    useEffect(() => {
        const timer = setTimeout(onFinish, 2500);
        return () => clearTimeout(timer);
    }, [onFinish]);
    
    return (
        <div className="flex flex-col items-center justify-center h-screen w-full bg-indigo-50 dark:bg-indigo-900/50 overflow-hidden">
            <div>
                <h1 className="text-4xl md:text-6xl font-bold text-indigo-800 dark:text-white">
                    Welcome, {user?.name || 'User'}!
                </h1>
                <p className="text-lg text-center text-indigo-600 dark:text-indigo-300 mt-4">
                    Setting up your experience...
                </p>
            </div>
        </div>
    );
};

// Simple Dashboard Component
const SimpleDashboard = ({ user, isDarkMode, onToggleTheme, onLogout }) => {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                            Welcome, {user?.name || 'User'}!
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">Smart Transport System Dashboard</p>
                    </div>
                    <div className="flex space-x-4">
                        <button 
                            onClick={onToggleTheme}
                            className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-shadow"
                        >
                            {isDarkMode ? <Sun size={20}/> : <Moon size={20}/>}
                        </button>
                        <button 
                            onClick={onLogout}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center"
                        >
                            <LogOut size={16} className="mr-2" />
                            Logout
                        </button>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-blue-500 mr-4">
                                <Car className="text-white" size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Current Speed</p>
                                <p className="text-2xl font-bold text-gray-800 dark:text-white">65 km/h</p>
                            </div>
                        </div>
                    </Card>
                    
                    <Card>
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-green-500 mr-4">
                                <Wallet className="text-white" size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Wallet Balance</p>
                                <p className="text-2xl font-bold text-gray-800 dark:text-white">₹1,250</p>
                            </div>
                        </div>
                    </Card>
                    
                    <Card>
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-purple-500 mr-4">
                                <Shield className="text-white" size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Driver Score</p>
                                <p className="text-2xl font-bold text-gray-800 dark:text-white">88/100</p>
                            </div>
                        </div>
                    </Card>
                </div>
                
                <Card>
                    <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">System Status</h2>
                    <div className="space-y-3">
                        <div className="flex items-center p-3 rounded-lg bg-green-100 dark:bg-green-900/20">
                            <CheckCircle className="text-green-600 mr-3" size={20} />
                            <div>
                                <p className="font-semibold text-green-800 dark:text-green-200">System Online</p>
                                <p className="text-sm text-green-700 dark:text-green-300">All services are running normally</p>
                            </div>
                        </div>
                        <div className="flex items-center p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                            <Info className="text-blue-600 mr-3" size={20} />
                            <div>
                                <p className="font-semibold text-blue-800 dark:text-blue-200">Welcome to Smart Transport</p>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Your dashboard is ready to use</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

// Main App Component
const App = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showWelcome, setShowWelcome] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(() => {
        try {
            const saved = localStorage.getItem('darkMode');
            return saved ? JSON.parse(saved) : false;
        } catch (error) {
            console.warn('Failed to load dark mode preference:', error);
            return false;
        }
    });

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const token = localStorage.getItem('token');
                if (token) {
                    try {
                        // Simple token validation - check if it exists and is not expired
                        const tokenParts = token.split('.');
                        if (tokenParts.length === 3) {
                            const payload = JSON.parse(atob(tokenParts[1]));
                            if (payload && payload.exp && payload.exp > Date.now() / 1000) {
                                // Token is valid, set user from payload
                                setUser({
                                    id: payload.id,
                                    email: payload.email,
                                    name: payload.name || payload.email.split('@')[0],
                                    role: payload.role || 'user'
                                });
                            } else {
                                // Token expired
                                localStorage.removeItem('token');
                            }
                        } else {
                            // Invalid token format
                            localStorage.removeItem('token');
                        }
                    } catch (tokenError) {
                        console.warn('Token validation error:', tokenError);
                        localStorage.removeItem('token');
                    }
                }
            } catch (error) {
                console.error('Auth initialization error:', error);
            } finally {
                setLoading(false);
            }
        };

        initializeAuth();
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
            if (isDarkMode) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        } catch (error) {
            console.warn('Failed to save dark mode preference:', error);
        }
    }, [isDarkMode]);

    const handleLogin = async (email, password) => {
        try {
            const response = await auth.login(email, password);
            const { token, user: userData } = response.data;
            
            if (!token || !userData) {
                throw new Error('Invalid response from server');
            }
            
            localStorage.setItem('token', token);
            setUser({
                id: userData.id,
                email: userData.email,
                name: userData.name || email.split('@')[0],
                role: userData.role || 'user'
            });
            setShowWelcome(true);
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    };

    const handleSignup = async (name, email, password) => {
        try {
            const response = await auth.signup(name, email, password);
            const { token, user: userData } = response.data;
            
            if (!token || !userData) {
                throw new Error('Invalid response from server');
            }
            
            localStorage.setItem('token', token);
            setUser({
                id: userData.id,
                email: userData.email,
                name: userData.name || name,
                role: userData.role || 'user'
            });
            setShowWelcome(true);
        } catch (error) {
            console.error('Signup error:', error);
            throw error;
        }
    };

    const handleLogout = () => {
        try {
            localStorage.removeItem('token');
            setUser(null);
            setShowWelcome(false);
        } catch (error) {
            console.error('Logout error:', error);
            // Force logout even if there's an error
            setUser(null);
            setShowWelcome(false);
        }
    };

    const handleWelcomeFinish = () => {
        setShowWelcome(false);
    };

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
                <div className="text-center">
                    <LoadingSpinner size="lg" />
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Loading Smart Transport System...</p>
                </div>
            </div>
        );
    }

    return (
        <ErrorBoundary>
            <ErrorProvider>
                {({ error, showError, clearError }) => {
                    try {
                        return (
                            <div className={`min-h-screen transition-colors duration-300 ${
                                isDarkMode 
                                    ? 'dark bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900' 
                                    : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
                            }`}>
                                <ErrorToast error={error} onClose={clearError} />
                                
                                {!user ? (
                                    <AuthPage onLogin={handleLogin} onSignup={handleSignup} />
                                ) : showWelcome ? (
                                    <WelcomePage user={user} onFinish={handleWelcomeFinish} />
                                ) : (
                                    <SimpleDashboard 
                                        user={user} 
                                        isDarkMode={isDarkMode} 
                                        onToggleTheme={toggleTheme} 
                                        onLogout={handleLogout} 
                                    />
                                )}
                            </div>
                        );
                    } catch (renderError) {
                        console.error('Render error:', renderError);
                        return (
                            <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                                <div className="max-w-md w-full text-center p-6">
                                    <AlertTriangle className="mx-auto text-red-500 mb-4" size={48} />
                                    <h2 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Application Error</h2>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                                        There was an error loading the application. Please try refreshing the page.
                                    </p>
                                    <button 
                                        onClick={() => window.location.reload()} 
                                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center mx-auto"
                                    >
                                        <RefreshCw size={16} className="mr-2" />
                                        Refresh Page
                                    </button>
                                </div>
                            </div>
                        );
                    }
                }}
            </ErrorProvider>
        </ErrorBoundary>
    );
};

export default App;
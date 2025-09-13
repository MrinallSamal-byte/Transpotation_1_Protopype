// Main App Component and Navigation
const UserTabNavigator = ({ user, onLogout }) => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Dashboard': iconName = '🏠'; break;
            case 'Map': iconName = '🗺️'; break;
            case 'Wallet': iconName = '💰'; break;
            case 'Safety': iconName = '🛡️'; break;
            case 'Profile': iconName = '👤'; break;
            default: iconName = '📱';
          }
          return <Text style={{ fontSize: size, color }}>{iconName}</Text>;
        },
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60
        },
        headerShown: false
      })}
    >
      <Tab.Screen name="Dashboard">
        {() => <DashboardScreen user={user} />}
      </Tab.Screen>
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Wallet">
        {() => <WalletScreen user={user} />}
      </Tab.Screen>
      <Tab.Screen name="Safety" component={SafetyScreen} />
      <Tab.Screen name="Profile">
        {() => <ProfileScreen user={user} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

// Main App Component
const App = () => {
  const [appStatus, setAppStatus] = useState('auth');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');
      
      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setAppStatus('ready');
      } else {
        setAppStatus('auth');
      }
    } catch (error) {
      setAppStatus('auth');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setAppStatus('welcome');
  };

  const handleWelcomeFinish = () => {
    setAppStatus('ready');
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      setUser(null);
      setAppStatus('auth');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]}>
        <LoadingSpinner size="large" />
        <Text style={styles.loadingText}>Loading...</Text>
      </SafeAreaView>
    );
  }

  const renderApp = () => {
    switch(appStatus) {
      case 'auth':
        return <AuthScreen onLogin={handleLogin} />;
      case 'welcome':
        return <WelcomeScreen user={user} onFinish={handleWelcomeFinish} />;
      case 'ready':
        return user?.role === 'admin' 
          ? <AdminDashboardScreen onLogout={handleLogout} />
          : <UserTabNavigator user={user} onLogout={handleLogout} />;
      default:
        return <AuthScreen onLogin={handleLogin} />;
    }
  };

  return (
    <ErrorProvider>
      <NavigationContainer>
        {renderApp()}
        <ErrorToastWrapper />
      </NavigationContainer>
    </ErrorProvider>
  );
};

const ErrorToastWrapper = () => {
  const { error, clearError } = useError();
  return <ErrorToast error={error} onClose={clearError} />;
};

export default App;
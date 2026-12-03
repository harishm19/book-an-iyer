import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from './store';
import { colors } from './theme';
import HomeScreen from './screens/HomeScreen';
import ServicesScreen from './screens/ServicesScreen';
import CeremonyListScreen from './screens/CeremonyListScreen';
import CeremonyScreen from './screens/CeremonyScreen';
import IyerListScreen from './screens/IyerListScreen';
import IyerScreen from './screens/IyerScreen';
import BookScreen from './screens/BookScreen';
import PayBookingScreen, { BookingConfirmedScreen } from './screens/PayBookingScreen';
import BookingsScreen from './screens/BookingsScreen';
import BookingDetailScreen from './screens/BookingDetailScreen';
import AccountScreen from './screens/AccountScreen';
import CityScreen from './screens/CityScreen';
import RoleScreen from './screens/RoleScreen';
import UserLoginScreen from './screens/UserLoginScreen';
import AdminLoginScreen from './screens/AdminLoginScreen';
import ShopScreen from './screens/ShopScreen';
import ProductScreen from './screens/ProductScreen';
import CartScreen, { OrderDoneScreen } from './screens/CartScreen';
import PanchangamScreen from './screens/PanchangamScreen';
import { AboutScreen, ContactScreen } from './screens/InfoScreens';
import AdminHomeScreen from './screens/AdminHomeScreen';
import AdminOrdersScreen from './screens/AdminOrdersScreen';
import AdminProductsScreen from './screens/AdminProductsScreen';
import AdminAuthScreen from './screens/AdminAuthScreen';
import IyerBookingsScreen from './screens/IyerBookingsScreen';
import { AdminInventoryScreen, AdminIyersScreen, AdminPaymentsScreen, AdminReportsScreen } from './screens/AdminDesk';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function tabIcon(route, color, size) {
  const icons = {
    Home: 'home',
    Services: 'grid',
    Shop: 'bag-handle',
    Bookings: 'key',
    Calendar: 'calendar',
    Account: 'person',
    Dashboard: 'speedometer',
    Orders: 'receipt',
    Products: 'pricetags',
  };
  return <Ionicons name={icons[route.name]} size={size} color={color} />;
}

function tabOptions(t) {
  return ({ route }) => ({
    headerShown: false,
    tabBarActiveTintColor: colors.red,
    tabBarInactiveTintColor: colors.muted,
    tabBarStyle: {
      backgroundColor: colors.card,
      borderTopColor: colors.line,
      height: 62,
      paddingTop: 4,
      paddingBottom: 8,
    },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
    tabBarItemStyle: { paddingTop: 2 },
    tabBarIcon: ({ color, size }) => tabIcon(route, color, size),
    title: t(route.name === 'Home' ? 'home' : route.name === 'Services' ? 'services' : route.name === 'Shop' ? 'shop' : route.name === 'Bookings' ? 'bookings' : route.name === 'Account' ? 'account' : route.name === 'Dashboard' ? 'dashboard' : route.name === 'Orders' ? 'orders' : 'productsAdmin'),
  });
}

function UserTabs() {
  const { t } = useApp();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const base = tabOptions(t)({ route });
        const titles = { Home: t('home'), Calendar: t('calendar'), Account: t('profileTitle') };
        return { ...base, title: titles[route.name] || base.title };
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Calendar" component={PanchangamScreen} />
      <Tab.Screen name="Account" component={AccountScreen} />
    </Tab.Navigator>
  );
}

function AdminTabs() {
  const { t } = useApp();
  return (
    <Tab.Navigator screenOptions={tabOptions(t)}>
      <Tab.Screen name="Dashboard" component={AdminHomeScreen} />
      <Tab.Screen name="Orders" component={AdminOrdersScreen} />
      <Tab.Screen name="Products" component={AdminProductsScreen} />
    </Tab.Navigator>
  );
}

function IyerTabs() {
  const { t } = useApp();
  return (
    <Tab.Navigator screenOptions={tabOptions(t)}>
      <Tab.Screen name="Bookings" component={IyerBookingsScreen} />
    </Tab.Navigator>
  );
}

function sharedScreens() {
  return [
    <Stack.Screen key="CeremonyList" name="CeremonyList" component={CeremonyListScreen} />,
    <Stack.Screen key="Ceremony" name="Ceremony" component={CeremonyScreen} />,
    <Stack.Screen key="IyerList" name="IyerList" component={IyerListScreen} />,
    <Stack.Screen key="Iyer" name="Iyer" component={IyerScreen} />,
    <Stack.Screen key="Book" name="Book" component={BookScreen} />,
    <Stack.Screen key="PayBooking" name="PayBooking" component={PayBookingScreen} />,
    <Stack.Screen key="BookingConfirmed" name="BookingConfirmed" component={BookingConfirmedScreen} />,
    <Stack.Screen key="BookingDetail" name="BookingDetail" component={BookingDetailScreen} />,
    <Stack.Screen key="City" name="City" component={CityScreen} options={{ presentation: 'modal' }} />,
    <Stack.Screen key="Panchangam" name="Panchangam" component={PanchangamScreen} />,
    <Stack.Screen key="Bookings" name="Bookings" component={BookingsScreen} />,
    <Stack.Screen key="Services" name="Services" component={ServicesScreen} />,
    <Stack.Screen key="Shop" name="Shop" component={ShopScreen} />,
    <Stack.Screen key="About" name="About" component={AboutScreen} />,
    <Stack.Screen key="Contact" name="Contact" component={ContactScreen} />,
    <Stack.Screen key="Product" name="Product" component={ProductScreen} />,
    <Stack.Screen key="Cart" name="Cart" component={CartScreen} />,
    <Stack.Screen key="OrderDone" name="OrderDone" component={OrderDoneScreen} />,
  ];
}

export function RootNavigator() {
  const { session } = useApp();
  if (!session) {
    return (
      <Stack.Navigator key="auth" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Role" component={RoleScreen} />
        <Stack.Screen name="UserLogin" component={UserLoginScreen} />
        <Stack.Screen name="IyerLogin" component={AdminLoginScreen} />
        <Stack.Screen name="AdminLogin" component={AdminAuthScreen} />
      </Stack.Navigator>
    );
  }
  if (session.role === 'admin') {
    return (
      <Stack.Navigator key="admin" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={AdminTabs} />
        <Stack.Screen name="Inventory" component={AdminInventoryScreen} />
        <Stack.Screen name="Reports" component={AdminReportsScreen} />
        <Stack.Screen name="Payments" component={AdminPaymentsScreen} />
        <Stack.Screen name="IyerAccess" component={AdminIyersScreen} />
        {sharedScreens()}
      </Stack.Navigator>
    );
  }
  if (session.role === 'iyer') {
    return (
      <Stack.Navigator key="iyer" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={IyerTabs} />
        <Stack.Screen name="BookingDetail" component={BookingDetailScreen} />
      </Stack.Navigator>
    );
  }
  return (
    <Stack.Navigator key="user" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={UserTabs} />
      {sharedScreens()}
    </Stack.Navigator>
  );
}

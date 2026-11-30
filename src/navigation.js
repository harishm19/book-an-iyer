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
import BookingsScreen from './screens/BookingsScreen';
import BookingDetailScreen from './screens/BookingDetailScreen';
import AccountScreen from './screens/AccountScreen';
import CityScreen from './screens/CityScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  const { t } = useApp();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.maroon,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.line },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: 'home',
            Services: 'grid',
            Bookings: 'calendar',
            Account: 'person',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: t('home') }} />
      <Tab.Screen name="Services" component={ServicesScreen} options={{ title: t('services') }} />
      <Tab.Screen name="Bookings" component={BookingsScreen} options={{ title: t('bookings') }} />
      <Tab.Screen name="Account" component={AccountScreen} options={{ title: t('account') }} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen name="CeremonyList" component={CeremonyListScreen} />
      <Stack.Screen name="Ceremony" component={CeremonyScreen} />
      <Stack.Screen name="IyerList" component={IyerListScreen} />
      <Stack.Screen name="Iyer" component={IyerScreen} />
      <Stack.Screen name="Book" component={BookScreen} />
      <Stack.Screen name="BookingDetail" component={BookingDetailScreen} />
      <Stack.Screen name="City" component={CityScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}

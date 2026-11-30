import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCity } from './data';
import { bi } from './format';
import { useApp } from './store';
import { colors } from './theme';
import { LanguageToggle } from './components';

export default function SideDrawer() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { t, language, cityId, logout, session, profile, menuOpen, setMenuOpen } = useApp();
  if (!menuOpen) return null;

  const city = getCity(cityId);
  const displayName = profile.name || session?.name || t('userName');

  function close() {
    setMenuOpen(false);
  }

  function open(name, params) {
    close();
    navigation.navigate(name, params);
  }

  return (
    <View style={styles.scrim}>
      <View style={[styles.drawer, { paddingTop: insets.top + 18, paddingBottom: insets.bottom }]}>
        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          <View style={styles.brand}>
            <MaterialCommunityIcons name="om" size={26} color={colors.orange} />
            <Text style={styles.brandText}>{t('appName')}</Text>
          </View>
          <View style={styles.who}>
            <View style={styles.avatar}>
              <Text style={styles.initial}>{displayName.trim().slice(0, 1)}</Text>
            </View>
            <Text style={styles.name} numberOfLines={1}>{displayName}</Text>
          </View>
          <Pressable style={styles.edit} onPress={() => open('Tabs', { screen: 'Account' })}>
            <Text style={styles.editText}>{t('editProfile')}</Text>
          </Pressable>
          <Row icon="person-outline" label={t('aboutUs')} onPress={() => open('About')} />
          <Row icon="calendar-outline" label={t('calendar')} onPress={() => open('Tabs', { screen: 'Calendar' })} />
          <Row icon="bookmark-outline" label={t('myBookings')} onPress={() => open('Bookings')} />
          <Row icon="notifications-outline" label={t('requests')} onPress={() => open('Bookings')} />
          <Row icon="bag-handle-outline" label={t('shop')} onPress={() => open('Shop')} />
          <Row icon="grid-outline" label={t('allPoojas')} onPress={() => open('Services')} />
          <Row icon="location-outline" label={bi(language, city)} onPress={() => open('City')} />
          <View style={styles.langRow}>
            <Ionicons name="globe-outline" size={22} color="#6B6B6B" />
            <Text style={styles.label}>{t('language')}</Text>
            <LanguageToggle />
          </View>
          <Row icon="call-outline" label={t('contactUs')} onPress={() => open('Contact')} />
          <Row
            icon="log-out-outline"
            label={t('signOut')}
            onPress={() => {
              close();
              logout();
            }}
          />
        </ScrollView>
      </View>
      <Pressable style={styles.rest} onPress={close} />
    </View>
  );
}

function Row({ icon, label, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Ionicons name={icon} size={22} color="#6B6B6B" />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.45)',
    zIndex: 40,
  },
  drawer: { width: '82%', maxWidth: 320, height: '100%', backgroundColor: colors.card },
  body: { paddingHorizontal: 22, paddingBottom: 28 },
  brand: { width: '100%', alignItems: 'center', marginBottom: 22 },
  brandText: { color: colors.orange, fontSize: 26, fontWeight: '800', marginTop: 4, textAlign: 'center' },
  who: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFE0B2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: { color: colors.ink, fontWeight: '800', fontSize: 22 },
  name: { flex: 1, minWidth: 0, color: colors.ink, fontWeight: '700', fontSize: 16 },
  edit: {
    alignSelf: 'flex-start',
    backgroundColor: colors.orange,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 18,
  },
  editText: { color: colors.card, fontWeight: '800' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 11 },
  label: { flex: 1, minWidth: 0, color: '#3A3A3A', fontSize: 16 },
  langRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 8 },
  rest: { flex: 1 },
});

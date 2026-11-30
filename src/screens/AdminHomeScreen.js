import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, PrimaryButton } from '../components';
import { money } from '../format';

export default function AdminHomeScreen() {
  const { t, bookings, orders, logout } = useApp();
  const openBookings = bookings.filter((item) => item.status === 'confirmed').length;
  const pendingOrders = orders.filter((item) => item.status !== 'delivered').length;
  const revenue = orders.reduce((sum, item) => sum + item.total, 0);

  return (
    <View style={styles.screen}>
      <AppHeader title={t('dashboard')} subtitle={t('iAmIyer')} />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.grid}>
          <Stat label={t('devoteeBookings')} value={String(openBookings)} />
          <Stat label={t('shopOrders')} value={String(pendingOrders)} />
          <Stat label={t('total')} value={money(revenue)} />
        </View>
        <Text style={styles.note}>{t('demo')}</Text>
        <PrimaryButton label={t('logout')} onPress={logout} />
      </ScrollView>
    </View>
  );
}

function Stat({ label, value }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: { width: '47%', backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line },
  value: { color: colors.maroon, fontSize: 22, fontWeight: '800' },
  label: { color: colors.muted, marginTop: 4 },
  note: { color: colors.muted, lineHeight: 20 },
});

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, PrimaryButton } from '../components';
import { money } from '../format';

export default function AdminHomeScreen({ navigation }) {
  const { t, bookings, orders, payments, iyerAccounts, logout } = useApp();
  const openBookings = bookings.filter((item) => item.status === 'requested' || item.status === 'confirmed').length;
  const waitingIyers = iyerAccounts.filter((item) => item.status === 'pending').length;
  const pendingPay = payments.filter((item) => item.status !== 'received').reduce((sum, item) => sum + item.amount, 0);

  const tools = [
    ['Orders', t('orders')],
    ['Inventory', t('inventory')],
    ['Products', t('productMaster')],
    ['Reports', t('reports')],
    ['Payments', t('payments')],
    ['IyerAccess', t('iyerAccess')],
  ];

  return (
    <View style={styles.screen}>
      <AppHeader title={t('dashboard')} subtitle={t('iAmAdmin')} />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.grid}>
          <Stat label={t('devoteeBookings')} value={String(openBookings)} />
          <Stat label={t('shopOrders')} value={String(orders.length)} />
          <Stat label={t('toCollect')} value={money(pendingPay)} />
        </View>
        {tools.map(([name, label]) => (
          <Pressable key={name} style={styles.tool} onPress={() => navigation.navigate(name)}>
            <Text style={styles.toolText}>{name === 'IyerAccess' && waitingIyers ? `${label} (${waitingIyers})` : label}</Text>
          </Pressable>
        ))}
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
  body: { padding: 16, gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: { width: '47%', backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line },
  value: { color: colors.maroon, fontSize: 20, fontWeight: '800' },
  label: { color: colors.muted, marginTop: 4 },
  tool: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.line },
  toolText: { color: colors.ink, fontWeight: '800', fontSize: 16 },
});

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, EmptyState } from '../components';
import { bi, money } from '../format';

export default function AdminOrdersScreen() {
  const { t, language, orders, updateOrder } = useApp();
  return (
    <View style={styles.screen}>
      <AppHeader title={t('orders')} subtitle={t('shopOrders')} />
      <ScrollView contentContainerStyle={styles.body}>
        {orders.length === 0 ? <EmptyState title={t('noOrders')} /> : null}
        {orders.map((order) => (
          <View key={order.id} style={styles.card}>
            <Text style={styles.id}>{order.id}</Text>
            <Text style={styles.meta}>{order.name} · {order.phone}</Text>
            <Text style={styles.meta}>{order.address}</Text>
            {order.items.map((item) => (
              <Text key={item.productId} style={styles.line}>{bi(language, item)} × {item.qty}</Text>
            ))}
            <Text style={styles.price}>{money(order.total)} · {order.status === 'delivered' ? t('delivered') : t('pending')}</Text>
            {order.status !== 'delivered' ? (
              <Pressable onPress={() => updateOrder(order.id, 'delivered')} style={styles.button}>
                <Text style={styles.buttonText}>{t('markDelivered')}</Text>
              </Pressable>
            ) : null}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 10 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line, gap: 4 },
  id: { color: colors.ink, fontWeight: '800' },
  meta: { color: colors.muted },
  line: { color: colors.ink },
  price: { color: colors.maroon, fontWeight: '800', marginTop: 4 },
  button: { marginTop: 8, alignSelf: 'flex-start', backgroundColor: colors.maroon, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  buttonText: { color: colors.cream, fontWeight: '700' },
});

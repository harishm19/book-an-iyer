import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, EmptyState, Field, PrimaryButton } from '../components';

export default function CartScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t, language, cart, setQty, clearCart, placeOrder, profile, catalog } = useApp();
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const lines = cart.map((item) => ({ ...item, product: catalog.find((product) => product.id === item.productId) })).filter((item) => item.product);
  const total = lines.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  function submit() {
    if (!lines.length) return;
    if (lines.some((item) => item.qty > (item.product.stock ?? 0))) {
      setError(t('outOfStock'));
      return;
    }
    if (!name.trim()) {
      setError(t('required'));
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 10) {
      setError(t('phoneInvalid'));
      return;
    }
    if (!address.trim()) {
      setError(t('addressRequired'));
      return;
    }
    const order = {
      id: `ORD${Date.now().toString().slice(-8)}`,
      items: lines.map((item) => ({ productId: item.productId, qty: item.qty, price: item.product.price, ta: item.product.ta, en: item.product.en })),
      total,
      name: name.trim(),
      phone: digits,
      address: address.trim(),
      status: 'pending',
    };
    placeOrder(order);
    clearCart();
    navigation.replace('OrderDone', { order });
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={t('cart')} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        {lines.length === 0 ? <EmptyState title={t('emptyCart')} action={t('shop')} onAction={() => navigation.navigate('Tabs', { screen: 'Shop' })} /> : null}
        {lines.map((item) => (
          <View key={item.productId} style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{bi(language, item.product)}</Text>
              <Text style={styles.price}>{money(item.product.price * item.qty)}</Text>
            </View>
            <View style={styles.qty}>
              <Pressable onPress={() => setQty(item.productId, item.qty - 1)} style={styles.step}><Text style={styles.stepText}>−</Text></Pressable>
              <Text style={styles.qtyText}>{item.qty}</Text>
              <Pressable onPress={() => setQty(item.productId, item.qty + 1)} style={styles.step}><Text style={styles.stepText}>+</Text></Pressable>
            </View>
          </View>
        ))}
        {lines.length > 0 ? (
          <>
            <Text style={styles.total}>{t('total')} {money(total)}</Text>
            <Field label={t('name')} value={name} onChangeText={setName} placeholder={t('nameHint')} />
            <Field label={t('phone')} value={phone} onChangeText={setPhone} placeholder={t('phoneHint')} keyboardType="phone-pad" />
            <Field label={t('address')} value={address} onChangeText={setAddress} placeholder={t('addressHintHome')} multiline />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Text style={styles.note}>{t('orderNote')}</Text>
          </>
        ) : null}
      </ScrollView>
      {lines.length > 0 ? (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <PrimaryButton label={t('placeOrder')} onPress={submit} />
        </View>
      ) : null}
    </View>
  );
}

export function OrderCard({ order, language, t }) {
  return (
    <View style={styles.detail}>
      <Text style={styles.name}>{order.id}</Text>
      <Text style={styles.status}>{order.status === 'delivered' ? t('delivered') : t('pending')}</Text>
      {order.items.map((item) => (
        <View key={item.productId} style={styles.line}>
          <Text style={styles.lineName}>{bi(language, item)} × {item.qty}</Text>
          <Text style={styles.price}>{money(item.price * item.qty)}</Text>
        </View>
      ))}
      <Text style={styles.total}>{t('total')} {money(order.total)}</Text>
      <Text style={styles.note}>{order.name}</Text>
      <Text style={styles.note}>{order.phone}</Text>
      <Text style={styles.note}>{order.address}</Text>
    </View>
  );
}

export function OrderDoneScreen({ navigation, route }) {
  const { t, language, orders } = useApp();
  const snapshot = route.params?.order;
  const order = orders.find((item) => item.id === snapshot?.id) || snapshot;
  return (
    <View style={styles.screen}>
      <AppHeader title={t('orderPlaced')} />
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.name}>{t('orderPlaced')}</Text>
        {order ? <OrderCard order={order} language={language} t={t} /> : <Text style={styles.note}>{t('noOrders')}</Text>}
        <Text style={styles.note}>{t('orderNote')}</Text>
        <PrimaryButton label={t('orders')} onPress={() => navigation.navigate('Tabs', { screen: 'Account' })} />
        <PrimaryButton label={t('home')} onPress={() => navigation.navigate('Tabs', { screen: 'Home' })} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 10 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: colors.line },
  name: { color: colors.ink, fontWeight: '800' },
  price: { color: colors.maroon, marginTop: 4, fontWeight: '700' },
  qty: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  step: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F4E1D2', alignItems: 'center', justifyContent: 'center' },
  stepText: { color: colors.maroon, fontSize: 18, fontWeight: '800' },
  qtyText: { color: colors.ink, fontWeight: '800', minWidth: 16, textAlign: 'center' },
  total: { color: colors.ink, fontWeight: '800', fontSize: 18, marginTop: 8 },
  error: { color: colors.danger },
  note: { color: colors.muted, lineHeight: 20 },
  footer: { padding: 16, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.line },
  detail: { backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line, gap: 6, marginBottom: 10 },
  status: { color: colors.saffron, fontWeight: '700' },
  line: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  lineName: { flex: 1, minWidth: 0, color: colors.ink, lineHeight: 20 },
});

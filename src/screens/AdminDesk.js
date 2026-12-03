import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCeremony, iyers } from '../data';
import { money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, EmptyState } from '../components';

export function AdminInventoryScreen({ navigation }) {
  const { t, language, catalog, adjustStock } = useApp();
  return (
    <View style={styles.screen}>
      <AppHeader title={t('inventory')} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body}>
        {catalog.map((item) => (
          <View key={item.id} style={styles.stockRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{language === 'ta' ? item.ta : item.en}</Text>
              <Text style={[styles.meta, item.stock < 5 && styles.low]}>
                {t('stock')}: {item.stock}
                {item.stock < 5 ? ` · ${t('lowStock')}` : ''}
              </Text>
            </View>
            <Pressable style={styles.step} onPress={() => adjustStock(item.id, -1)}><Text style={styles.stepText}>−</Text></Pressable>
            <Pressable style={styles.step} onPress={() => adjustStock(item.id, 1)}><Text style={styles.stepText}>+</Text></Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export function AdminReportsScreen({ navigation }) {
  const { t, bookings, orders, payments } = useApp();
  const homams = bookings.filter((item) => getCeremony(item.ceremonyId)?.category === 'homam').length;
  const received = payments.filter((item) => item.status === 'received').reduce((sum, item) => sum + item.amount, 0);
  const pending = payments.filter((item) => item.status !== 'received').reduce((sum, item) => sum + item.amount, 0);
  const shopTotal = orders.reduce((sum, item) => sum + item.total, 0);
  return (
    <View style={styles.screen}>
      <AppHeader title={t('reports')} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body}>
        <Stat label={t('poojaOrders')} value={String(bookings.length)} />
        <Stat label={t('homamLabel')} value={String(homams)} />
        <Stat label={t('shopOrders')} value={String(orders.length)} />
        <Stat label={t('shop')} value={money(shopTotal)} />
        <Stat label={t('received')} value={money(received)} />
        <Stat label={t('pending')} value={money(pending)} />
        <Stat label={t('requested')} value={String(bookings.filter((item) => item.status === 'requested').length)} />
        <Stat label={t('rejected')} value={String(bookings.filter((item) => item.status === 'rejected').length)} />
      </ScrollView>
    </View>
  );
}

export function AdminPaymentsScreen({ navigation }) {
  const { t, payments, setPaymentStatus } = useApp();
  const received = payments.filter((item) => item.status === 'received').reduce((sum, item) => sum + item.amount, 0);
  const due = payments.filter((item) => item.status !== 'received').reduce((sum, item) => sum + item.amount, 0);
  return (
    <View style={styles.screen}>
      <AppHeader title={t('payments')} subtitle={`${t('received')} ${money(received)} · ${t('toCollect')} ${money(due)}`} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body}>
        {payments.length === 0 ? <EmptyState title={t('noOrders')} /> : null}
        {payments.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.name}>{item.ref}</Text>
            <Text style={styles.meta}>{item.name} · {item.kind === 'booking' ? t('poojaOrders') : t('shopOrders')}</Text>
            <Text style={styles.price}>{money(item.amount)} · {item.status === 'received' ? t('received') : t('toCollect')}</Text>
            {item.status !== 'received' ? (
              <Pressable style={styles.ok} onPress={() => setPaymentStatus(item.id, 'received')}>
                <Text style={styles.okText}>{t('markReceived')}</Text>
              </Pressable>
            ) : null}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export function AdminIyersScreen({ navigation }) {
  const { t, language, iyerAccounts, setIyerAccess } = useApp();
  return (
    <View style={styles.screen}>
      <AppHeader title={t('iyerAccess')} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body}>
        {iyerAccounts.map((account) => (
          <IyerCard key={account.id} account={account} t={t} language={language} onAccess={setIyerAccess} />
        ))}
      </ScrollView>
    </View>
  );
}

function IyerCard({ account, t, language, onAccess }) {
  const [iyerId, setIyerId] = useState(account.iyerId || iyers[0]?.id);
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{account.name}</Text>
      <Text style={styles.meta}>{account.phone} · {t(account.status === 'approved' ? 'confirmed' : account.status === 'rejected' ? 'rejected' : 'requested')}</Text>
      {account.status !== 'approved' ? (
        <>
          <Text style={styles.meta}>{t('assignIyer')}</Text>
          <View style={styles.picks}>
            {iyers.map((iyer) => (
              <Pressable key={iyer.id} style={[styles.pick, iyerId === iyer.id && styles.pickOn]} onPress={() => setIyerId(iyer.id)}>
                <Text style={[styles.pickText, iyerId === iyer.id && styles.pickTextOn]} numberOfLines={1}>
                  {language === 'ta' ? iyer.name : iyer.nameEn}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.actions}>
            <Pressable style={styles.ok} onPress={() => onAccess(account.id, 'approved', iyerId)}>
              <Text style={styles.okText}>{t('approve')}</Text>
            </Pressable>
            <Pressable style={styles.no} onPress={() => onAccess(account.id, 'rejected', iyerId)}>
              <Text style={styles.noText}>{t('reject')}</Text>
            </Pressable>
          </View>
        </>
      ) : null}
    </View>
  );
}

function Stat({ label, value }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.meta}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 10 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line, gap: 6 },
  stockRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line },
  name: { color: colors.ink, fontWeight: '800' },
  meta: { color: colors.muted },
  low: { color: colors.danger, fontWeight: '700' },
  price: { color: colors.maroon, fontWeight: '800' },
  step: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#F4E1D2', alignItems: 'center', justifyContent: 'center' },
  stepText: { color: colors.maroon, fontSize: 20, fontWeight: '800' },
  stat: { backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line },
  value: { color: colors.maroon, fontSize: 22, fontWeight: '800' },
  ok: { alignSelf: 'flex-start', backgroundColor: colors.maroon, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  okText: { color: colors.cream, fontWeight: '800' },
  no: { alignSelf: 'flex-start', backgroundColor: '#F8E6E8', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  noText: { color: colors.danger, fontWeight: '800' },
  actions: { flexDirection: 'row', gap: 8 },
  picks: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pick: { borderRadius: 999, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 10, paddingVertical: 6, maxWidth: '100%' },
  pickOn: { backgroundColor: colors.maroon, borderColor: colors.maroon },
  pickText: { color: colors.ink, fontWeight: '700' },
  pickTextOn: { color: colors.cream },
});

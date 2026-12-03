import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCeremony, getIyer, slots } from '../data';
import { bi, formatDate, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, Choice, Field, PrimaryButton } from '../components';

const METHODS = ['upi', 'card', 'netbanking'];

export default function PayBookingScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { t, language, addBooking, allIyers } = useApp();
  const draft = route.params?.draft;
  const [method, setMethod] = useState('upi');
  const [upi, setUpi] = useState('');
  const [last4, setLast4] = useState('');
  const [bank, setBank] = useState('');
  const [error, setError] = useState('');

  if (!draft) {
    return (
      <View style={styles.screen}>
        <AppHeader title={t('payTitle')} onBack={() => navigation.goBack()} />
        <Text style={styles.missing}>{t('missing')}</Text>
      </View>
    );
  }

  const ceremony = getCeremony(draft.ceremonyId);
  const iyer = getIyer(draft.iyerId, allIyers);
  const slot = slots.find((item) => item.id === draft.slot);

  function pay() {
    let paymentRef = '';
    if (method === 'upi') {
      if (!upi.includes('@') || upi.trim().length < 5) {
        setError(t('required'));
        return;
      }
      paymentRef = upi.trim();
    } else if (method === 'card') {
      if (!/^\d{4}$/.test(last4.trim())) {
        setError(t('required'));
        return;
      }
      paymentRef = `•••• ${last4.trim()}`;
    } else if (!bank.trim()) {
      setError(t('required'));
      return;
    } else {
      paymentRef = bank.trim();
    }
    const booking = {
      ...draft,
      paymentMethod: method,
      paymentRef,
      paymentStatus: 'received',
    };
    addBooking(booking);
    navigation.replace('BookingConfirmed', { id: booking.id });
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={t('payTitle')} subtitle={ceremony ? bi(language, ceremony) : ''} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.strong}>{ceremony ? bi(language, ceremony) : draft.ceremonyId}</Text>
          <Text style={styles.meta}>{iyer ? (language === 'ta' ? iyer.name : iyer.nameEn) : ''}</Text>
          <Text style={styles.meta}>{formatDate(draft.date, language)} · {slot ? bi(language, slot) : ''}</Text>
          <Text style={styles.total}>{money(draft.total)}</Text>
        </View>
        <Text style={styles.label}>{t('payMethod')}</Text>
        <View style={styles.wrap}>
          {METHODS.map((item) => (
            <Choice key={item} label={t(item)} selected={method === item} onPress={() => { setMethod(item); setError(''); }} />
          ))}
        </View>
        {method === 'upi' ? <Field label={t('upiId')} value={upi} onChangeText={setUpi} placeholder={t('upiHint')} /> : null}
        {method === 'card' ? (
          <Field label={t('cardLast4')} value={last4} onChangeText={setLast4} placeholder="1234" keyboardType="number-pad" maxLength={4} />
        ) : null}
        {method === 'netbanking' ? <Field label={t('bankName')} value={bank} onChangeText={setBank} placeholder={t('bankName')} /> : null}
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Text style={styles.note}>{t('paySample')}</Text>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <PrimaryButton label={`${t('payTitle')} ${money(draft.total)}`} onPress={pay} />
      </View>
    </View>
  );
}

export function BookingConfirmedScreen({ navigation, route }) {
  const { t, language, bookings, allIyers } = useApp();
  const booking = bookings.find((item) => item.id === route.params?.id);
  const ceremony = booking ? getCeremony(booking.ceremonyId) : null;
  const iyer = booking ? getIyer(booking.iyerId, allIyers) : null;
  const slot = booking ? slots.find((item) => item.id === booking.slot) : null;

  return (
    <View style={styles.screen}>
      <AppHeader title={t('orderConfirmed')} />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.done}>
          <Text style={styles.doneMark}>✓</Text>
          <Text style={styles.doneTitle}>{t('orderConfirmed')}</Text>
          <Text style={styles.doneSub}>{t('paymentReceived')}</Text>
        </View>
        {booking ? (
          <View style={styles.card}>
            <Text style={styles.strong}>{ceremony ? bi(language, ceremony) : booking.ceremonyId}</Text>
            <Text style={styles.meta}>{iyer ? (language === 'ta' ? iyer.name : iyer.nameEn) : ''}</Text>
            <Text style={styles.meta}>{formatDate(booking.date, language)} · {slot ? bi(language, slot) : ''}</Text>
            <Text style={styles.meta}>{t('bookingId')}: {booking.id}</Text>
            <Text style={styles.meta}>{t(booking.paymentMethod)} · {booking.paymentRef}</Text>
            <Text style={styles.total}>{money(booking.total)}</Text>
          </View>
        ) : (
          <Text style={styles.note}>{t('missing')}</Text>
        )}
        <PrimaryButton label={t('viewBooking')} onPress={() => navigation.replace('BookingDetail', { id: route.params?.id })} />
        <View style={{ height: 10 }} />
        <PrimaryButton label={t('home')} onPress={() => navigation.navigate('Tabs', { screen: 'Home' })} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, paddingBottom: 28 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line, marginBottom: 14 },
  strong: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  meta: { color: colors.muted, marginTop: 4, lineHeight: 20 },
  total: { color: colors.maroon, fontWeight: '800', fontSize: 22, marginTop: 10 },
  label: { color: colors.ink, fontWeight: '800', marginBottom: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  error: { color: colors.danger, marginBottom: 8 },
  note: { color: colors.muted, lineHeight: 20, marginTop: 8 },
  footer: { padding: 16, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.line },
  missing: { padding: 24, color: colors.muted },
  done: { alignItems: 'center', marginBottom: 16 },
  doneMark: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E5F5EC',
    color: colors.green,
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 64,
    overflow: 'hidden',
  },
  doneTitle: { color: colors.ink, fontWeight: '800', fontSize: 22, marginTop: 10 },
  doneSub: { color: colors.green, fontWeight: '700', marginTop: 4 },
});

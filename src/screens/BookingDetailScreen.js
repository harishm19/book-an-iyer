import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCeremony, getCity, getIyer, gothrams, nakshatrams, slots } from '../data';
import { bi, choiceLabel, formatDate, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, PrimaryButton } from '../components';

const modeKey = { home: 'homeMode', temple: 'templeMode', virtual: 'virtualMode' };

export default function BookingDetailScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { t, language, bookings, cancelBooking } = useApp();
  const booking = bookings.find((item) => item.id === route.params?.id);

  if (!booking) {
    return (
      <View style={styles.screen}>
        <AppHeader title={t('bookings')} onBack={() => navigation.goBack()} />
        <Text style={styles.missing}>{t('missing')}</Text>
      </View>
    );
  }

  const ceremony = getCeremony(booking.ceremonyId);
  const iyer = getIyer(booking.iyerId);
  const city = getCity(booking.cityId);
  const slot = slots.find((item) => item.id === booking.slot);

  function cancel() {
    Alert.alert(t('cancelTitle'), t('cancelBody'), [
      { text: t('back'), style: 'cancel' },
      { text: t('cancel'), style: 'destructive', onPress: () => cancelBooking(booking.id) },
    ]);
  }

  return (
    <View style={styles.screen}>
      <AppHeader
        title={ceremony ? bi(language, ceremony) : t('bookings')}
        subtitle={booking.id}
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={[styles.banner, booking.status === 'cancelled' && styles.bannerOff]}>
          <Text style={styles.bannerText}>{t(booking.status)}</Text>
        </View>
        <Card>
          <Row label={t('bookingId')} value={booking.id} />
          <Row label={t('iyers')} value={iyer ? (language === 'ta' ? iyer.name : iyer.nameEn) : '—'} />
          <Row label={t('when')} value={`${formatDate(booking.date, language)} · ${slot ? bi(language, slot) : ''}`} />
          <Row label={t('where')} value={t(modeKey[booking.mode])} />
          <Row label={t('city')} value={city ? bi(language, city) : ''} />
          {booking.address ? <Row label={t('place')} value={booking.address} /> : null}
        </Card>
        <Card>
          <Row label={t('name')} value={booking.name} />
          <Row label={t('phone')} value={booking.phone} />
          {booking.gothram ? <Row label={t('gothram')} value={choiceLabel(gothrams, booking.gothram, language)} /> : null}
          {booking.nakshatram ? (
            <Row label={t('nakshatram')} value={choiceLabel(nakshatrams, booking.nakshatram, language)} />
          ) : null}
          {booking.notes ? <Row label={t('notes')} value={booking.notes} /> : null}
        </Card>
        <Card>
          <Row label={t('poojaFee')} value={money(booking.dakshina)} />
          {booking.travel > 0 ? <Row label={t('travel')} value={money(booking.travel)} /> : null}
          {booking.samagriCost > 0 ? <Row label={t('samagri')} value={money(booking.samagriCost)} /> : null}
          <Row label={t('total')} value={money(booking.total)} />
        </Card>
        <Text style={styles.note}>{t('demo')}</Text>
      </ScrollView>
      {booking.status === 'confirmed' ? (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <PrimaryButton label={t('cancel')} onPress={cancel} />
        </View>
      ) : null}
    </View>
  );
}

function Card({ children }) {
  return <View style={styles.card}>{children}</View>;
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 12 },
  banner: { backgroundColor: '#E5F5EC', borderRadius: 14, padding: 14 },
  bannerOff: { backgroundColor: '#F8E6E8' },
  bannerText: { color: colors.ink, fontWeight: '800', textAlign: 'center' },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 10,
  },
  row: { gap: 2 },
  label: { color: colors.muted, fontSize: 12 },
  value: { color: colors.ink, fontWeight: '700', lineHeight: 20 },
  note: { color: colors.muted, lineHeight: 20 },
  footer: {
    padding: 16,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  missing: { padding: 24, color: colors.muted },
});

import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCeremony, getIyer, slots } from '../data';
import { bi, formatDate, money, todayIso } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, EmptyState } from '../components';

export default function BookingsScreen({ navigation }) {
  const { t, language, bookings, session, allIyers } = useApp();
  const [tab, setTab] = useState('upcoming');
  const today = todayIso();
  const upcoming = bookings.filter((item) => item.status === 'requested' || (item.status === 'confirmed' && item.date >= today));
  const past = bookings.filter((item) => !(item.status === 'confirmed' && item.date >= today));
  const list = tab === 'upcoming' ? upcoming : past;

  return (
    <View style={styles.screen}>
      <AppHeader title={session?.role === 'user' ? t('requests') : t('bookings')} onBack={session?.role === 'user' ? () => navigation.goBack() : undefined} />
      <View style={styles.tabs}>
        <Tab label={`${t('upcoming')} (${upcoming.length})`} selected={tab === 'upcoming'} onPress={() => setTab('upcoming')} />
        <Tab label={`${t('past')} (${past.length})`} selected={tab === 'past'} onPress={() => setTab('past')} />
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {list.length === 0 ? (
          <EmptyState
            title={t('emptyBookings')}
            action={session?.role === 'user' ? t('findPooja') : undefined}
            onAction={session?.role === 'user' ? () => navigation.navigate('Services') : undefined}
          />
        ) : (
          list.map((booking) => {
            const ceremony = getCeremony(booking.ceremonyId);
            const iyer = getIyer(booking.iyerId, allIyers);
            const slot = slots.find((item) => item.id === booking.slot);
            return (
              <Pressable
                key={booking.id}
                style={styles.card}
                onPress={() => navigation.navigate('BookingDetail', { id: booking.id })}
              >
                <View style={styles.row}>
                  <Text style={styles.name}>{ceremony ? bi(language, ceremony) : booking.ceremonyId}</Text>
                  <Text style={[styles.status, (booking.status === 'cancelled' || booking.status === 'rejected') && styles.cancelled, booking.status === 'requested' && styles.requested]}>
                    {t(booking.status)}
                  </Text>
                </View>
                <Text style={styles.meta}>{iyer ? (language === 'ta' ? iyer.name : iyer.nameEn) : ''}</Text>
                <Text style={styles.meta}>
                  {formatDate(booking.date, language)} · {slot ? bi(language, slot) : ''}
                </Text>
                <Text style={styles.price}>{money(booking.total)}</Text>
              </Pressable>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

function Tab({ label, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.tab, selected && styles.tabOn]}>
      <Text style={[styles.tabText, selected && styles.tabTextOn]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  tabs: { flexDirection: 'row', padding: 16, gap: 8 },
  tab: {
    flex: 1,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
  },
  tabOn: { backgroundColor: colors.maroon, borderColor: colors.maroon },
  tabText: { color: colors.ink, fontWeight: '700' },
  tabTextOn: { color: colors.cream },
  body: { paddingHorizontal: 16, paddingBottom: 24, gap: 10 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  name: { flex: 1, color: colors.ink, fontWeight: '800', fontSize: 16 },
  status: { color: colors.green, fontWeight: '800' },
  cancelled: { color: colors.danger },
  requested: { color: colors.saffron },
  meta: { color: colors.muted, marginTop: 4 },
  price: { color: colors.maroon, fontWeight: '800', marginTop: 8 },
});

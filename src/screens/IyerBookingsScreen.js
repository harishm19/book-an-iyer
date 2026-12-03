import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCeremony, getCity, gothrams, nakshatrams, slots } from '../data';
import { bi, choiceLabel, formatDate, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, EmptyState } from '../components';
import { BookingChat } from './BookingChat';

export default function IyerBookingsScreen({ navigation }) {
  const { t, language, bookings, session, updateBooking, logout } = useApp();
  const [tab, setTab] = useState('open');
  const mine = bookings.filter((item) => item.iyerId === session?.iyerId);
  const open = mine.filter((item) => item.status === 'requested' || item.status === 'confirmed');
  const closed = mine.filter((item) => item.status === 'rejected' || item.status === 'cancelled');
  const list = tab === 'open' ? open : closed;

  return (
    <View style={styles.screen}>
      <AppHeader
        title={t('bookings')}
        subtitle={session?.name}
        right={
          <Pressable onPress={logout} hitSlop={8}>
            <Text style={styles.logout}>{t('logout')}</Text>
          </Pressable>
        }
      />
      <View style={styles.tabs}>
        <Tab label={`${t('upcoming')} (${open.length})`} selected={tab === 'open'} onPress={() => setTab('open')} />
        <Tab label={`${t('past')} (${closed.length})`} selected={tab === 'closed'} onPress={() => setTab('closed')} />
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {list.length === 0 ? <EmptyState title={t('noIyerBookings')} /> : null}
        {list.map((booking) => {
          const ceremony = getCeremony(booking.ceremonyId);
          const slot = slots.find((item) => item.id === booking.slot);
          const city = getCity(booking.cityId);
          const kind = ceremony?.category === 'homam' ? t('homamLabel') : t('poojaLabel');
          return (
            <View key={booking.id} style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.name}>{ceremony ? bi(language, ceremony) : booking.ceremonyId}</Text>
                <Text style={[styles.status, statusStyle(booking.status)]}>{t(booking.status)}</Text>
              </View>
              <Text style={styles.kind}>{kind}</Text>
              <Line label={t('bookingId')} value={booking.id} />
              <Line label={t('when')} value={`${formatDate(booking.date, language)} · ${slot ? bi(language, slot) : ''}`} />
              <Line label={t('name')} value={booking.name} />
              <Line label={t('phone')} value={booking.phone} />
              <Line label={t('city')} value={city ? bi(language, city) : ''} />
              {booking.address ? <Line label={t('place')} value={booking.address} /> : null}
              {booking.gothram ? <Line label={t('gothram')} value={choiceLabel(gothrams, booking.gothram, language)} /> : null}
              {booking.nakshatram ? <Line label={t('nakshatram')} value={choiceLabel(nakshatrams, booking.nakshatram, language)} /> : null}
              {booking.notes ? <Line label={t('notes')} value={booking.notes} /> : null}
              <Line label={t('total')} value={money(booking.total)} />
              {booking.status === 'requested' ? (
                <View style={styles.actions}>
                  <Pressable style={styles.accept} onPress={() => updateBooking(booking.id, { status: 'confirmed' })}>
                    <Text style={styles.acceptText}>{t('accept')}</Text>
                  </Pressable>
                  <Pressable style={styles.reject} onPress={() => updateBooking(booking.id, { status: 'rejected' })}>
                    <Text style={styles.rejectText}>{t('reject')}</Text>
                  </Pressable>
                </View>
              ) : null}
              <Text style={styles.chatLabel}>{t('messageHint')}</Text>
              <BookingChat booking={booking} />
              <Pressable onPress={() => navigation.navigate('BookingDetail', { id: booking.id })}>
                <Text style={styles.link}>{t('bookingId')}</Text>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

function statusStyle(status) {
  if (status === 'rejected' || status === 'cancelled') return styles.bad;
  if (status === 'requested') return styles.wait;
  return styles.good;
}

function Line({ label, value }) {
  return (
    <Text style={styles.meta}>
      <Text style={styles.metaLabel}>{label}: </Text>
      {value}
    </Text>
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
  logout: { color: colors.red, fontWeight: '800' },
  tabs: { flexDirection: 'row', padding: 16, gap: 8 },
  tab: { flex: 1, borderRadius: 999, paddingVertical: 10, alignItems: 'center', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line },
  tabOn: { backgroundColor: colors.maroon, borderColor: colors.maroon },
  tabText: { color: colors.ink, fontWeight: '700' },
  tabTextOn: { color: colors.cream },
  body: { paddingHorizontal: 16, paddingBottom: 28, gap: 12 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line, gap: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  name: { flex: 1, color: colors.ink, fontWeight: '800', fontSize: 16 },
  kind: { color: colors.saffron, fontWeight: '800' },
  status: { fontWeight: '800' },
  good: { color: colors.green },
  wait: { color: colors.saffron },
  bad: { color: colors.danger },
  meta: { color: colors.ink, lineHeight: 20 },
  metaLabel: { color: colors.muted },
  actions: { flexDirection: 'row', gap: 8, marginTop: 8 },
  accept: { backgroundColor: colors.green, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  acceptText: { color: colors.card, fontWeight: '800' },
  reject: { backgroundColor: '#F8E6E8', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  rejectText: { color: colors.danger, fontWeight: '800' },
  chatLabel: { color: colors.ink, fontWeight: '800', marginTop: 8 },
  link: { color: colors.maroon, fontWeight: '700', marginTop: 6 },
});

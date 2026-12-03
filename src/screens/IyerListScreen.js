import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getCeremony, iyersForCeremony } from '../data';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, EmptyState } from '../components';

export default function IyerListScreen({ navigation, route }) {
  const { t, language, cityId, directory } = useApp();
  const ceremony = getCeremony(route.params?.ceremonyId);
  if (!ceremony) {
    return (
      <View style={styles.screen}>
        <AppHeader title={t('iyers')} onBack={() => navigation.goBack()} />
        <Text style={styles.note}>{t('missing')}</Text>
      </View>
    );
  }
  const { local, online } = iyersForCeremony(ceremony, cityId, directory);

  return (
    <View style={styles.screen}>
      <AppHeader title={t('chooseIyer')} subtitle={bi(language, ceremony)} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body}>
        {local.length === 0 && online.length === 0 ? <EmptyState title={t('noIyers')} /> : null}
        {local.length > 0 ? <Text style={styles.heading}>{t('featured')}</Text> : null}
        {local.map((iyer) => (
          <IyerCard
            key={iyer.id}
            iyer={iyer}
            language={language}
            t={t}
            onPress={() => navigation.navigate('Iyer', { id: iyer.id, ceremonyId: ceremony.id })}
          />
        ))}
        {online.length > 0 ? (
          <>
            <Text style={styles.heading}>{t('onlineIyers')}</Text>
            <Text style={styles.note}>{t('onlineNote')}</Text>
            {online.map((iyer) => (
              <IyerCard
                key={iyer.id}
                iyer={iyer}
                language={language}
                t={t}
                onPress={() => navigation.navigate('Iyer', { id: iyer.id, ceremonyId: ceremony.id })}
              />
            ))}
          </>
        ) : null}
        {local.length === 0 && online.length > 0 ? <Text style={styles.note}>{t('noLocal')}</Text> : null}
      </ScrollView>
    </View>
  );
}

function IyerCard({ iyer, language, t, onPress }) {
  const name = language === 'ta' ? iyer.name : iyer.nameEn;
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{iyer.initial}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.meta}>
          {bi(language, iyer.tradition)} · {bi(language, iyer.area)}
        </Text>
        <Text style={styles.meta}>
          {bi(language, iyer.area)} · ★ {Number(iyer.rating).toFixed(1)}
          {iyer.ratingCount ? ` (${iyer.ratingCount})` : ''} · {iyer.years} {t('years')}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 10 },
  heading: { color: colors.ink, fontWeight: '800', fontSize: 16, marginTop: 6 },
  note: { color: colors.muted, lineHeight: 20 },
  card: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.line,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F4E1D2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.maroon, fontWeight: '800', fontSize: 18 },
  name: { color: colors.ink, fontWeight: '800' },
  meta: { color: colors.muted, marginTop: 3, fontSize: 12 },
});

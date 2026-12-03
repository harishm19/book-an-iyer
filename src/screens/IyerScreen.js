import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCeremony, getIyer } from '../data';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, PrimaryButton } from '../components';

export default function IyerScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { t, language, allIyers, directory } = useApp();
  const iyer = getIyer(route.params?.id, allIyers);
  const bookable = directory.some((item) => item.id === iyer?.id);
  const selected = getCeremony(route.params?.ceremonyId);

  if (!iyer) {
    return (
      <View style={styles.screen}>
        <AppHeader title={t('iyers')} onBack={() => navigation.goBack()} />
        <Text style={styles.missing}>{t('missing')}</Text>
      </View>
    );
  }

  const name = language === 'ta' ? iyer.name : iyer.nameEn;

  return (
    <View style={styles.screen}>
      <AppHeader title={name} subtitle={bi(language, iyer.tradition)} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.heroCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{iyer.initial}</Text>
          </View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.meta}>
            {bi(language, iyer.area)} · ★ {Number(iyer.rating).toFixed(1)}
            {iyer.ratingCount ? ` (${iyer.ratingCount})` : ''} · {iyer.years} {t('years')}
          </Text>
          {!bookable ? <Text style={styles.meta}>{t('inactive')}</Text> : null}
          <Text style={styles.about}>{bi(language, iyer.about)}</Text>
        </View>
        <Info label={t('tradition')} value={bi(language, iyer.tradition)} />
        <Info label={t('languages')} value={bi(language, iyer.languages)} />
        <Info label={t('experience')} value={`${iyer.years} ${t('years')}`} />
        <Text style={styles.heading}>{t('otherCeremonies')}</Text>
        {iyer.ceremonies.map((id) => {
          const ceremony = getCeremony(id);
          const active = selected?.id === id;
          return (
            <Pressable
              key={id}
              style={[styles.row, active && styles.rowOn]}
              onPress={() => {
                if (bookable) navigation.navigate('Book', { iyerId: iyer.id, ceremonyId: id });
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{bi(language, ceremony)}</Text>
                <Text style={styles.meta}>{bi(language, ceremony.duration)}</Text>
              </View>
              <Text style={styles.price}>{money(ceremony.dakshina)}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      {selected && bookable ? (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowTitle}>{bi(language, selected)}</Text>
            <Text style={styles.price}>{money(selected.dakshina)}</Text>
          </View>
          <PrimaryButton
            label={t('book')}
            onPress={() => navigation.navigate('Book', { iyerId: iyer.id, ceremonyId: selected.id })}
          />
        </View>
      ) : null}
    </View>
  );
}

function Info({ label, value }) {
  return (
    <View style={styles.info}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, paddingBottom: 24 },
  heroCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'flex-start',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F4E1D2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.maroon, fontWeight: '800', fontSize: 24 },
  name: { color: colors.ink, fontSize: 22, fontWeight: '800', marginTop: 12 },
  meta: { color: colors.muted, marginTop: 4 },
  about: { color: colors.ink, marginTop: 10, lineHeight: 22 },
  info: {
    marginTop: 10,
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.line,
  },
  infoLabel: { color: colors.muted, fontSize: 12 },
  infoValue: { color: colors.ink, fontWeight: '700', marginTop: 3 },
  heading: { color: colors.ink, fontWeight: '800', fontSize: 18, marginTop: 18, marginBottom: 8 },
  row: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.line,
  },
  rowOn: { borderColor: colors.maroon },
  rowTitle: { color: colors.ink, fontWeight: '700' },
  price: { color: colors.maroon, fontWeight: '800' },
  footer: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  missing: { padding: 24, color: colors.muted },
});

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCeremony, iyersForCeremony } from '../data';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, PrimaryButton } from '../components';

const modeKey = { home: 'homeMode', temple: 'templeMode', virtual: 'virtualMode' };

export default function CeremonyScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { t, language, cityId, directory } = useApp();
  const ceremony = getCeremony(route.params?.id);

  if (!ceremony) {
    return (
      <View style={styles.screen}>
        <AppHeader title={t('ceremonies')} onBack={() => navigation.goBack()} />
        <Text style={styles.missing}>{t('missing')}</Text>
      </View>
    );
  }

  const { local, online } = iyersForCeremony(ceremony, cityId, directory);
  const count = local.length + online.length;

  return (
    <View style={styles.screen}>
      <AppHeader title={bi(language, ceremony)} subtitle={bi(language, ceremony.duration)} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.summary}>{bi(language, ceremony.summary)}</Text>
        {ceremony.distant ? <Text style={styles.note}>{t('distantNote')}</Text> : null}
        <View style={styles.card}>
          <Text style={styles.label}>{t('dakshina')}</Text>
          <Text style={styles.price}>
            {t('from')} {money(ceremony.dakshina)}
          </Text>
          <Text style={styles.meta}>
            {t('duration')}: {bi(language, ceremony.duration)}
          </Text>
        </View>
        <Text style={styles.heading}>{t('where')}</Text>
        <View style={styles.modes}>
          {ceremony.modes.map((mode) => (
            <View key={mode} style={styles.mode}>
              <Text style={styles.modeText}>{t(modeKey[mode])}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.heading}>{t('includes')}</Text>
        {ceremony.includes[language].map((item) => (
          <Text key={item} style={styles.bullet}>
            · {item}
          </Text>
        ))}
        <Text style={styles.meta}>
          {count} {t('iyers')}
        </Text>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <PrimaryButton
          label={count ? t('viewIyers') : t('noIyers')}
          disabled={!count}
          onPress={() => navigation.navigate('IyerList', { ceremonyId: ceremony.id })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, paddingBottom: 24 },
  summary: { color: colors.ink, fontSize: 16, lineHeight: 24 },
  note: { color: colors.maroon, marginTop: 10, lineHeight: 20 },
  card: {
    marginTop: 16,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
  },
  label: { color: colors.muted },
  price: { color: colors.maroon, fontSize: 22, fontWeight: '800', marginTop: 4 },
  meta: { color: colors.muted, marginTop: 8 },
  heading: { color: colors.ink, fontWeight: '800', fontSize: 16, marginTop: 18, marginBottom: 8 },
  modes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  mode: { backgroundColor: '#F4E1D2', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  modeText: { color: colors.maroonDeep, fontWeight: '700' },
  bullet: { color: colors.ink, lineHeight: 24 },
  footer: {
    padding: 16,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  missing: { color: colors.muted, padding: 24 },
});

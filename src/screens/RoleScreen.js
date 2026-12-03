import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { LanguageToggle } from '../components';
import { MotifStrip } from '../motifs';
import { useApp } from '../store';

export default function RoleScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t, language } = useApp();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 20 }]}>
      <View style={styles.top}>
        <LanguageToggle tone="light" />
      </View>
      <Text style={styles.om}>ஓம்</Text>
      <Text style={styles.title}>{t('appName')}</Text>
      <Text style={styles.subtitle}>{t('englishName')}</Text>
      <MotifStrip />
      <ScrollView style={styles.fill} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>{t('loginTitle')}</Text>
      <Pressable style={styles.card} onPress={() => navigation.navigate('UserLogin')}>
        <Text style={styles.mark}>🪔</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{t('iAmUser')}</Text>
          <Text style={styles.cardBody}>{t('userLoginHint')}</Text>
        </View>
      </Pressable>
      <Text style={styles.or}>{language === 'ta' ? 'அல்லது' : 'or'}</Text>
      <Pressable style={[styles.card, styles.iyerCard]} onPress={() => navigation.navigate('IyerLogin')}>
        <Text style={styles.mark}>ॐ</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{t('iAmIyer')}</Text>
          <Text style={styles.cardBody}>{t('iyerLoginHint')}</Text>
        </View>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('IyerLogin', { register: true })}>
        <Text style={styles.register}>{t('registerIyer')}</Text>
      </Pressable>
      <Text style={styles.or}>{language === 'ta' ? 'அல்லது' : 'or'}</Text>
      <Pressable style={[styles.card, styles.adminCard]} onPress={() => navigation.navigate('AdminLogin')}>
        <Text style={styles.mark}>📋</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{t('iAmAdmin')}</Text>
          <Text style={styles.cardBody}>{t('adminLoginHint')}</Text>
        </View>
      </Pressable>
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.maroonDeep, paddingHorizontal: 22 },
  top: { alignItems: 'flex-end' },
  om: { color: colors.gold, marginTop: 12, fontWeight: '700', textAlign: 'center' },
  title: { color: colors.cream, fontSize: 32, fontWeight: '800', marginTop: 4, textAlign: 'center' },
  subtitle: { color: '#F0D7C4', marginTop: 4, marginBottom: 8, textAlign: 'center' },
  heading: { color: colors.cream, fontSize: 18, fontWeight: '700', marginBottom: 14, marginTop: 8, textAlign: 'center' },
  card: { backgroundColor: colors.cream, borderRadius: 18, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'center', borderWidth: 1, borderColor: colors.gold },
  iyerCard: { backgroundColor: '#F4E1D2' },
  adminCard: { backgroundColor: '#F7F1DE' },
  fill: { flex: 1 },
  scroll: { paddingBottom: 12 },
  mark: { fontSize: 28 },
  cardTitle: { color: colors.maroonDeep, fontSize: 20, fontWeight: '800' },
  cardBody: { color: colors.ink, marginTop: 4, lineHeight: 20 },
  or: { color: colors.gold, textAlign: 'center', marginVertical: 12, fontWeight: '700' },
  register: { color: colors.gold, textAlign: 'center', marginTop: 10, fontWeight: '800' },
});

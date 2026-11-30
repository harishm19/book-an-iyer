import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { categories, getCeremony, getCity, iyersForCity, popularIds } from '../data';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { LightHeader } from '../components';

const AVATAR = ['#FFE0B2', '#C8E6C9', '#FFF3B0', '#FFCDD2'];

export default function HomeScreen({ navigation }) {
  const { t, language, cityId, setMenuOpen } = useApp();
  const city = getCity(cityId);
  const { local, online } = iyersForCity(cityId);
  const featured = (local.length ? local : online).slice(0, 3);

  return (
    <View style={styles.screen}>
      <LightHeader onMenu={() => setMenuOpen(true)} onBell={() => navigation.navigate('Bookings')} />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Pressable style={styles.banner} onPress={() => navigation.navigate('Services')}>
          <View style={styles.bannerGlow} />
          <View style={styles.bannerCopy}>
            <Text style={styles.bannerTitle}>{t('bannerTitle')}</Text>
            <Text style={styles.bannerBody}>{t('bannerBody')}</Text>
            <View style={styles.bookNow}>
              <Text style={styles.bookNowText}>{t('bookNow')}</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.card} />
            </View>
          </View>
          <View style={styles.bannerArt}>
            <MaterialCommunityIcons name="fire" size={42} color="#FFF3E0" />
            <MaterialCommunityIcons name="flower-tulip" size={22} color="#FFE082" style={styles.artFlower} />
          </View>
        </Pressable>

        <Section title={t('typesTitle')} action={t('viewAll')} onAction={() => navigation.navigate('Services')}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
            {categories.map((category) => (
              <Pressable
                key={category.id}
                style={styles.typeCard}
                onPress={() => navigation.navigate('CeremonyList', { categoryId: category.id })}
              >
                <View style={[styles.typeArt, { backgroundColor: category.tint }]}>
                  <MaterialCommunityIcons name={category.icon} size={34} color={colors.red} />
                </View>
                <Text style={styles.typeLabel} numberOfLines={2}>{bi(language, category)}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </Section>

        <Section title={t('regularTitle')} action={t('viewAll')} onAction={() => navigation.navigate('Services')}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
            {popularIds.map((id) => {
              const ceremony = getCeremony(id);
              const category = categories.find((item) => item.id === ceremony.category);
              return (
                <Pressable key={id} style={styles.circleWrap} onPress={() => navigation.navigate('Ceremony', { id })}>
                  <View style={[styles.circle, { backgroundColor: category?.tint || '#FFF3E0' }]}>
                    <MaterialCommunityIcons name={category?.icon || 'om'} size={28} color={colors.red} />
                  </View>
                  <Text style={styles.circleLabel} numberOfLines={2}>{bi(language, ceremony)}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </Section>

        <Section
          title={t('featuredTitle')}
          action={t('viewAll')}
          onAction={() => navigation.navigate('IyerList', { ceremonyId: 'ganapathi-homam' })}
        >
          <View style={styles.list}>
            {featured.map((iyer, index) => {
              const name = language === 'ta' ? iyer.name : iyer.nameEn;
              return (
                <Pressable key={iyer.id} style={styles.iyer} onPress={() => navigation.navigate('Iyer', { id: iyer.id })}>
                  <View style={[styles.avatar, { backgroundColor: AVATAR[index % AVATAR.length] }]}>
                    <Text style={styles.avatarText}>{iyer.initial}</Text>
                  </View>
                  <View style={styles.iyerCopy}>
                    <Text style={styles.iyerName}>{name}</Text>
                    <View style={styles.metaRow}>
                      <Ionicons name="location-sharp" size={13} color={colors.red} />
                      <Text style={styles.meta}>{bi(language, iyer.area)}, {bi(language, city)}</Text>
                    </View>
                    <View style={styles.metaRow}>
                      <Ionicons name="star" size={13} color="#F5B400" />
                      <Text style={styles.meta}>{iyer.rating.toFixed(1)}</Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </Section>
      </ScrollView>

    </View>
  );
}

function Section({ title, action, onAction, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Pressable onPress={onAction} hitSlop={8} style={styles.viewAll}>
          <Text style={styles.viewAllText}>{action}</Text>
          <Ionicons name="chevron-forward" size={14} color={colors.muted} />
        </Pressable>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream, overflow: 'hidden' },
  body: { paddingBottom: 24 },
  banner: {
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 18,
    backgroundColor: colors.orange,
    minHeight: 148,
    padding: 18,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  bannerGlow: {
    position: 'absolute',
    right: -20,
    top: -30,
    width: 160,
    height: 200,
    borderRadius: 80,
    backgroundColor: colors.orangeSoft,
  },
  bannerCopy: { flex: 1, minWidth: 0, zIndex: 1 },
  bannerTitle: { color: colors.card, fontSize: 22, fontWeight: '800', lineHeight: 28 },
  bannerBody: { color: '#FFF6EA', marginTop: 6, lineHeight: 20, fontSize: 14 },
  bookNow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 16 },
  bookNowText: { color: colors.card, fontWeight: '800', fontSize: 16 },
  bannerArt: { width: 92, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  artFlower: { position: 'absolute', right: 8, bottom: 18 },
  section: { marginTop: 22 },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: { color: colors.ink, fontSize: 18, fontWeight: '800' },
  viewAll: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  viewAllText: { color: colors.muted, fontWeight: '600' },
  row: { paddingHorizontal: 16, gap: 12 },
  typeCard: {
    width: 108,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.red,
    overflow: 'hidden',
  },
  typeArt: { height: 78, alignItems: 'center', justifyContent: 'center' },
  typeLabel: { color: colors.ink, fontWeight: '700', textAlign: 'center', paddingHorizontal: 6, paddingVertical: 8, fontSize: 13 },
  circleWrap: { width: 84, alignItems: 'center' },
  circle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    borderColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleLabel: { color: colors.ink, fontWeight: '700', textAlign: 'center', marginTop: 8, fontSize: 12, lineHeight: 16 },
  list: { paddingHorizontal: 16, gap: 10 },
  iyer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.red,
    padding: 12,
  },
  avatar: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.ink, fontWeight: '800', fontSize: 18 },
  iyerCopy: { flex: 1, minWidth: 0 },
  iyerName: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  meta: { color: colors.muted, fontSize: 13 },
});

import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { categories, getCeremony, getCity, iyersForCity, popularIds } from '../data';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { LightHeader } from '../components';

const CATEGORY_IMAGES = {
  home: require('../../assets/poojas/pooja-home.jpg'),
  homam: require('../../assets/poojas/pooja-homam.jpg'),
  samskara: require('../../assets/poojas/pooja-samskara.jpg'),
  shraddha: require('../../assets/poojas/pooja-shraddha.jpg'),
  virtual: require('../../assets/poojas/pooja-online.jpg'),
  temple: require('../../assets/poojas/pooja-temple.jpg'),
  festival: require('../../assets/poojas/pooja-festival.jpg'),
  antyesti: require('../../assets/poojas/pooja-last-rites.jpg'),
};

const CEREMONY_IMAGES = {
  'ganapathi-homam': require('../../assets/poojas/pooja-ganapathi.jpg'),
  gruhapravesam: require('../../assets/poojas/pooja-gruhapravesam.jpg'),
  upanayanam: require('../../assets/poojas/pooja-samskara.jpg'),
  'amavasya-tarpanam': require('../../assets/poojas/pooja-shraddha.jpg'),
  seemantham: require('../../assets/poojas/pooja-lakshmi.jpg'),
  'virtual-ganapathi': require('../../assets/poojas/pooja-online.jpg'),
};

const AVATAR = ['#FFE0B2', '#C8E6C9', '#FFF3B0', '#FFCDD2'];

export default function HomeScreen({ navigation }) {
  const { t, language, cityId, directory, setMenuOpen } = useApp();
  const city = getCity(cityId);
  const { local, online } = iyersForCity(cityId, directory);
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
          <Image source={CATEGORY_IMAGES.homam} style={styles.bannerPhoto} />
        </Pressable>

        <Section title={t('typesTitle')} action={t('viewAll')} onAction={() => navigation.navigate('Services')}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
            {categories.map((category) => (
              <Pressable
                key={category.id}
                style={styles.typeWrap}
                onPress={() => navigation.navigate('CeremonyList', { categoryId: category.id })}
              >
                <Image source={CATEGORY_IMAGES[category.id]} style={styles.typeArt} />
                <Text style={styles.typeLabel} numberOfLines={2}>{bi(language, category)}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </Section>

        <Section title={t('regularTitle')} action={t('viewAll')} onAction={() => navigation.navigate('Services')}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
            {popularIds.map((id) => {
              const ceremony = getCeremony(id);
              return (
                <Pressable key={id} style={styles.circleWrap} onPress={() => navigation.navigate('Ceremony', { id })}>
                  <Image source={CEREMONY_IMAGES[id]} style={styles.circle} />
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
                      <Text style={styles.meta}>
                        {Number(iyer.rating).toFixed(1)}
                        {iyer.ratingCount ? ` · ${iyer.ratingCount}` : ''}
                      </Text>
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
  bannerPhoto: { width: 108, height: 108, borderRadius: 16, zIndex: 1 },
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
  typeWrap: { width: 84, alignItems: 'center' },
  typeArt: { width: 72, height: 72, borderRadius: 18, backgroundColor: '#F8E7DC' },
  typeLabel: { color: colors.ink, fontWeight: '700', textAlign: 'center', marginTop: 8, fontSize: 12, lineHeight: 16 },
  circleWrap: { width: 104, alignItems: 'center' },
  circle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: colors.red,
  },
  circleLabel: { color: colors.ink, fontWeight: '700', textAlign: 'center', marginTop: 8, fontSize: 12, lineHeight: 16 },
  list: { paddingHorizontal: 16, gap: 10 },
  iyer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0B4B0',
    padding: 12,
  },
  avatar: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.ink, fontWeight: '800', fontSize: 18 },
  iyerCopy: { flex: 1, minWidth: 0 },
  iyerName: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  meta: { color: colors.muted, fontSize: 13 },
});

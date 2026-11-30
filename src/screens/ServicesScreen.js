import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { categories, ceremonies } from '../data';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { LightHeader } from '../components';

const GRID_BG = require('../../assets/poojas/om-background.png');

if (Platform.OS === 'web' && typeof document !== 'undefined' && !document.getElementById('bai-glass')) {
  const style = document.createElement('style');
  style.id = 'bai-glass';
  style.textContent = `
    [data-bai-glass="card"] {
      background-color: rgba(255, 255, 255, 0.22) !important;
      border-color: rgba(255, 255, 255, 0.62) !important;
      box-shadow: 0 10px 28px rgba(42, 16, 6, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(18px) saturate(1.35);
      -webkit-backdrop-filter: blur(18px) saturate(1.35);
    }
  `;
  document.head.appendChild(style);
}

const IMAGES = {
  home: require('../../assets/poojas/pooja-home.jpg'),
  homam: require('../../assets/poojas/pooja-homam.jpg'),
  samskara: require('../../assets/poojas/pooja-samskara.jpg'),
  shraddha: require('../../assets/poojas/pooja-shraddha.jpg'),
  virtual: require('../../assets/poojas/pooja-online.jpg'),
  temple: require('../../assets/poojas/pooja-temple.jpg'),
  festival: require('../../assets/poojas/pooja-festival.jpg'),
  antyesti: require('../../assets/poojas/pooja-last-rites.jpg'),
  'ganapathi-homam': require('../../assets/poojas/pooja-ganapathi.jpg'),
  'navagraha-shanti': require('../../assets/poojas/pooja-navagraha.jpg'),
  'sudarshana-homam': require('../../assets/poojas/pooja-sudarshana.jpg'),
  'mrityunjaya-homam': require('../../assets/poojas/pooja-mrityunjaya.jpg'),
  punyahavachanam: require('../../assets/poojas/pooja-punya.jpg'),
  gruhapravesam: require('../../assets/poojas/pooja-gruhapravesam.jpg'),
  'vastu-shanti': require('../../assets/poojas/pooja-vastu.jpg'),
  'lakshmi-narayana': require('../../assets/poojas/pooja-lakshmi.jpg'),
};

export default function ServicesScreen({ navigation }) {
  const { t, language } = useApp();
  const tiles = [
    ...categories.map((category) => ({
      key: `c-${category.id}`,
      label: bi(language, category),
      image: IMAGES[category.id],
      onPress: () => navigation.navigate('CeremonyList', { categoryId: category.id }),
    })),
    ...ceremonies.slice(0, 8).map((ceremony) => ({
      key: `p-${ceremony.id}`,
      label: bi(language, ceremony),
      image: IMAGES[ceremony.id],
      onPress: () => navigation.navigate('Ceremony', { id: ceremony.id }),
    })),
  ];

  return (
    <View style={styles.screen}>
      <Image pointerEvents="none" source={GRID_BG} style={styles.stickyBg} resizeMode="cover" />
      <View style={styles.front}>
        <LightHeader title={t('allPoojas')} onBack={() => navigation.goBack()} onBell={() => navigation.navigate('Bookings')} />
        <ScrollView style={styles.scroll} contentContainerStyle={styles.grid}>
          {tiles.map((tile) => (
            <Pressable key={tile.key} dataSet={{ baiGlass: 'card' }} style={styles.tile} onPress={tile.onPress}>
              <View style={styles.artWrap}>
                <Image source={tile.image} style={styles.art} resizeMode="cover" />
                <View style={styles.washTop} pointerEvents="none" />
                <View style={styles.wash} pointerEvents="none" />
                <Text style={styles.om} pointerEvents="none">ஓம்</Text>
              </View>
              <Text style={styles.label} numberOfLines={2}>{tile.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#2A1408' },
  stickyBg: { ...StyleSheet.absoluteFillObject },
  front: { flex: 1 },
  scroll: { flex: 1, backgroundColor: 'transparent' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 28,
  },
  tile: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.62)',
    marginBottom: 14,
    overflow: 'hidden',
  },
  artWrap: { height: 112, backgroundColor: '#F8E7DC', overflow: 'hidden' },
  art: { width: '100%', height: 112 },
  washTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 36,
    backgroundColor: 'rgba(255,248,244,0.16)',
  },
  wash: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 42,
    backgroundColor: 'rgba(90,28,24,0.16)',
  },
  om: {
    position: 'absolute',
    alignSelf: 'center',
    top: 18,
    color: 'rgba(255,255,255,0.22)',
    fontSize: 52,
    fontWeight: '700',
    lineHeight: 62,
  },
  label: { color: colors.ink, fontWeight: '700', textAlign: 'center', paddingHorizontal: 8, paddingVertical: 12, fontSize: 15 },
});

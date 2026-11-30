import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { categories } from '../data';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader } from '../components';

export default function ServicesScreen({ navigation }) {
  const { t, language } = useApp();
  return (
    <View style={styles.screen}>
      <AppHeader title={t('services')} subtitle={t('allServices')} />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.grid}>
          {categories.map((category) => (
            <Pressable
              key={category.id}
              style={styles.tile}
              onPress={() => navigation.navigate('CeremonyList', { categoryId: category.id })}
            >
              <View style={[styles.icon, { backgroundColor: category.tint }]}>
                <MaterialCommunityIcons name={category.icon} size={26} color={colors.maroon} />
              </View>
              <Text style={styles.name}>{bi(language, category)}</Text>
              <Text style={styles.blurb}>{bi(language, category.blurb)}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  tile: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.line,
    minHeight: 168,
  },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  name: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  blurb: { color: colors.muted, marginTop: 6, lineHeight: 18, fontSize: 13 },
});

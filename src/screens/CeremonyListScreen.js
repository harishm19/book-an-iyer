import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ceremonies, getCategory } from '../data';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader } from '../components';

export default function CeremonyListScreen({ navigation, route }) {
  const { t, language } = useApp();
  const category = getCategory(route.params?.categoryId);
  const list = category ? ceremonies.filter((item) => item.category === category.id) : ceremonies;

  return (
    <View style={styles.screen}>
      <AppHeader
        title={category ? bi(language, category) : t('ceremonies')}
        subtitle={category ? bi(language, category.blurb) : t('allServices')}
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.body}>
        {list.map((ceremony) => (
          <Pressable key={ceremony.id} style={styles.card} onPress={() => navigation.navigate('Ceremony', { id: ceremony.id })}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{bi(language, ceremony)}</Text>
              <Text style={styles.meta}>{bi(language, ceremony.duration)}</Text>
              <Text style={styles.summary} numberOfLines={2}>
                {bi(language, ceremony.summary)}
              </Text>
            </View>
            <Text style={styles.price}>{money(ceremony.dakshina)}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 10 },
  card: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
  },
  name: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  meta: { color: colors.muted, marginTop: 4 },
  summary: { color: colors.ink, marginTop: 6, lineHeight: 20 },
  price: { color: colors.maroon, fontWeight: '800' },
});

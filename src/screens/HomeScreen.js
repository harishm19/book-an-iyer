import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { categories, getCategory, getCeremony, getCity, iyersForCity, popularIds, searchAll } from '../data';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { DemoNote, LanguageToggle, Section } from '../components';

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { t, language, cityId } = useApp();
  const [query, setQuery] = useState('');
  const city = getCity(cityId);
  const title = language === 'ta' ? t('appName') : t('englishName');
  const subtitle = language === 'ta' ? t('englishName') : t('appName');
  const { local, online } = iyersForCity(cityId);
  const results = searchAll(query);
  const searching = query.trim().length > 0;

  return (
    <View style={styles.screen}>
      <View style={[styles.hero, { paddingTop: insets.top + 12 }]}>
        <View style={styles.heroTop}>
          <View style={{ flex: 1 }}>
            <Text style={styles.om}>ஓம்</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
          <LanguageToggle tone="light" />
        </View>
        <Pressable style={styles.cityPill} onPress={() => navigation.navigate('City')}>
          <Ionicons name="location" size={16} color={colors.maroonDeep} />
          <Text style={styles.cityText}>{bi(language, city)}</Text>
          <Ionicons name="chevron-down" size={16} color={colors.maroonDeep} />
        </Pressable>
        <View style={styles.search}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t('searchPlaceholder')}
            placeholderTextColor={colors.muted}
            style={styles.searchInput}
          />
          {query ? (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <View style={styles.demoWrap}>
          <DemoNote />
        </View>
        {searching ? (
          <SearchResults results={results} language={language} t={t} navigation={navigation} />
        ) : (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
              {categories.map((category) => (
                <Pressable
                  key={category.id}
                  style={[styles.pill, { backgroundColor: category.tint }]}
                  onPress={() => navigation.navigate('CeremonyList', { categoryId: category.id })}
                >
                  <MaterialCommunityIcons name={category.icon} size={18} color={colors.maroon} />
                  <Text style={styles.pillText}>{bi(language, category)}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <Section title={t('popular')} action={t('seeAll')} onAction={() => navigation.navigate('Services')}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontal}>
                {popularIds.map((id) => {
                  const ceremony = getCeremony(id);
                  const category = getCategory(ceremony.category);
                  return (
                    <Pressable key={id} style={styles.ceremonyCard} onPress={() => navigation.navigate('Ceremony', { id })}>
                      <View style={[styles.iconBubble, { backgroundColor: category.tint }]}>
                        <MaterialCommunityIcons name={category.icon} size={22} color={colors.maroon} />
                      </View>
                      <Text style={styles.cardTitle}>{bi(language, ceremony)}</Text>
                      <Text style={styles.cardMeta}>{bi(language, ceremony.duration)}</Text>
                      <Text style={styles.price}>
                        {t('from')} {money(ceremony.dakshina)}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </Section>

            <Section title={t('featured')}>
              {local.length === 0 ? <Text style={styles.note}>{t('noLocal')}</Text> : null}
              <View style={styles.list}>
                {local.map((iyer) => (
                  <IyerRow key={iyer.id} iyer={iyer} language={language} t={t} onPress={() => navigation.navigate('Iyer', { id: iyer.id })} />
                ))}
              </View>
            </Section>

            <Section title={t('onlineIyers')}>
              <Text style={styles.note}>{t('onlineNote')}</Text>
              <View style={styles.list}>
                {online.slice(0, 3).map((iyer) => (
                  <IyerRow key={iyer.id} iyer={iyer} language={language} t={t} onPress={() => navigation.navigate('Iyer', { id: iyer.id })} />
                ))}
              </View>
            </Section>

            <Section title={t('how')}>
              <View style={styles.list}>
                {[t('step1'), t('step2'), t('step3')].map((step, index) => (
                  <View key={step} style={styles.step}>
                    <View style={styles.stepNo}>
                      <Text style={styles.stepNoText}>{index + 1}</Text>
                    </View>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>
            </Section>
          </>
        )}
      </ScrollView>
    </View>
  );
}

function SearchResults({ results, language, t, navigation }) {
  const empty = results.ceremonies.length === 0 && results.iyers.length === 0;
  if (empty) return <Text style={styles.note}>{t('noResults')}</Text>;
  return (
    <View>
      {results.ceremonies.length > 0 ? <Text style={styles.resultLabel}>{t('ceremonies')}</Text> : null}
      {results.ceremonies.map((ceremony) => (
        <Pressable key={ceremony.id} style={styles.result} onPress={() => navigation.navigate('Ceremony', { id: ceremony.id })}>
          <Text style={styles.cardTitle}>{bi(language, ceremony)}</Text>
          <Text style={styles.price}>{money(ceremony.dakshina)}</Text>
        </Pressable>
      ))}
      {results.iyers.length > 0 ? <Text style={styles.resultLabel}>{t('iyers')}</Text> : null}
      {results.iyers.map((iyer) => (
        <IyerRow key={iyer.id} iyer={iyer} language={language} t={t} onPress={() => navigation.navigate('Iyer', { id: iyer.id })} />
      ))}
    </View>
  );
}

function IyerRow({ iyer, language, t, onPress }) {
  const name = language === 'ta' ? iyer.name : iyer.nameEn;
  return (
    <Pressable style={styles.iyer} onPress={onPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{iyer.initial}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{name}</Text>
        <Text style={styles.cardMeta}>
          {bi(language, iyer.tradition)} · {bi(language, iyer.area)}
        </Text>
        <Text style={styles.cardMeta}>
          {iyer.years} {t('years')} · {iyer.rating.toFixed(1)}
        </Text>
      </View>
      <View style={styles.badge}>
        <Ionicons name="checkmark-circle" size={14} color={colors.green} />
        <Text style={styles.badgeText}>{t('sample')}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  hero: { backgroundColor: colors.maroonDeep, paddingHorizontal: 16, paddingBottom: 18 },
  heroTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  om: { color: colors.gold, fontSize: 13, fontWeight: '700', letterSpacing: 1 },
  title: { color: colors.cream, fontSize: 28, fontWeight: '800', marginTop: 2 },
  subtitle: { color: '#F0D7C4', marginTop: 2, fontSize: 14 },
  cityPill: {
    marginTop: 14,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.cream,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  cityText: { color: colors.maroonDeep, fontWeight: '700' },
  search: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  searchInput: { flex: 1, color: colors.ink, fontSize: 16, paddingVertical: 12 },
  body: { paddingTop: 16, paddingBottom: 32 },
  demoWrap: { paddingHorizontal: 16 },
  pills: { paddingHorizontal: 16, gap: 8 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pillText: { color: colors.ink, fontWeight: '700' },
  horizontal: { paddingHorizontal: 16, gap: 12 },
  ceremonyCard: {
    width: 176,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
  },
  iconBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  cardTitle: { color: colors.ink, fontWeight: '700', fontSize: 15 },
  cardMeta: { color: colors.muted, marginTop: 4, fontSize: 12, lineHeight: 17 },
  price: { color: colors.maroon, fontWeight: '700', marginTop: 8 },
  list: { paddingHorizontal: 16, gap: 10 },
  note: { color: colors.muted, paddingHorizontal: 16, marginBottom: 10, lineHeight: 20 },
  iyer: {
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
  badge: { alignItems: 'center', gap: 2 },
  badgeText: { color: colors.green, fontSize: 11, fontWeight: '700' },
  step: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
  },
  stepNo: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.maroon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNoText: { color: colors.cream, fontWeight: '800' },
  stepText: { flex: 1, color: colors.ink, lineHeight: 20 },
  resultLabel: {
    color: colors.ink,
    fontWeight: '800',
    fontSize: 16,
    marginTop: 8,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  result: {
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
});

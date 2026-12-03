import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cities } from '../data';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader } from '../components';

export default function CityScreen({ navigation }) {
  const { t, language, cityId, setCityId, refreshLocation } = useApp();
  const [query, setQuery] = useState('');
  const [locError, setLocError] = useState('');

  async function useHere() {
    setLocError('');
    const id = await refreshLocation();
    if (!id) {
      setLocError(t('locationDenied'));
      return;
    }
    navigation.goBack();
  }
  const text = query.trim();
  const lower = text.toLowerCase();
  const list = cities.filter((city) => !text || city.ta.includes(text) || city.en.toLowerCase().includes(lower));

  return (
    <View style={styles.screen}>
      <AppHeader title={t('yourCity')} onBack={() => navigation.goBack()} />
      <View style={styles.searchWrap}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('searchPlaceholder')}
          placeholderTextColor={colors.muted}
          style={styles.search}
        />
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Pressable style={styles.here} onPress={useHere}>
          <Ionicons name="locate" size={20} color={colors.red} />
          <Text style={styles.hereText}>{t('useLocation')}</Text>
        </Pressable>
        {locError ? <Text style={styles.error}>{locError}</Text> : null}
        {list.map((city) => {
          const selected = city.id === cityId;
          return (
            <Pressable
              key={city.id}
              style={[styles.row, selected && styles.rowOn]}
              onPress={() => {
                setCityId(city.id);
                navigation.goBack();
              }}
            >
              <Text style={styles.name}>{bi(language, city)}</Text>
              {selected ? <Ionicons name="checkmark-circle" size={20} color={colors.maroon} /> : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  searchWrap: { padding: 16, paddingBottom: 0 },
  search: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: colors.ink,
    fontSize: 16,
  },
  body: { padding: 16, gap: 8 },
  here: {
    backgroundColor: '#FFF1F1',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.red,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hereText: { color: colors.red, fontWeight: '800', fontSize: 16 },
  error: { color: colors.danger, lineHeight: 20 },
  row: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowOn: { borderColor: colors.maroon },
  name: { color: colors.ink, fontWeight: '700', fontSize: 16 },
});

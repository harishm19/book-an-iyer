import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { shopCategories } from '../products';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader } from '../components';

export default function ShopScreen({ navigation }) {
  const { t, language, addToCart, cartCount, catalog } = useApp();
  const [category, setCategory] = useState('all');
  const visible = catalog.filter((item) => !item.hidden && (category === 'all' || item.category === category));

  return (
    <View style={styles.screen}>
      <AppHeader
        title={t('shop')}
        subtitle={t('englishName')}
        right={
          <Pressable onPress={() => navigation.navigate('Cart')} style={styles.cartBtn}>
            <Text style={styles.cartText}>{t('cart')} {cartCount}</Text>
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={styles.body}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {shopCategories.map((item) => (
            <Pressable key={item.id} style={[styles.chip, category === item.id && styles.chipOn]} onPress={() => setCategory(item.id)}>
              <Text style={[styles.chipText, category === item.id && styles.chipTextOn]}>{bi(language, item)}</Text>
            </Pressable>
          ))}
        </ScrollView>
        {visible.map((item) => (
          <Pressable key={item.id} style={styles.card} onPress={() => navigation.navigate('Product', { id: item.id })}>
            {item.image ? <Image source={{ uri: item.image }} style={styles.thumb} /> : null}
            <View style={styles.copy}>
              <Text style={styles.name}>{bi(language, item)}</Text>
              <Text style={styles.blurb}>{bi(language, item.blurb)}</Text>
              <Text style={styles.price}>
                {money(item.price)} <Text style={styles.mrp}>{money(item.mrp)}</Text>
              </Text>
            </View>
            <Pressable
              style={styles.add}
              onPress={() => addToCart(item.id)}
            >
              <Text style={styles.addText}>{t('add')}</Text>
            </Pressable>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 10 },
  chips: { gap: 8, paddingBottom: 8 },
  chip: { borderRadius: 999, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.card, paddingHorizontal: 12, paddingVertical: 8 },
  chipOn: { backgroundColor: colors.maroon, borderColor: colors.maroon },
  chipText: { color: colors.ink, fontWeight: '700' },
  chipTextOn: { color: colors.cream },
  card: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line },
  thumb: { width: 56, height: 56, borderRadius: 12 },
  copy: { flex: 1, minWidth: 0 },
  name: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  blurb: { color: colors.muted, marginTop: 4, lineHeight: 18 },
  price: { color: colors.maroon, fontWeight: '800', marginTop: 8 },
  mrp: { color: colors.muted, textDecorationLine: 'line-through', fontWeight: '500' },
  add: { backgroundColor: colors.maroon, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10 },
  addText: { color: colors.cream, fontWeight: '800' },
  cartBtn: { backgroundColor: '#FFF1F1', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 },
  cartText: { color: colors.red, fontWeight: '700' },
});

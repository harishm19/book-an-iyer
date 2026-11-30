import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { products } from '../products';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader } from '../components';

export default function AdminProductsScreen() {
  const { t, language, hiddenProducts, toggleProduct } = useApp();
  return (
    <View style={styles.screen}>
      <AppHeader title={t('productsAdmin')} subtitle={t('shop')} />
      <ScrollView contentContainerStyle={styles.body}>
        {products.map((item) => {
          const hidden = hiddenProducts.includes(item.id);
          return (
            <View key={item.id} style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{bi(language, item)}</Text>
                <Text style={styles.meta}>{money(item.price)} {hidden ? `· ${t('cancelled')}` : ''}</Text>
              </View>
              <Pressable onPress={() => toggleProduct(item.id)} style={styles.button}>
                <Text style={styles.buttonText}>{hidden ? t('showProduct') : t('hideProduct')}</Text>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 10 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line },
  name: { color: colors.ink, fontWeight: '800' },
  meta: { color: colors.muted, marginTop: 4 },
  button: { backgroundColor: '#F4E1D2', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  buttonText: { color: colors.maroon, fontWeight: '800' },
});

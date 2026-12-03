import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, PrimaryButton } from '../components';

export default function ProductScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { t, language, addToCart, catalog } = useApp();
  const product = catalog.find((item) => item.id === route.params?.id);
  if (!product) {
    return (
      <View style={styles.screen}>
        <AppHeader title={t('shop')} onBack={() => navigation.goBack()} />
        <Text style={styles.missing}>{t('missing')}</Text>
      </View>
    );
  }
  return (
    <View style={styles.screen}>
      <AppHeader title={bi(language, product)} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body}>
        {product.image ? <Image source={{ uri: product.image }} style={styles.photo} /> : null}
        <Text style={styles.price}>{money(product.price)}</Text>
        <Text style={styles.mrp}>{t('stock')}: {product.stock ?? 0}</Text>
        <Text style={styles.mrp}>{t('mrp')} {money(product.mrp)} · {bi(language, product.unit)}</Text>
        <Text style={styles.detail}>{bi(language, product.detail)}</Text>
        <Text style={styles.note}>{t('orderNote')}</Text>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <PrimaryButton
          label={(product.stock ?? 0) > 0 ? t('add') : t('outOfStock')}
          disabled={(product.stock ?? 0) <= 0}
          onPress={() => {
            addToCart(product.id);
            navigation.navigate('Cart');
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16 },
  photo: { width: '100%', height: 180, borderRadius: 16, marginBottom: 12 },
  price: { color: colors.maroon, fontSize: 28, fontWeight: '800' },
  mrp: { color: colors.muted, marginTop: 4 },
  detail: { color: colors.ink, marginTop: 16, lineHeight: 24, fontSize: 16 },
  note: { color: colors.muted, marginTop: 16, lineHeight: 20 },
  footer: { padding: 16, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.line },
  missing: { padding: 24, color: colors.muted },
});

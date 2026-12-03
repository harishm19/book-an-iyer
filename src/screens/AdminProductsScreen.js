import { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { shopCategories } from '../products';
import { bi, money } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, Field, PrimaryButton } from '../components';

const emptyDraft = {
  id: '',
  ta: '',
  en: '',
  detailTa: '',
  detailEn: '',
  price: '',
  stock: '10',
  image: null,
  category: 'pooja',
};

export default function AdminProductsScreen() {
  const { t, language, catalog, saveProduct, toggleProduct } = useApp();
  const [draft, setDraft] = useState(emptyDraft);
  const [error, setError] = useState('');

  function edit(item) {
    setDraft({
      id: item.id,
      ta: item.ta,
      en: item.en,
      detailTa: item.detail?.ta || '',
      detailEn: item.detail?.en || '',
      price: String(item.price),
      stock: String(item.stock ?? 0),
      image: item.image || null,
      category: item.category || 'pooja',
    });
    setError('');
  }

  function pickImage() {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = () => {
      const file = input.files && input.files[0];
      if (!file) return;
      if (file.size > 450000) {
        setError(t('imageTooBig'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => setDraft((current) => ({ ...current, image: String(reader.result) }));
      reader.readAsDataURL(file);
    };
    input.click();
  }

  function save() {
    const price = Number(draft.price);
    const stock = Number(draft.stock);
    if (!draft.ta.trim() || !draft.en.trim() || !Number.isFinite(price) || price <= 0) {
      setError(t('required'));
      return;
    }
    saveProduct({
      id: draft.id || `PRD${Date.now().toString().slice(-6)}`,
      category: draft.category,
      ta: draft.ta.trim(),
      en: draft.en.trim(),
      blurb: { ta: draft.detailTa.trim() || draft.ta.trim(), en: draft.detailEn.trim() || draft.en.trim() },
      detail: { ta: draft.detailTa.trim(), en: draft.detailEn.trim() },
      price,
      mrp: price,
      stock: Number.isFinite(stock) && stock >= 0 ? stock : 0,
      image: draft.image,
      unit: { ta: 'ஒன்று', en: 'One' },
    });
    setDraft(emptyDraft);
    setError('');
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={t('productMaster')} subtitle={t('shop')} />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <View style={styles.form}>
          <Text style={styles.formTitle}>{draft.id ? t('details') : t('newProduct')}</Text>
          <Field label={`${t('productName')} (தமிழ்)`} value={draft.ta} onChangeText={(ta) => setDraft((current) => ({ ...current, ta }))} />
          <Field label={`${t('productName')} (EN)`} value={draft.en} onChangeText={(en) => setDraft((current) => ({ ...current, en }))} />
          <Field label={`${t('details')} (தமிழ்)`} value={draft.detailTa} onChangeText={(detailTa) => setDraft((current) => ({ ...current, detailTa }))} multiline />
          <Field label={`${t('details')} (EN)`} value={draft.detailEn} onChangeText={(detailEn) => setDraft((current) => ({ ...current, detailEn }))} multiline />
          <Field label={t('priceLabel')} value={draft.price} onChangeText={(price) => setDraft((current) => ({ ...current, price }))} keyboardType="numeric" />
          <Field label={t('stock')} value={draft.stock} onChangeText={(stock) => setDraft((current) => ({ ...current, stock }))} keyboardType="numeric" />
          <View style={styles.picks}>
            {shopCategories.filter((item) => item.id !== 'all').map((item) => (
              <Pressable key={item.id} style={[styles.pick, draft.category === item.id && styles.pickOn]} onPress={() => setDraft((current) => ({ ...current, category: item.id }))}>
                <Text style={[styles.pickText, draft.category === item.id && styles.pickTextOn]}>{bi(language, item)}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={styles.upload} onPress={pickImage}>
            <Text style={styles.uploadText}>{t('uploadImage')}</Text>
          </Pressable>
          {draft.image ? <Image source={{ uri: draft.image }} style={styles.preview} /> : null}
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <PrimaryButton label={t('saveProduct')} onPress={save} />
        </View>
        {catalog.map((item) => (
          <View key={item.id} style={styles.card}>
            {item.image ? <Image source={{ uri: item.image }} style={styles.thumb} /> : null}
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{bi(language, item)}</Text>
              <Text style={styles.meta}>{money(item.price)} · {t('stock')} {item.stock}{item.hidden ? ` · ${t('hideProduct')}` : ''}</Text>
            </View>
            <Pressable onPress={() => edit(item)} style={styles.button}><Text style={styles.buttonText}>{t('details')}</Text></Pressable>
            <Pressable onPress={() => toggleProduct(item.id)} style={styles.button}>
              <Text style={styles.buttonText}>{item.hidden ? t('showProduct') : t('hideProduct')}</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, gap: 10, paddingBottom: 32 },
  form: { backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.line, gap: 4 },
  formTitle: { color: colors.ink, fontWeight: '800', fontSize: 16, marginBottom: 6 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.card, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: colors.line },
  name: { color: colors.ink, fontWeight: '800' },
  meta: { color: colors.muted, marginTop: 4 },
  button: { backgroundColor: '#F4E1D2', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8 },
  buttonText: { color: colors.maroon, fontWeight: '800' },
  picks: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 8 },
  pick: { borderRadius: 999, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 10, paddingVertical: 6 },
  pickOn: { backgroundColor: colors.maroon, borderColor: colors.maroon },
  pickText: { color: colors.ink, fontWeight: '700' },
  pickTextOn: { color: colors.cream },
  upload: { alignSelf: 'flex-start', backgroundColor: '#FFF1F1', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 8 },
  uploadText: { color: colors.red, fontWeight: '800' },
  preview: { width: 96, height: 96, borderRadius: 12, marginBottom: 8 },
  thumb: { width: 48, height: 48, borderRadius: 10 },
  error: { color: colors.danger, marginBottom: 8 },
});

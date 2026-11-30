import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCity } from '../data';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, DemoNote, Field, LanguageToggle, PrimaryButton } from '../components';

export default function AccountScreen({ navigation }) {
  const { t, language, cityId, profile, updateProfile } = useApp();
  const city = getCity(cityId);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [gothram, setGothram] = useState(profile.gothram);
  const [nakshatram, setNakshatram] = useState(profile.nakshatram);
  const [saved, setSaved] = useState(false);

  function save() {
    updateProfile({
      name: name.trim(),
      phone: phone.replace(/\D/g, ''),
      gothram: gothram.trim(),
      nakshatram: nakshatram.trim(),
    });
    setSaved(true);
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={t('account')} subtitle={t('tagline')} right={<LanguageToggle tone="light" />} />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <DemoNote />
        <Text style={styles.label}>{t('language')}</Text>
        <View style={styles.langRow}>
          <LanguageToggle />
        </View>
        <Text style={styles.label}>{t('yourCity')}</Text>
        <Pressable style={styles.city} onPress={() => navigation.navigate('City')}>
          <View>
            <Text style={styles.cityName}>{bi(language, city)}</Text>
            <Text style={styles.meta}>{t('change')}</Text>
          </View>
        </Pressable>
        <Text style={styles.heading}>{t('profile')}</Text>
        <Text style={styles.meta}>{t('profileHint')}</Text>
        <Field label={t('name')} value={name} onChangeText={setName} placeholder={t('nameHint')} />
        <Field label={t('phone')} value={phone} onChangeText={setPhone} placeholder={t('phoneHint')} keyboardType="phone-pad" />
        <Field label={t('gothram')} value={gothram} onChangeText={setGothram} placeholder={t('gothramHint')} />
        <Field label={t('nakshatram')} value={nakshatram} onChangeText={setNakshatram} placeholder={t('nakshatram')} />
        <PrimaryButton label={saved ? t('saved') : t('save')} onPress={save} />
        <Text style={styles.heading}>{t('about')}</Text>
        <Text style={styles.bodyText}>{t('aboutBody')}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, paddingBottom: 32 },
  label: { color: colors.muted, fontWeight: '700', marginBottom: 8, marginTop: 8 },
  heading: { color: colors.ink, fontWeight: '800', fontSize: 18, marginTop: 18, marginBottom: 6 },
  langRow: { alignItems: 'flex-start' },
  city: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
  },
  cityName: { color: colors.ink, fontWeight: '800', fontSize: 18 },
  meta: { color: colors.muted, marginTop: 4, marginBottom: 8 },
  bodyText: { color: colors.ink, lineHeight: 22 },
});

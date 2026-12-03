import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { cities, ceremonies } from '../data';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, Choice, Field, PrimaryButton } from '../components';

const REGISTER_CEREMONIES = ['ganapathi-homam', 'navagraha-shanti', 'gruhapravesam', 'upanayanam', 'amavasya-tarpanam', 'virtual-ganapathi'];

export default function AdminLoginScreen({ navigation, route }) {
  const { t, language, loginIyer, registerIyer } = useApp();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [tradition, setTradition] = useState('');
  const [area, setArea] = useState('');
  const [placeId, setPlaceId] = useState('krishnagiri');
  const [years, setYears] = useState('');
  const [languages, setLanguages] = useState('');
  const [about, setAbout] = useState('');
  const [rating, setRating] = useState('5');
  const [servesVirtual, setServesVirtual] = useState(false);
  const [picked, setPicked] = useState(['ganapathi-homam']);
  const [registering, setRegistering] = useState(!!route.params?.register);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (route.params?.register) setRegistering(true);
  }, [route.params?.register]);

  function submit() {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 10) {
      setError(t('phoneInvalid'));
      return;
    }
    if (registering) {
      const score = Number(rating);
      if (!name.trim() || !nameEn.trim() || !tradition.trim() || !area.trim() || !years.trim() || !languages.trim() || !about.trim() || password.length < 4 || !picked.length) {
        setError(t('required'));
        return;
      }
      if (!Number.isFinite(score) || score < 1 || score > 5) {
        setError(t('required'));
        return;
      }
      const result = registerIyer({
        name,
        nameEn,
        phone,
        password,
        tradition,
        area,
        cityId: placeId,
        years,
        languages,
        about,
        rating: score,
        servesVirtual,
        ceremonies: picked,
      });
      if (result === 'exists') setError(t('accessExists'));
      else if (result === true) {
        setError('');
        setSent(true);
      }
      return;
    }
    const ok = loginIyer({ phone, password });
    if (ok === true) return;
    if (ok === 'pending') setError(t('accessPending'));
    else if (ok === 'rejected') setError(t('accessRejected'));
    else if (ok === 'inactive') setError(t('iyerInactive'));
    else setError(t('badIyer'));
  }

  if (sent) {
    return (
      <View style={styles.screen}>
        <AppHeader title={t('registerIyer')} onBack={() => navigation.goBack()} />
        <View style={styles.body}>
          <View style={styles.sent}>
            <Text style={styles.sentTitle}>{t('accessSent')}</Text>
          </View>
          <PrimaryButton label={t('login')} onPress={() => { setSent(false); setRegistering(false); }} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={registering ? t('registerIyer') : t('iAmIyer')} subtitle={t('loginTitle')} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <Text style={styles.hint}>{registering ? t('iyerRegisterHint') : t('iyerLoginHint')}</Text>
        {registering ? (
          <>
            <Field label={`${t('fullName')} (தமிழ்)`} value={name} onChangeText={setName} placeholder={t('nameHint')} />
            <Field label={`${t('fullName')} (EN)`} value={nameEn} onChangeText={setNameEn} placeholder={t('nameHint')} />
            <Field label={t('tradition')} value={tradition} onChangeText={setTradition} />
            <Field label={t('areaLabel')} value={area} onChangeText={setArea} />
            <Text style={styles.label}>{t('city')}</Text>
            <View style={styles.picks}>
              {cities.map((city) => (
                <Choice key={city.id} label={bi(language, city)} selected={placeId === city.id} onPress={() => setPlaceId(city.id)} />
              ))}
            </View>
            <Field label={t('experience')} value={years} onChangeText={setYears} keyboardType="numeric" />
            <Field label={t('languages')} value={languages} onChangeText={setLanguages} />
            <Field label={t('aboutIyer')} value={about} onChangeText={setAbout} multiline />
            <Field label={`${t('rating')} (1-5)`} value={rating} onChangeText={setRating} keyboardType="numeric" />
            <Text style={styles.label}>{t('services')}</Text>
            <View style={styles.picks}>
              {ceremonies.filter((item) => REGISTER_CEREMONIES.includes(item.id)).map((item) => (
                <Choice
                  key={item.id}
                  label={bi(language, item)}
                  selected={picked.includes(item.id)}
                  onPress={() => setPicked((list) => (list.includes(item.id) ? list.filter((id) => id !== item.id) : [...list, item.id]))}
                />
              ))}
            </View>
            <Choice label={t('onlineService')} selected={servesVirtual} onPress={() => setServesVirtual((value) => !value)} />
          </>
        ) : null}
        <Field label={t('phone')} value={phone} onChangeText={setPhone} placeholder="9840090000" keyboardType="phone-pad" />
        <Field label={t('adminPassword')} value={password} onChangeText={setPassword} placeholder={t('adminPassword')} />
        {registering ? null : <Text style={styles.demo}>{t('iyerDemo')}</Text>}
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton label={registering ? t('requestAccess') : t('login')} onPress={submit} />
        <Pressable onPress={() => { setRegistering((value) => !value); setError(''); setSent(false); }}>
          <Text style={styles.link}>{registering ? t('login') : t('registerIyer')}</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16 },
  hint: { color: colors.muted, lineHeight: 20, marginBottom: 16 },
  demo: { color: colors.maroon, marginBottom: 12, lineHeight: 20 },
  error: { color: colors.danger, marginBottom: 12 },
  link: { color: colors.maroon, fontWeight: '800', textAlign: 'center', marginTop: 14 },
  label: { color: colors.ink, fontWeight: '800', marginTop: 8, marginBottom: 4 },
  picks: { flexDirection: 'row', flexWrap: 'wrap' },
  sent: { backgroundColor: '#E5F5EC', borderRadius: 16, padding: 16, marginBottom: 16 },
  sentTitle: { color: colors.ink, fontWeight: '700', lineHeight: 22 },
});

import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, Field, PrimaryButton } from '../components';

export default function AdminLoginScreen({ navigation }) {
  const { t, loginIyer, registerIyer } = useApp();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState('');

  function submit() {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 10) {
      setError(t('phoneInvalid'));
      return;
    }
    if (registering) {
      if (!name.trim() || password.length < 4) {
        setError(t('required'));
        return;
      }
      const result = registerIyer({ name, phone, password });
      if (result === 'exists') setError(t('accessExists'));
      else if (result === true) setError(t('accessPending'));
      return;
    }
    const ok = loginIyer({ phone, password });
    if (ok === true) return;
    if (ok === 'pending') setError(t('accessPending'));
    else if (ok === 'rejected') setError(t('accessRejected'));
    else setError(t('badIyer'));
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={t('iAmIyer')} subtitle={t('loginTitle')} onBack={() => navigation.goBack()} />
      <View style={styles.body}>
        <Text style={styles.hint}>{t('iyerLoginHint')}</Text>
        {registering ? <Field label={t('name')} value={name} onChangeText={setName} placeholder={t('nameHint')} /> : null}
        <Field label={t('phone')} value={phone} onChangeText={setPhone} placeholder="9840090000" keyboardType="phone-pad" />
        <Field label={t('adminPassword')} value={password} onChangeText={setPassword} placeholder={t('adminPassword')} />
        <Text style={styles.demo}>{t('iyerDemo')}</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton label={registering ? t('requestAccess') : t('login')} onPress={submit} />
        <Pressable onPress={() => { setRegistering((value) => !value); setError(''); }}>
          <Text style={styles.link}>{registering ? t('login') : t('requestAccess')}</Text>
        </Pressable>
      </View>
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
});

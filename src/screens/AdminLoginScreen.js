import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, Field, PrimaryButton } from '../components';

export default function AdminLoginScreen({ navigation }) {
  const { t, loginIyer } = useApp();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit() {
    const ok = loginIyer({ phone, password });
    if (!ok) setError(t('badIyer'));
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={t('iAmIyer')} subtitle={t('loginTitle')} onBack={() => navigation.goBack()} />
      <View style={styles.body}>
        <Text style={styles.hint}>{t('iyerLoginHint')}</Text>
        <Field label={t('phone')} value={phone} onChangeText={setPhone} placeholder="9840090000" keyboardType="phone-pad" />
        <Field label={t('adminPassword')} value={password} onChangeText={setPassword} placeholder={t('adminPassword')} />
        <Text style={styles.demo}>{t('iyerDemo')}</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton label={t('login')} onPress={submit} />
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
});

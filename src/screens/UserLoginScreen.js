import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, Field, PrimaryButton } from '../components';

export default function UserLoginScreen({ navigation }) {
  const { t, loginUser } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  function submit() {
    if (!name.trim()) {
      setError(t('required'));
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 10) {
      setError(t('phoneInvalid'));
      return;
    }
    loginUser({ name, phone: digits });
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={t('iAmUser')} subtitle={t('loginTitle')} onBack={() => navigation.goBack()} />
      <View style={styles.body}>
        <Text style={styles.hint}>{t('userLoginHint')}</Text>
        <Field label={t('name')} value={name} onChangeText={setName} placeholder={t('nameHint')} />
        <Field label={t('phone')} value={phone} onChangeText={setPhone} placeholder={t('phoneHint')} keyboardType="phone-pad" maxLength={14} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton label={t('continue')} onPress={submit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16 },
  hint: { color: colors.muted, lineHeight: 20, marginBottom: 16 },
  error: { color: colors.danger, marginBottom: 12 },
});

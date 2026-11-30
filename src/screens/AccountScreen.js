import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store';
import { colors } from '../theme';
import { LightHeader } from '../components';
import { OrderCard } from './CartScreen';

export default function AccountScreen({ navigation }) {
  const { t, language, profile, updateProfile, session, orders } = useApp();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email || '');
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address || '');
  const [saved, setSaved] = useState(false);
  const initial = (name || session?.name || 'அ').trim().slice(0, 1);

  function save() {
    updateProfile({
      name: name.trim(),
      email: email.trim(),
      phone: phone.replace(/\D/g, ''),
      address: address.trim(),
    });
    setSaved(true);
  }

  return (
    <View style={styles.screen}>
      <LightHeader title={t('profileTitle')} onBack={() => navigation.navigate('Home')} onBell={() => navigation.navigate('Bookings')} />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <View style={styles.edit}>
            <Ionicons name="image-outline" size={14} color={colors.red} />
          </View>
        </View>

        <ProfileField label={`${t('fullName')} *`} value={name} onChangeText={setName} />
        <ProfileField label={`${t('email')} *`} value={email} onChangeText={setEmail} keyboardType="email-address" />
        <ProfileField label={`${t('mobile')} *`} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <ProfileField label={`${t('address')} *`} value={address} onChangeText={setAddress} multiline />

        <Pressable style={styles.submit} onPress={save}>
          <Text style={styles.submitText}>{saved ? t('saved') : t('submit')}</Text>
        </Pressable>

        <Text style={styles.ordersTitle}>{t('orders')}</Text>
        {orders.length === 0 ? <Text style={styles.empty}>{t('noOrders')}</Text> : null}
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} language={language} t={t} />
        ))}
      </ScrollView>
    </View>
  );
}

function ProfileField({ label, value, onChangeText, keyboardType, multiline }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={multiline}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[styles.input, multiline && styles.inputMulti, focused && styles.inputOn]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, paddingBottom: 36 },
  avatarWrap: { alignSelf: 'center', marginTop: 8, marginBottom: 18 },
  avatar: {
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 2,
    borderColor: colors.red,
    backgroundColor: '#FFE7CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.ink, fontSize: 36, fontWeight: '800' },
  edit: {
    position: 'absolute',
    right: 0,
    bottom: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: { marginBottom: 14 },
  label: { color: '#4A4A4A', fontWeight: '700', marginBottom: 8 },
  input: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E4E4E4',
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: colors.ink,
    fontSize: 16,
    outlineStyle: 'none',
  },
  inputMulti: { minHeight: 96, textAlignVertical: 'top' },
  inputOn: { borderColor: colors.red },
  submit: {
    alignSelf: 'center',
    marginTop: 12,
    backgroundColor: colors.yellow,
    borderRadius: 14,
    minWidth: 180,
    minHeight: 52,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: { color: colors.ink, fontWeight: '800', fontSize: 18 },
  ordersTitle: { color: colors.ink, fontWeight: '800', fontSize: 18, marginTop: 28, marginBottom: 8 },
  empty: { color: colors.muted, marginBottom: 8 },
});

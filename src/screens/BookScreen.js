import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCeremony, getCity, getIyer, gothrams, modesFor, nakshatrams, slots } from '../data';
import { bi, formatDate, money, upcomingDates } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader, Choice, Field, PrimaryButton } from '../components';

const modeKey = { home: 'homeMode', temple: 'templeMode', virtual: 'virtualMode' };
const dates = upcomingDates(18);

export default function BookScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { t, language, cityId, profile, updateProfile, addBooking } = useApp();
  const ceremony = getCeremony(route.params?.ceremonyId);
  const iyer = getIyer(route.params?.iyerId);
  const city = getCity(cityId);
  const modes = ceremony && iyer ? modesFor(iyer, ceremony, cityId) : [];
  const [date, setDate] = useState(dates[0]);
  const [slot, setSlot] = useState(slots[0].id);
  const [mode, setMode] = useState(modes[0] || 'home');
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [gothram, setGothram] = useState(profile.gothram);
  const [nakshatram, setNakshatram] = useState(profile.nakshatram);
  const [address, setAddress] = useState(ceremony?.defaultAddress ? bi(language, ceremony.defaultAddress) : '');
  const [notes, setNotes] = useState('');
  const [samagri, setSamagri] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  if (!ceremony || !iyer) {
    return (
      <View style={styles.screen}>
        <AppHeader title={t('book')} onBack={() => navigation.goBack()} />
        <Text style={styles.error}>{t('missing')}</Text>
      </View>
    );
  }

  const activeMode = modes.includes(mode) ? mode : modes[0];
  const travel = !activeMode || activeMode === 'virtual' || ceremony.distant ? 0 : 500;
  const samagriCost = samagri && activeMode !== 'virtual' ? 800 : 0;
  const total = ceremony.dakshina + travel + samagriCost;
  const iyerName = language === 'ta' ? iyer.name : iyer.nameEn;

  function confirm() {
    if (!name.trim()) {
      setError(t('required'));
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 10) {
      setError(t('phoneInvalid'));
      return;
    }
    if (activeMode !== 'virtual' && !address.trim()) {
      setError(t('addressRequired'));
      return;
    }
    if (!activeMode) {
      setError(t('noMode'));
      return;
    }
    setSaving(true);
    const booking = {
      id: `AIY${Date.now().toString().slice(-8)}`,
      ceremonyId: ceremony.id,
      iyerId: iyer.id,
      cityId,
      date,
      slot,
      mode: activeMode,
      name: name.trim(),
      phone: digits,
      gothram,
      nakshatram,
      address: address.trim(),
      notes: notes.trim(),
      samagri: samagriCost > 0,
      dakshina: ceremony.dakshina,
      travel,
      samagriCost,
      total,
      status: 'requested',
    };
    updateProfile({ name: booking.name, phone: booking.phone, gothram, nakshatram });
    addBooking(booking);
    navigation.replace('BookingDetail', { id: booking.id });
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={t('book')} subtitle={bi(language, ceremony)} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.strong}>{iyerName}</Text>
          <Text style={styles.meta}>
            {bi(language, city)} · {bi(language, iyer.tradition)}
          </Text>
        </View>

        {modes.length === 0 ? <Text style={styles.error}>{t('noMode')}</Text> : null}

        <Text style={styles.label}>{t('where')}</Text>
        <View style={styles.wrap}>
          {modes.map((item) => (
            <Choice key={item} label={t(modeKey[item])} selected={activeMode === item} onPress={() => setMode(item)} />
          ))}
        </View>
        {activeMode === 'virtual' ? <Text style={styles.meta}>{t('virtualNote')}</Text> : null}
        {ceremony.distant ? <Text style={styles.meta}>{t('distantNote')}</Text> : null}

        <Text style={styles.label}>{t('selectDate')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateRow}>
          {dates.map((item) => (
            <Choice key={item} label={formatDate(item, language)} selected={date === item} onPress={() => setDate(item)} />
          ))}
        </ScrollView>

        <Text style={styles.label}>{t('selectTime')}</Text>
        <View style={styles.wrap}>
          {slots.map((item) => (
            <Choice key={item.id} label={bi(language, item)} selected={slot === item.id} onPress={() => setSlot(item.id)} />
          ))}
        </View>

        <Text style={styles.heading}>{t('karta')}</Text>
        <Field label={t('name')} value={name} onChangeText={setName} placeholder={t('nameHint')} />
        <Field
          label={t('phone')}
          value={phone}
          onChangeText={setPhone}
          placeholder={t('phoneHint')}
          keyboardType="phone-pad"
          maxLength={14}
        />
        <Text style={styles.label}>{t('gothram')}</Text>
        <Text style={styles.meta}>{t('gothramHint')}</Text>
        <View style={styles.wrap}>
          {gothrams.map((item) => (
            <Choice
              key={item.en}
              label={bi(language, item)}
              selected={gothram === item.en || gothram === item.ta}
              onPress={() => setGothram(item.en)}
            />
          ))}
        </View>
        <Text style={styles.label}>{t('nakshatram')}</Text>
        <View style={styles.wrap}>
          {nakshatrams.map((item) => (
            <Choice
              key={item.en}
              label={bi(language, item)}
              selected={nakshatram === item.en || nakshatram === item.ta}
              onPress={() => setNakshatram(item.en)}
            />
          ))}
        </View>
        {activeMode !== 'virtual' ? (
          <Field
            label={t('address')}
            value={address}
            onChangeText={setAddress}
            placeholder={activeMode === 'temple' ? t('addressHintTemple') : t('addressHintHome')}
            multiline
          />
        ) : null}
        <Field label={t('notes')} value={notes} onChangeText={setNotes} placeholder={t('notesHint')} multiline />

        {activeMode !== 'virtual' ? (
          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.strong}>{t('samagri')}</Text>
              <Text style={styles.meta}>{t('samagriHint')}</Text>
            </View>
            <Switch
              value={samagri}
              onValueChange={setSamagri}
              trackColor={{ true: colors.maroon, false: colors.line }}
              thumbColor={colors.card}
            />
          </View>
        ) : null}

        <View style={styles.card}>
          <Line label={t('poojaFee')} value={money(ceremony.dakshina)} />
          {travel > 0 ? <Line label={t('travel')} value={money(travel)} /> : null}
          {samagriCost > 0 ? <Line label={t('samagri')} value={money(samagriCost)} /> : null}
          <Line label={t('total')} value={money(total)} strong />
        </View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <PrimaryButton label={t('confirm')} onPress={confirm} disabled={saving || modes.length === 0} />
      </View>
    </View>
  );
}

function Line({ label, value, strong }) {
  return (
    <View style={styles.line}>
      <Text style={[styles.meta, strong && styles.strong]}>{label}</Text>
      <Text style={[styles.price, strong && styles.total]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, paddingBottom: 24 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 14,
  },
  strong: { color: colors.ink, fontWeight: '800' },
  meta: { color: colors.muted, marginTop: 4, lineHeight: 18 },
  label: { color: colors.ink, fontWeight: '800', marginTop: 8, marginBottom: 8 },
  heading: { color: colors.ink, fontWeight: '800', fontSize: 18, marginTop: 8, marginBottom: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  dateRow: { paddingBottom: 4 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 14,
  },
  line: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  price: { color: colors.ink, fontWeight: '700' },
  total: { color: colors.maroon, fontSize: 18 },
  error: { color: colors.danger, marginTop: 8, lineHeight: 20 },
  footer: {
    padding: 16,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});

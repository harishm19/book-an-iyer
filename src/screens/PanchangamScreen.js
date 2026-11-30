import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { panchangamFor, RASIS, WEEKDAYS } from '../panchangam';
import { rasiPalan } from '../rasiPalan';
import { bi } from '../format';
import { useApp } from '../store';
import { colors } from '../theme';
import { AppHeader } from '../components';

const RED = '#C4161C';
const RED_BAR = '#9E151C';
const DATE_COLOR = ['#D0121A', '#163A9B', '#163A9B', '#163A9B', '#163A9B', '#163A9B', '#1B8A3A'];
const GREG_TA = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'];
const RASI_ICONS = [
  'zodiac-aries', 'zodiac-taurus', 'zodiac-gemini', 'zodiac-cancer', 'zodiac-leo', 'zodiac-virgo',
  'zodiac-libra', 'zodiac-scorpio', 'zodiac-sagittarius', 'zodiac-capricorn', 'zodiac-aquarius', 'zodiac-pisces',
];

function weekColumns(year, month) {
  const firstDow = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  const columns = WEEKDAYS.map(() => Array(6).fill(null));
  let maxCol = 0;
  for (let day = 1; day <= count; day += 1) {
    const date = new Date(year, month, day);
    const col = Math.floor((firstDow + day - 1) / 7);
    columns[date.getDay()][col] = date;
    if (col > maxCol) maxCol = col;
  }
  return { columns, count: maxCol + 1 };
}

function addDays(date, amount) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + amount);
  return next;
}

function shiftMonth(date, amount) {
  const next = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  const last = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
  next.setDate(Math.min(date.getDate(), last));
  return next;
}

export default function PanchangamScreen({ navigation }) {
  const { t, language, cityId } = useApp();
  const [selected, setSelected] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  });
  const [horaiOpen, setHoraiOpen] = useState(false);
  const [rasiPick, setRasiPick] = useState(null);
  const detail = useMemo(() => panchangamFor(selected, cityId), [selected, cityId]);
  const year = selected.getFullYear();
  const month = selected.getMonth();
  const gregName = language === 'ta' ? GREG_TA[month] : selected.toLocaleDateString('en-US', { month: 'long' });
  const dateTitle = `${gregName} ${selected.getDate()}, ${year}`;
  const monthView = weekColumns(year, month);
  const currentHora = detail.horas.find((item) => item.current);
  const activeRasi = rasiPick == null ? detail.moonRasis[0] : rasiPick;
  const palan = rasiPalan(selected, activeRasi);

  return (
    <View style={styles.screen}>
      <AppHeader
        title={t('calendar')}
        onBack={navigation.getState()?.type === 'tab' ? undefined : () => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.dateBar}>
          <Pressable onPress={() => setSelected(addDays(selected, -1))} hitSlop={8} style={styles.arrow}>
            <Ionicons name="chevron-back" size={22} color={colors.card} />
          </Pressable>
          <View style={styles.dateCopy}>
            <Text style={styles.dateTitle}>{dateTitle}</Text>
            <Text style={styles.dateWeek}>{bi(language, detail.weekday)}</Text>
          </View>
          <Pressable onPress={() => setSelected(addDays(selected, 1))} hitSlop={8} style={styles.arrow}>
            <Ionicons name="chevron-forward" size={22} color={colors.card} />
          </Pressable>
        </View>

        <View style={styles.boxRow}>
          <View style={styles.box}>
            <Text style={styles.boxTop} numberOfLines={1}>{bi(language, detail.tamilYear)}</Text>
            <Text style={styles.boxSub} numberOfLines={1}>{bi(language, detail.tamilMonth)}</Text>
          </View>
          <View style={[styles.box, styles.boxDay]}>
            <Text style={styles.dayNum}>{detail.tamilDay}</Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxTop} numberOfLines={1}>{t('englishLabel')}</Text>
            <Text style={styles.boxSub} numberOfLines={1}>{gregName}</Text>
          </View>
          <MaterialCommunityIcons
            name={detail.waxing ? 'moon-waxing-crescent' : 'moon-waning-crescent'}
            size={28}
            color={colors.ink}
          />
        </View>

        <View style={styles.monthCard}>
          <View style={styles.monthHead}>
            <Pressable onPress={() => setSelected(shiftMonth(selected, -1))} hitSlop={8} style={styles.monthArrow}>
              <Ionicons name="chevron-back" size={18} color={RED} />
            </Pressable>
            <Text style={styles.monthTitle}>{gregName} {year}</Text>
            <Pressable onPress={() => setSelected(shiftMonth(selected, 1))} hitSlop={8} style={styles.monthArrow}>
              <Ionicons name="chevron-forward" size={18} color={RED} />
            </Pressable>
          </View>
          {WEEKDAYS.map((day, weekday) => (
              <View key={day.en} style={styles.weekBlock}>
                <Text style={[styles.dayHead, { color: DATE_COLOR[weekday] }]}>{bi(language, day)}</Text>
                <View style={styles.weekRow}>
                  {monthView.columns[weekday].slice(0, monthView.count).map((date, index) => {
                    if (!date) return <View key={`${weekday}-e-${index}`} style={styles.cell} />;
                    const info = panchangamFor(date, cityId, true);
                    const on = date.toDateString() === selected.toDateString();
                    return (
                      <Pressable
                        key={date.toISOString()}
                        style={[styles.cell, on && styles.cellOn]}
                        onPress={() => setSelected(date)}
                      >
                        <Text style={[styles.dateNum, { color: DATE_COLOR[weekday] }]}>{date.getDate()}</Text>
                        <Text style={styles.tamilDay}>{info.tamilDay}</Text>
                        <Text style={styles.cellLine} numberOfLines={1}>{bi(language, info.tithi)}</Text>
                        <Text style={styles.cellLine} numberOfLines={1}>{bi(language, info.nakshatra)}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            ))}
        </View>

        <Fact icon="star" title={t('nakshatram')} body={bi(language, detail.nakshatraLine)} />
        <Fact icon="sunny" title={t('tithi')} body={bi(language, detail.tithiLine)} />
        <Fact icon="planet" title={t('yogam')} body={bi(language, detail.yogaLine)} />
        <Fact icon="moon" title={t('chandrashtama')} body={bi(language, detail.chandrashtama)} />

        <Text style={styles.section}>{t('nallaNeram')}</Text>
        <TimeRow label={t(detail.nalla.morningKey)} value={detail.nalla.morning} />
        <TimeRow label={t(detail.nalla.eveningKey)} value={detail.nalla.evening} />

        <Text style={styles.section}>{t('gowriNeram')}</Text>
        <TimeRow label={t(detail.gowri.firstKey)} value={detail.gowri.first} />
        <TimeRow label={t(detail.gowri.secondKey)} value={detail.gowri.second} />

        <Text style={styles.section}>{t('rahuGroup')}</Text>
        <TimeRow label={t('rahu')} value={detail.rahuClock} />
        <TimeRow label={t('yama')} value={detail.yamaClock} />
        <TimeRow label={t('gulika')} value={detail.gulikaClock} />
        <TimeRow label={t('direction')} value={bi(language, detail.soola)} />

        <Text style={styles.section}>{t('todayRasi')}</Text>
        <Text style={styles.moonLine}>
          {t('moonIn')} {detail.moonRasis.map((index) => bi(language, RASIS[index])).join(', ')}
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rasiRow}>
          {RASIS.map((rasi, index) => {
            const on = index === activeRasi;
            const moon = detail.moonRasis.includes(index);
            return (
              <Pressable key={rasi.en} onPress={() => setRasiPick(index)} style={[styles.rasi, moon && styles.rasiMoon, on && styles.rasiOn]}>
                <MaterialCommunityIcons name={RASI_ICONS[index]} size={22} color={on ? colors.card : RED} />
                <Text style={[styles.rasiName, on && styles.rasiNameOn]} numberOfLines={1}>{bi(language, rasi)}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={styles.rasiCard}>
          <Text style={styles.rasiCardTitle}>{bi(language, RASIS[activeRasi])}</Text>
          {detail.moonRasis.includes(activeRasi) ? <Text style={styles.moonHere}>{t('moonHere')}</Text> : null}
          <Text style={styles.rasiBody}>{bi(language, palan)}</Text>
          <Text style={styles.rasiFoot}>{t('rasiNote')}</Text>
        </View>

        <Pressable style={styles.horaHead} onPress={() => setHoraiOpen((open) => !open)}>
          <View style={styles.horaHeadCopy}>
            <Text style={styles.horaHeading}>{t('horai')}</Text>
            {currentHora ? (
              <Text style={styles.horaNow} numberOfLines={1}>
                {t('nowHorai')}: {bi(language, currentHora)} · {bi(language, currentHora.result)}
              </Text>
            ) : null}
          </View>
          <Ionicons name={horaiOpen ? 'chevron-up' : 'chevron-down'} size={20} color={colors.ink} />
        </Pressable>
        {horaiOpen
          ? detail.horas.map((hora) => (
            <View key={hora.index} style={[styles.hora, hora.current && styles.horaOn]}>
              <Text style={[styles.horaIndex, hora.current && styles.horaOnText]}>{hora.index}</Text>
              <View style={styles.horaCopy}>
                <Text style={[styles.horaName, hora.current && styles.horaOnText]}>
                  {bi(language, hora)} · {hora.part === 'day' ? t('dayHorai') : t('nightHorai')}
                </Text>
                <Text style={[styles.horaTime, hora.current && styles.horaOnText]}>
                  {hora.startLabel} – {hora.endLabel}
                </Text>
              </View>
              <Text style={[styles.horaResult, hora.tone === 'good' ? styles.good : hora.tone === 'hard' ? styles.hard : styles.mid, hora.current && styles.horaOnText]}>
                {bi(language, hora.result)}
              </Text>
            </View>
          ))
          : null}
        <Text style={styles.note}>{t('panchangamNote')}</Text>
      </ScrollView>
    </View>
  );
}

function Fact({ icon, title, body }) {
  return (
    <View style={styles.fact}>
      <View style={styles.factIcon}>
        <Ionicons name={icon} size={18} color={RED} />
      </View>
      <View style={styles.factCopy}>
        <Text style={styles.factTitle}>{title}</Text>
        <Text style={styles.factBody}>{body}</Text>
      </View>
    </View>
  );
}

function TimeRow({ label, value }) {
  return (
    <View style={styles.timeRow}>
      <Text style={styles.timeLabel}>{label}</Text>
      <Text style={styles.timeValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.card },
  body: { paddingBottom: 28 },
  dateBar: {
    backgroundColor: RED,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  arrow: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  dateCopy: { flex: 1, alignItems: 'center' },
  dateTitle: { color: colors.card, fontWeight: '800', fontSize: 18 },
  dateWeek: { color: colors.card, marginTop: 2, fontSize: 14 },
  boxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  box: {
    flex: 1,
    minWidth: 0,
    backgroundColor: RED,
    borderRadius: 4,
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  boxDay: { flex: 0.72 },
  boxTop: { color: colors.card, fontWeight: '700', fontSize: 13 },
  boxSub: { color: colors.card, marginTop: 2, fontSize: 13 },
  dayNum: { color: colors.card, fontWeight: '800', fontSize: 32, lineHeight: 36 },
  monthCard: { marginHorizontal: 12, marginTop: 12, padding: 8, backgroundColor: colors.cream, borderRadius: 10 },
  monthHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  monthArrow: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  monthTitle: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  weekBlock: { marginBottom: 6 },
  dayHead: { fontWeight: '800', fontSize: 12, marginBottom: 3 },
  weekRow: { flexDirection: 'row', alignItems: 'stretch' },
  cell: {
    flex: 1,
    minWidth: 0,
    minHeight: 68,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 6,
    marginLeft: 3,
    paddingHorizontal: 3,
    paddingVertical: 3,
  },
  cellOn: { borderColor: RED, borderWidth: 2, backgroundColor: '#FFF6F4' },
  dateNum: { fontSize: 16, fontWeight: '800', lineHeight: 18 },
  tamilDay: { position: 'absolute', right: 3, top: 4, color: '#666', fontSize: 9, fontWeight: '700' },
  cellLine: { color: '#444', fontSize: 8, lineHeight: 11, marginTop: 1 },
  fact: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingVertical: 10, alignItems: 'flex-start' },
  factIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF1F1',
  },
  factCopy: { flex: 1, minWidth: 0 },
  factTitle: { color: colors.ink, fontWeight: '800', fontSize: 15 },
  factBody: { color: '#444', marginTop: 2, lineHeight: 20 },
  section: {
    backgroundColor: RED_BAR,
    color: colors.card,
    fontWeight: '800',
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginTop: 8,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    gap: 12,
  },
  timeLabel: { width: 108, color: colors.ink, fontWeight: '700' },
  timeValue: { flex: 1, color: colors.ink, textAlign: 'right' },
  moonLine: { color: colors.ink, fontWeight: '700', paddingHorizontal: 14, paddingTop: 12 },
  rasiRow: { paddingHorizontal: 12, paddingVertical: 12, gap: 8 },
  rasi: {
    width: 76,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F0D0D0',
    backgroundColor: colors.card,
  },
  rasiMoon: { borderColor: RED },
  rasiOn: { backgroundColor: RED, borderColor: RED },
  rasiName: { color: colors.ink, fontSize: 11, marginTop: 4, fontWeight: '700' },
  rasiNameOn: { color: colors.card },
  rasiCard: {
    marginHorizontal: 12,
    marginBottom: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0D0D0',
    backgroundColor: '#FFF8F8',
  },
  rasiCardTitle: { color: RED, fontWeight: '800', fontSize: 18 },
  moonHere: { color: colors.ink, fontWeight: '700', marginTop: 4 },
  rasiBody: { color: colors.ink, marginTop: 8, lineHeight: 22 },
  rasiFoot: { color: colors.muted, marginTop: 8, lineHeight: 18, fontSize: 12 },
  note: { color: colors.muted, marginTop: 14, marginHorizontal: 14, lineHeight: 20 },
  horaHead: {
    marginTop: 16,
    marginHorizontal: 12,
    marginBottom: 8,
    backgroundColor: colors.cream,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  horaHeadCopy: { flex: 1, minWidth: 0 },
  horaHeading: { color: colors.ink, fontWeight: '800', fontSize: 18 },
  horaNow: { color: colors.muted, marginTop: 2, fontSize: 12 },
  hora: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.line,
  },
  horaOn: { backgroundColor: colors.maroon, borderColor: colors.maroon },
  horaOnText: { color: colors.cream },
  horaIndex: { width: 24, color: colors.maroon, fontWeight: '800' },
  horaCopy: { flex: 1, minWidth: 0 },
  horaName: { color: colors.ink, fontWeight: '700' },
  horaTime: { color: colors.muted, marginTop: 2, fontSize: 12 },
  horaResult: { width: 84, textAlign: 'right', fontWeight: '800', fontSize: 12, lineHeight: 16 },
  good: { color: colors.green },
  hard: { color: colors.danger },
  mid: { color: colors.saffron },
});

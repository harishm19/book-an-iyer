import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from './theme';
import { useApp } from './store';

export function LanguageToggle({ tone = 'dark' }) {
  const { language, setLanguage } = useApp();
  const light = tone === 'light';
  return (
    <View style={[styles.lang, light && styles.langLight]}>
      {['ta', 'en'].map((code) => {
        const selected = language === code;
        return (
          <Pressable
            key={code}
            onPress={() => setLanguage(code)}
            style={[styles.langBtn, selected && (light ? styles.langOnLight : styles.langOn)]}
          >
            <Text
              style={[
                styles.langText,
                light && styles.langTextLight,
                selected && (light ? styles.langTextDark : styles.langTextCream),
              ]}
            >
              {code === 'ta' ? 'த' : 'EN'}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function DemoNote() {
  const { t } = useApp();
  return (
    <View style={styles.demo}>
      <Ionicons name="information-circle" size={18} color={colors.maroon} />
      <Text style={styles.demoText}>{t('demo')}</Text>
    </View>
  );
}

export function Section({ title, action, onAction, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {action ? (
          <Pressable onPress={onAction} hitSlop={8}>
            <Text style={styles.sectionAction}>{action}</Text>
          </Pressable>
        ) : null}
      </View>
      {children}
    </View>
  );
}

export function PrimaryButton({ label, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.button, disabled && styles.buttonDisabled, pressed && !disabled && styles.pressed]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function Choice({ label, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.choice, selected && styles.choiceOn]}>
      <Text style={[styles.choiceText, selected && styles.choiceTextOn]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, value, onChangeText, placeholder, keyboardType, multiline, maxLength }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        keyboardType={keyboardType}
        multiline={multiline}
        maxLength={maxLength}
        style={[styles.input, multiline && styles.inputMulti]}
      />
    </View>
  );
}

export function LightHeader({ title, onBack, onMenu, onBell }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.lightBar, { paddingTop: insets.top + 6 }]}>
      {onMenu ? (
        <Pressable onPress={onMenu} hitSlop={10} style={styles.lightBtn}>
          <Ionicons name="menu" size={26} color={colors.ink} />
        </Pressable>
      ) : onBack ? (
        <Pressable onPress={onBack} hitSlop={10} style={styles.lightBtn}>
          <Ionicons name="chevron-back" size={26} color={colors.ink} />
        </Pressable>
      ) : (
        <View style={styles.lightBtn} />
      )}
      {title ? (
        <Text style={styles.lightTitle} numberOfLines={1}>{title}</Text>
      ) : (
        <View style={styles.mark}>
          <Text style={styles.markText}>ஓம்</Text>
        </View>
      )}
      <Pressable onPress={onBell} hitSlop={10} style={styles.lightBtn}>
        <Ionicons name="notifications-outline" size={23} color={colors.ink} />
      </Pressable>
    </View>
  );
}

export function AppHeader({ title, subtitle, onBack, right }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
      <View style={styles.headerRow}>
        {onBack ? (
          <Pressable onPress={onBack} hitSlop={12} style={styles.back}>
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        ) : (
          <View style={styles.backSpacer} />
        )}
        <View style={styles.headerText}>
          <Text style={styles.headerTitle} numberOfLines={2}>{title}</Text>
          {subtitle ? <Text style={styles.headerSub} numberOfLines={1}>{subtitle}</Text> : null}
        </View>
        {right || <View style={styles.backSpacer} />}
      </View>
    </View>
  );
}

export function EmptyState({ title, action, onAction }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{title}</Text>
      {action ? <PrimaryButton label={action} onPress={onAction} /> : null}
    </View>
  );
}

export const ui = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16, paddingBottom: 28 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  muted: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  ink: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  price: { color: colors.maroon, fontWeight: '700' },
  error: { color: colors.danger, marginBottom: 10, lineHeight: 20 },
});

const styles = StyleSheet.create({
  lang: {
    flexDirection: 'row',
    backgroundColor: '#F4E7DC',
    borderRadius: 999,
    padding: 3,
  },
  langLight: { backgroundColor: 'rgba(255,255,255,0.16)' },
  langBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  langOn: { backgroundColor: colors.maroon },
  langOnLight: { backgroundColor: colors.cream },
  langText: { color: colors.ink, fontWeight: '700', fontSize: 13 },
  langTextLight: { color: colors.cream },
  langTextDark: { color: colors.maroonDeep },
  langTextCream: { color: colors.cream },
  demo: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#FFF9F2',
    borderColor: colors.gold,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  demoText: { flex: 1, color: colors.ink, fontSize: 13, lineHeight: 19 },
  section: { marginTop: 22 },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  sectionTitle: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  sectionAction: { color: colors.saffron, fontWeight: '700' },
  button: {
    backgroundColor: colors.maroon,
    borderRadius: 14,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  buttonDisabled: { opacity: 0.45 },
  pressed: { opacity: 0.88 },
  buttonText: { color: colors.cream, fontWeight: '700', fontSize: 16 },
  choice: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  choiceOn: { backgroundColor: colors.maroon, borderColor: colors.maroon },
  choiceText: { color: colors.ink, fontSize: 13 },
  choiceTextOn: { color: colors.cream, fontWeight: '700' },
  field: { marginBottom: 14 },
  fieldLabel: { color: colors.ink, fontWeight: '700', marginBottom: 6 },
  input: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    width: '100%',
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: colors.ink,
    fontSize: 16,
    outlineStyle: 'none',
  },
  inputMulti: { minHeight: 88, textAlignVertical: 'top' },
  lightBar: {
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  lightBtn: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  lightTitle: { flex: 1, textAlign: 'center', color: colors.ink, fontSize: 18, fontWeight: '800' },
  mark: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFE7CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: { color: colors.orange, fontWeight: '800', fontSize: 12 },
  header: { backgroundColor: colors.card, paddingHorizontal: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.line },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  back: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
  },
  backSpacer: { width: 36 },
  headerText: { flex: 1, minWidth: 0, paddingHorizontal: 10 },
  headerTitle: { color: colors.ink, fontSize: 18, fontWeight: '800', textAlign: 'center' },
  headerSub: { color: colors.muted, marginTop: 2, textAlign: 'center' },
  empty: { padding: 24, alignItems: 'stretch', gap: 16 },
  emptyTitle: { color: colors.muted, fontSize: 16, textAlign: 'center', lineHeight: 22 },
});

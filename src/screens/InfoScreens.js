import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store';
import { colors } from '../theme';
import { LightHeader } from '../components';

function Page({ navigation, title, children }) {
  return (
    <View style={styles.screen}>
      <LightHeader title={title} onBack={() => navigation.goBack()} onBell={() => navigation.navigate('Bookings')} />
      <ScrollView contentContainerStyle={styles.body}>{children}</ScrollView>
    </View>
  );
}

export function AboutScreen({ navigation }) {
  const { t } = useApp();
  return (
    <Page navigation={navigation} title={t('aboutUs')}>
      <View style={styles.card}>
        <Ionicons name="people-outline" size={28} color={colors.red} />
        <Text style={styles.copy}>{t('aboutBody')}</Text>
      </View>
    </Page>
  );
}

export function ContactScreen({ navigation }) {
  const { t } = useApp();
  return (
    <Page navigation={navigation} title={t('contactUs')}>
      <View style={styles.card}>
        <Ionicons name="mail-outline" size={28} color={colors.red} />
        <Text style={styles.lead}>{t('contactLead')}</Text>
        <Pressable onPress={() => Linking.openURL(`mailto:${t('contactBody')}`)} style={styles.mail}>
          <Text style={styles.email}>{t('contactBody')}</Text>
        </Pressable>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  body: { padding: 16 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 12,
  },
  copy: { color: colors.ink, fontSize: 16, lineHeight: 26 },
  lead: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  mail: { alignSelf: 'flex-start' },
  email: { color: colors.red, fontSize: 16, fontWeight: '800' },
});

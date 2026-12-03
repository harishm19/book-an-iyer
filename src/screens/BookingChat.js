import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp } from '../store';
import { colors } from '../theme';

export function BookingChat({ booking }) {
  const { t, session, addBookingMessage } = useApp();
  const [text, setText] = useState('');
  const messages = booking.messages || [];
  const canSend = session?.role === 'user' || session?.role === 'iyer';

  function send() {
    const body = text.trim();
    if (!body || !canSend) return;
    addBookingMessage(booking.id, { from: session.role, text: body, at: new Date().toISOString() });
    setText('');
  }

  return (
    <View style={styles.box}>
      {messages.map((message) => (
        <View key={message.id} style={[styles.bubble, message.from === 'iyer' ? styles.iyer : styles.user]}>
          <Text style={styles.who}>{message.from === 'iyer' ? t('iAmIyer') : t('iAmUser')}</Text>
          <Text style={styles.text}>{message.text}</Text>
        </View>
      ))}
      {canSend ? (
        <View style={styles.row}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder={t('messageHint')}
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
          <Pressable onPress={send} style={styles.send}>
            <Text style={styles.sendText}>{t('send')}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 8 },
  bubble: { borderRadius: 12, padding: 10 },
  user: { backgroundColor: '#FFF4EC', alignSelf: 'flex-start', maxWidth: '92%' },
  iyer: { backgroundColor: '#F3E7C8', alignSelf: 'flex-end', maxWidth: '92%' },
  who: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  text: { color: colors.ink, marginTop: 2, lineHeight: 18 },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: colors.ink,
  },
  send: { backgroundColor: colors.maroon, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  sendText: { color: colors.cream, fontWeight: '800' },
});

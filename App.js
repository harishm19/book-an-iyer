import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { installFonts } from './src/fonts';
import { AppProvider, useApp } from './src/store';

installFonts();
import { RootNavigator } from './src/navigation';
import SideDrawer from './src/SideDrawer';
import { colors } from './src/theme';

if (Platform.OS === 'web' && typeof document !== 'undefined' && !document.getElementById('bai-web-shell')) {
  const style = document.createElement('style');
  style.id = 'bai-web-shell';
  style.textContent = `
    html, body, #root { height: 100%; margin: 0; }
    body { background: #2A0C12; overflow: hidden; }
    #root { display: flex; min-height: 100%; }
    input, textarea { outline: none; }
  `;
  document.head.appendChild(style);
}

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.cream,
    primary: colors.maroon,
    card: colors.cream,
    text: colors.ink,
    border: colors.line,
  },
};

function Splash() {
  return (
    <View style={styles.splash}>
      <StatusBar style="light" />
      <Text style={styles.om}>ஓம்</Text>
      <Text style={styles.title}>ஐயர் முன்பதிவு</Text>
      <Text style={styles.subtitle}>Book an Iyer</Text>
    </View>
  );
}

function Gate() {
  const { ready } = useApp();
  if (!ready) return <Splash />;
  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style="dark" />
      <View style={styles.shell}>
        <RootNavigator />
        <SideDrawer />
      </View>
    </NavigationContainer>
  );
}

function PhoneColumn({ children }) {
  if (Platform.OS !== 'web') return children;
  return (
    <View style={styles.webPage}>
      <View style={styles.phone}>{children}</View>
    </View>
  );
}

export default function App() {
  return (
    <PhoneColumn>
      <SafeAreaProvider>
        <AppProvider>
          <Gate />
        </AppProvider>
      </SafeAreaProvider>
    </PhoneColumn>
  );
}

const styles = StyleSheet.create({
  webPage: {
    flex: 1,
    backgroundColor: '#2A0C12',
    alignItems: 'center',
  },
  shell: { flex: 1 },
  phone: {
    flex: 1,
    width: '100%',
    maxWidth: 420,
    overflow: 'hidden',
    backgroundColor: colors.cream,
  },
  splash: {
    flex: 1,
    backgroundColor: colors.maroonDeep,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  om: { color: colors.gold, fontSize: 16, fontWeight: '700', letterSpacing: 2 },
  title: { color: colors.cream, fontSize: 36, fontWeight: '800', marginTop: 8 },
  subtitle: { color: '#F0D7C4', fontSize: 16, marginTop: 6 },
});

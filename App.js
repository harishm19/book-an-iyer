import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/store';
import { RootNavigator } from './src/navigation';
import { colors } from './src/theme';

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
      <StatusBar style="light" />
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Gate />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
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

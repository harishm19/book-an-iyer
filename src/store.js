import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { strings } from './i18n';

const KEY = 'book-an-iyer-v1';
const AppContext = createContext(null);

const emptyProfile = { name: '', phone: '', gothram: '', nakshatram: '' };

export function AppProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [language, setLanguage] = useState('ta');
  const [cityId, setCityId] = useState('chennai');
  const [profile, setProfile] = useState(emptyProfile);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw && active) {
          const saved = JSON.parse(raw);
          if (saved.language === 'ta' || saved.language === 'en') setLanguage(saved.language);
          if (saved.cityId) setCityId(saved.cityId);
          if (saved.profile) setProfile({ ...emptyProfile, ...saved.profile });
          if (Array.isArray(saved.bookings)) setBookings(saved.bookings);
        }
      } catch {
        // Keep the default sample state if storage cannot be read.
      } finally {
        if (active) setReady(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(KEY, JSON.stringify({ language, cityId, profile, bookings })).catch(() => {});
  }, [ready, language, cityId, profile, bookings]);

  const value = useMemo(
    () => ({
      ready,
      language,
      setLanguage,
      cityId,
      setCityId,
      profile,
      updateProfile: (patch) => setProfile((current) => ({ ...current, ...patch })),
      bookings,
      addBooking: (booking) => setBookings((list) => [booking, ...list]),
      cancelBooking: (id) =>
        setBookings((list) => list.map((item) => (item.id === id ? { ...item, status: 'cancelled' } : item))),
      t: (key) => strings[language]?.[key] ?? strings.en[key] ?? key,
    }),
    [ready, language, cityId, profile, bookings],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used within AppProvider');
  return value;
}

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { strings } from './i18n';

const KEY = 'book-an-iyer-v1';
const AppContext = createContext(null);

const emptyProfile = { name: '', phone: '', email: '', address: '', gothram: '', nakshatram: '' };
export const IYER_PHONE = '9840090000';
export const IYER_PASSWORD = 'iyer123';

export function AppProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [language, setLanguage] = useState('ta');
  const [cityId, setCityId] = useState('chennai');
  const [profile, setProfile] = useState(emptyProfile);
  const [bookings, setBookings] = useState([]);
  const [session, setSession] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [hiddenProducts, setHiddenProducts] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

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
          if (saved.session) {
            setSession(saved.session.role === 'admin' ? { ...saved.session, role: 'iyer' } : saved.session);
          }
          if (Array.isArray(saved.cart)) setCart(saved.cart);
          if (Array.isArray(saved.orders)) setOrders(saved.orders);
          if (Array.isArray(saved.hiddenProducts)) setHiddenProducts(saved.hiddenProducts);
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
    AsyncStorage.setItem(
      KEY,
      JSON.stringify({ language, cityId, profile, bookings, session, cart, orders, hiddenProducts }),
    ).catch(() => {});
  }, [ready, language, cityId, profile, bookings, session, cart, orders, hiddenProducts]);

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
      session,
      loginUser: ({ name, phone }) => {
        const next = { role: 'user', name: name.trim(), phone };
        setSession(next);
        setProfile((current) => ({ ...current, name: next.name, phone }));
      },
      loginIyer: ({ phone, password }) => {
        const digits = phone.replace(/\D/g, '');
        if (digits !== IYER_PHONE || password !== IYER_PASSWORD) return false;
        setSession({ role: 'iyer', name: 'சோ. ராமநாதன் ஐயர்', phone: digits });
        return true;
      },
      logout: () => setSession(null),
      cart,
      cartCount: cart.reduce((sum, item) => sum + item.qty, 0),
      addToCart: (productId) =>
        setCart((list) => {
          const found = list.find((item) => item.productId === productId);
          if (found) return list.map((item) => (item.productId === productId ? { ...item, qty: item.qty + 1 } : item));
          return [...list, { productId, qty: 1 }];
        }),
      setQty: (productId, qty) =>
        setCart((list) =>
          qty <= 0 ? list.filter((item) => item.productId !== productId) : list.map((item) => (item.productId === productId ? { ...item, qty } : item)),
        ),
      clearCart: () => setCart([]),
      orders,
      placeOrder: (order) => setOrders((list) => [order, ...list]),
      updateOrder: (id, status) => setOrders((list) => list.map((item) => (item.id === id ? { ...item, status } : item))),
      hiddenProducts,
      menuOpen,
      setMenuOpen,
      toggleProduct: (id) =>
        setHiddenProducts((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id])),
      t: (key) => strings[language]?.[key] ?? strings.en[key] ?? key,
    }),
    [ready, language, cityId, profile, bookings, session, cart, orders, hiddenProducts, menuOpen],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used within AppProvider');
  return value;
}

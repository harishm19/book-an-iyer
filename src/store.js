import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { strings } from './i18n';
import { readCurrentCity } from './location';
import { iyers as sampleIyers } from './data';
import { products as baseProducts } from './products';

const KEY = 'book-an-iyer-v1';
const AppContext = createContext(null);

const emptyProfile = { name: '', phone: '', email: '', address: '', gothram: '', nakshatram: '' };
export const IYER_PHONE = '9840090000';
export const IYER_PASSWORD = 'iyer123';
export const ADMIN_EMAIL = 'admin@bolumalaitemple.com';
export const ADMIN_PASSWORD = 'admin123';

const SEED_IYER = {
  id: 'ramanathan-login',
  name: 'சோ. ராமநாதன் ஐயர்',
  phone: IYER_PHONE,
  password: IYER_PASSWORD,
  iyerId: 'ramanathan',
  status: 'approved',
};

function profileFromAccount(account) {
  const cityId = account.cityId || '';
  return {
    id: account.iyerId || account.id,
    name: account.name,
    nameEn: account.nameEn || account.name,
    initial: (account.name || 'ஐ').trim().slice(0, 1),
    tradition: { ta: account.tradition || '', en: account.traditionEn || account.tradition || '' },
    area: { ta: account.area || '', en: account.areaEn || account.area || '' },
    cities: cityId ? [cityId] : [],
    servesVirtual: !!account.servesVirtual,
    years: Number(account.years) || 0,
    rating: Number(account.rating) || 0,
    ratingCount: Number(account.ratingCount) || 0,
    languages: { ta: account.languages || '', en: account.languagesEn || account.languages || '' },
    ceremonies: Array.isArray(account.ceremonies) && account.ceremonies.length ? account.ceremonies : ['ganapathi-homam'],
    about: { ta: account.about || '', en: account.aboutEn || account.about || '' },
    registered: true,
    active: account.active !== false,
  };
}

function buildIyers(accounts, flags, activeOnly) {
  const sampleIds = new Set(sampleIyers.map((item) => item.id));
  const sample = sampleIyers
    .filter((item) => !activeOnly || flags[item.id] !== false)
    .map((item) => ({ ...item, active: flags[item.id] !== false, ratingCount: item.ratingCount || 0 }));
  const added = accounts
    .filter((account) => account.status === 'approved' && account.iyerId && !sampleIds.has(account.iyerId))
    .filter((account) => !activeOnly || account.active !== false)
    .map(profileFromAccount);
  return [...sample, ...added];
}

function withSeedIyer(list) {
  const accounts = Array.isArray(list) ? list : [];
  if (accounts.some((item) => item.phone === IYER_PHONE)) return accounts;
  return [SEED_IYER, ...accounts];
}

function buildCatalog(extras, edits, hidden) {
  const rows = [...baseProducts.map((item) => ({ ...item, stock: 20, image: null })), ...extras];
  return rows.map((item) => {
    const edit = edits[item.id] || {};
    return {
      ...item,
      ...edit,
      detail: edit.detail ? { ...(item.detail || {}), ...edit.detail } : item.detail,
      blurb: edit.blurb ? { ...(item.blurb || {}), ...edit.blurb } : item.blurb,
      unit: item.unit || { ta: 'ஒன்று', en: 'One' },
      mrp: edit.mrp ?? item.mrp ?? edit.price ?? item.price,
      stock: edit.stock ?? item.stock ?? 20,
      image: edit.image ?? item.image ?? null,
      hidden: hidden.includes(item.id),
    };
  });
}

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
  const [iyerAccounts, setIyerAccounts] = useState([SEED_IYER]);
  const [iyerFlags, setIyerFlags] = useState({});
  const [productExtras, setProductExtras] = useState([]);
  const [productEdits, setProductEdits] = useState({});
  const [payments, setPayments] = useState([]);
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
            const next = saved.session;
            if (next.role === 'iyer' && !next.iyerId) setSession({ ...next, iyerId: 'ramanathan' });
            else if (next.role === 'admin' && !next.email) setSession({ ...next, role: 'iyer', iyerId: 'ramanathan' });
            else setSession(next);
          }
          if (Array.isArray(saved.cart)) setCart(saved.cart);
          if (Array.isArray(saved.orders)) setOrders(saved.orders);
          if (Array.isArray(saved.hiddenProducts)) setHiddenProducts(saved.hiddenProducts);
          setIyerAccounts(withSeedIyer(saved.iyerAccounts));
          if (saved.iyerFlags && typeof saved.iyerFlags === 'object') setIyerFlags(saved.iyerFlags);
          if (Array.isArray(saved.productExtras)) setProductExtras(saved.productExtras);
          if (saved.productEdits && typeof saved.productEdits === 'object') setProductEdits(saved.productEdits);
          if (Array.isArray(saved.payments)) setPayments(saved.payments);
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
      JSON.stringify({
        language,
        cityId,
        profile,
        bookings,
        session,
        cart,
        orders,
        hiddenProducts,
        iyerAccounts,
        iyerFlags,
        productExtras,
        productEdits,
        payments,
      }),
    ).catch(() => {});
  }, [ready, language, cityId, profile, bookings, session, cart, orders, hiddenProducts, iyerAccounts, iyerFlags, productExtras, productEdits, payments]);

  useEffect(() => {
    if (!ready) return;
    let active = true;
    readCurrentCity()
      .then((id) => {
        if (active && id) setCityId(id);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [ready]);

  const directory = useMemo(() => buildIyers(iyerAccounts, iyerFlags, true), [iyerAccounts, iyerFlags]);
  const allIyers = useMemo(() => buildIyers(iyerAccounts, iyerFlags, false), [iyerAccounts, iyerFlags]);

  const catalog = useMemo(
    () => buildCatalog(productExtras, productEdits, hiddenProducts),
    [productExtras, productEdits, hiddenProducts],
  );

  const value = useMemo(
    () => ({
      ready,
      language,
      setLanguage,
      cityId,
      setCityId,
      refreshLocation: async () => {
        try {
          const id = await readCurrentCity();
          if (id) setCityId(id);
          return id;
        } catch {
          return null;
        }
      },
      profile,
      updateProfile: (patch) => setProfile((current) => ({ ...current, ...patch })),
      bookings,
      addBooking: (booking) => {
        const next = { status: 'requested', messages: [], ...booking };
        setBookings((list) => [next, ...list]);
        setPayments((list) => [
          {
            id: `PAY${next.id}`,
            kind: 'booking',
            ref: next.id,
            name: next.name,
            amount: next.total,
            method: booking.paymentMethod || 'to collect',
            status: booking.paymentStatus || 'pending',
            at: new Date().toISOString(),
          },
          ...list,
        ]);
      },
      updateBooking: (id, patch) =>
        setBookings((list) => list.map((item) => (item.id === id ? { ...item, ...patch } : item))),
      addBookingMessage: (id, message) =>
        setBookings((list) =>
          list.map((item) =>
            item.id === id ? { ...item, messages: [...(item.messages || []), { id: `M${Date.now()}`, ...message }] } : item,
          ),
        ),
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
        const account = iyerAccounts.find((item) => item.phone === digits && item.password === password);
        if (!account) return false;
        if (account.status !== 'approved') return account.status;
        if (account.active === false || (account.iyerId && iyerFlags[account.iyerId] === false)) return 'inactive';
        setSession({ role: 'iyer', name: account.name, phone: digits, iyerId: account.iyerId || account.id });
        return true;
      },
      registerIyer: (draft) => {
        const digits = String(draft.phone || '').replace(/\D/g, '');
        if (iyerAccounts.some((item) => item.phone === digits)) return 'exists';
        const id = `IY${Date.now().toString().slice(-8)}`;
        setIyerAccounts((list) => [
          {
            ...draft,
            id,
            iyerId: id,
            name: draft.name.trim(),
            nameEn: (draft.nameEn || draft.name).trim(),
            phone: digits,
            password: draft.password,
            rating: Number(draft.rating) || 0,
            years: Number(draft.years) || 0,
            status: 'pending',
            active: true,
          },
          ...list,
        ]);
        return true;
      },
      setIyerAccess: (id, status) =>
        setIyerAccounts((list) =>
          list.map((item) =>
            item.id === id ? { ...item, status, active: status === 'approved', iyerId: item.iyerId || item.id } : item,
          ),
        ),
      setIyerActive: (id, active) => {
        setIyerFlags((flags) => ({ ...flags, [id]: active }));
        setIyerAccounts((list) => list.map((item) => (item.id === id || item.iyerId === id ? { ...item, active } : item)));
      },
      iyerAccounts,
      iyerFlags,
      directory,
      allIyers,
      loginAdmin: ({ email, password }) => {
        if (email.trim().toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) return false;
        setSession({ role: 'admin', name: 'Admin', email: ADMIN_EMAIL });
        return true;
      },
      logout: () => setSession(null),
      cart,
      cartCount: cart.reduce((sum, item) => sum + item.qty, 0),
      addToCart: (productId) =>
        setCart((list) => {
          const product = catalog.find((item) => item.id === productId);
          const found = list.find((item) => item.productId === productId);
          const nextQty = (found?.qty || 0) + 1;
          if (product && nextQty > (product.stock ?? 0)) return list;
          if (found) return list.map((item) => (item.productId === productId ? { ...item, qty: nextQty } : item));
          return [...list, { productId, qty: 1 }];
        }),
      setQty: (productId, qty) =>
        setCart((list) =>
          qty <= 0 ? list.filter((item) => item.productId !== productId) : list.map((item) => (item.productId === productId ? { ...item, qty } : item)),
        ),
      clearCart: () => setCart([]),
      orders,
      placeOrder: (order) => {
        setOrders((list) => [order, ...list]);
        setPayments((list) => [
          {
            id: `PAY${order.id}`,
            kind: 'order',
            ref: order.id,
            name: order.name,
            amount: order.total,
            method: 'to collect',
            status: 'pending',
            at: new Date().toISOString(),
          },
          ...list,
        ]);
        setProductEdits((edits) => {
          const next = { ...edits };
          order.items.forEach((item) => {
            const product = catalog.find((row) => row.id === item.productId);
            const stock = Math.max(0, (product?.stock ?? 0) - item.qty);
            next[item.productId] = { ...next[item.productId], stock };
          });
          return next;
        });
      },
      updateOrder: (id, status) => setOrders((list) => list.map((item) => (item.id === id ? { ...item, status } : item))),
      payments,
      setPaymentStatus: (id, status) => setPayments((list) => list.map((item) => (item.id === id ? { ...item, status } : item))),
      catalog,
      saveProduct: (draft) => {
        const base = baseProducts.some((item) => item.id === draft.id);
        if (base) {
          setProductEdits((edits) => ({ ...edits, [draft.id]: { ...edits[draft.id], ...draft } }));
          return;
        }
        setProductExtras((list) => [draft, ...list.filter((item) => item.id !== draft.id)]);
        setProductEdits((edits) => ({ ...edits, [draft.id]: { ...edits[draft.id], ...draft } }));
      },
      adjustStock: (id, delta) =>
        setProductEdits((edits) => {
          const product = catalog.find((item) => item.id === id);
          const stock = Math.max(0, (product?.stock ?? 0) + delta);
          return { ...edits, [id]: { ...edits[id], stock } };
        }),
      hiddenProducts,
      menuOpen,
      setMenuOpen,
      toggleProduct: (id) =>
        setHiddenProducts((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id])),
      t: (key) => strings[language]?.[key] ?? strings.en[key] ?? key,
    }),
    [ready, language, cityId, profile, bookings, session, cart, orders, hiddenProducts, menuOpen, iyerAccounts, iyerFlags, directory, allIyers, catalog, payments],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used within AppProvider');
  return value;
}

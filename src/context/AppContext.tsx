import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { AppRoute, BookingRecord, UserProfile } from '../types';
import { INITIAL_BOOKINGS } from '../data/content';

type Theme = 'light' | 'dark';
type Lang = 'en' | 'ar';
type Currency = 'AED' | 'USD';

interface AppContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  toggleLang: () => void;
  currency: Currency;
  toggleCurrency: () => void;
  formatPrice: (aed: number) => string;
  cursorMode: 'view' | null;
  setCursorMode: (mode: 'view' | null) => void;
  videoModalOpen: boolean;
  setVideoModalOpen: (open: boolean) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  user: UserProfile | null;
  login: (profile: UserProfile) => void;
  logout: () => void;
  bookings: BookingRecord[];
  addBooking: (booking: BookingRecord) => void;
  cancelBooking: (reference: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const AED_TO_USD = 3.6725;

function parseHashToRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === '/') return { page: 'home' };
  const parts = cleaned.split('/');
  const head = parts[0];

  switch (head) {
    case 'fleet':
      if (parts[1]) return { page: 'vehicle', id: decodeURIComponent(parts[1]) };
      return { page: 'fleet' };
    case 'services':
      return { page: 'services' };
    case 'booking':
      return { page: 'booking' };
    case 'features':
      return { page: 'features' };
    case 'about':
      return { page: 'about' };
    case 'blog':
      return { page: 'blog' };
    case 'contact':
      return { page: 'contact' };
    case 'account':
      return { page: 'account' };
    default:
      return { page: '404' };
  }
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'fleet':
      return '#/fleet';
    case 'vehicle':
      return `#/fleet/${encodeURIComponent(route.id)}`;
    case 'services':
      return '#/services';
    case 'booking':
      return '#/booking';
    case 'features':
      return '#/features';
    case 'about':
      return '#/about';
    case 'blog':
      return '#/blog';
    case 'contact':
      return '#/contact';
    case 'account':
      return '#/account';
    case '404':
      return '#/404';
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseHashToRoute(window.location.hash) : { page: 'home' }
  );

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('harmony_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = localStorage.getItem('harmony_lang');
    return saved === 'ar' ? 'ar' : 'en';
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    if (typeof window === 'undefined') return 'AED';
    const saved = localStorage.getItem('harmony_currency');
    return saved === 'USD' ? 'USD' : 'AED';
  });

  const [cursorMode, setCursorMode] = useState<'view' | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem('harmony_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    if (typeof window === 'undefined') return INITIAL_BOOKINGS;
    try {
      const saved = localStorage.getItem('harmony_bookings');
      return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
    } catch {
      return INITIAL_BOOKINGS;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('harmony_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    localStorage.setItem('harmony_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('harmony_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('harmony_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      setCursorMode(null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    setCursorMode(null);
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrency((prev) => (prev === 'AED' ? 'USD' : 'AED'));
  }, []);

  const formatPrice = useCallback(
    (aed: number) => {
      if (currency === 'USD') {
        const usd = Math.round(aed / AED_TO_USD);
        return `USD ${usd.toLocaleString()}`;
      }
      return `AED ${aed.toLocaleString()}`;
    },
    [currency]
  );

  const login = useCallback((profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem('harmony_user', JSON.stringify(profile));
    setAuthModalOpen(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('harmony_user');
  }, []);

  const addBooking = useCallback((booking: BookingRecord) => {
    setBookings((prev) => [booking, ...prev]);
  }, []);

  const cancelBooking = useCallback((reference: string) => {
    setBookings((prev) => prev.filter((b) => b.reference !== reference));
  }, []);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        theme,
        toggleTheme,
        lang,
        toggleLang,
        currency,
        toggleCurrency,
        formatPrice,
        cursorMode,
        setCursorMode,
        videoModalOpen,
        setVideoModalOpen,
        authModalOpen,
        setAuthModalOpen,
        user,
        login,
        logout,
        bookings,
        addBooking,
        cancelBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

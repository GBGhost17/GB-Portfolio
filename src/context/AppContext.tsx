import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, ViewMode } from '@/types/portfolio';
import { TRANSLATIONS } from '@/locales/translations';

const MOBILE_QUERY = '(max-width: 767px)';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isMobile: boolean;
  t: (typeof TRANSLATIONS)['en'];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio_lang');
    return saved === 'vi' || saved === 'en' ? saved : 'en';
  });

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(MOBILE_QUERY).matches;
  });

  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    if (typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches) {
      return 'gui';
    }
    const saved = localStorage.getItem('portfolio_view_mode');
    return saved === 'gui' || saved === 'cli' ? saved : 'cli';
  });

  // Lắng nghe thay đổi kích thước màn hình (resize / xoay ngang điện thoại)
  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);

    const handleViewportChange = (e: MediaQueryListEvent | MediaQueryList) => {
      const mobile = e.matches;
      setIsMobile(mobile);
      if (mobile) {
        setViewModeState('gui');
      }
    };

    handleViewportChange(mediaQuery);
    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  // Chỉ lưu preference vào localStorage khi đang ở màn hình Desktop/Tablet
  useEffect(() => {
    if (!isMobile) {
      localStorage.setItem('portfolio_view_mode', viewMode);
    }
  }, [viewMode, isMobile]);

  const setViewMode = (mode: ViewMode) => {
    if (isMobile && mode === 'cli') return;
    setViewModeState(mode);
  };

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'vi' : 'en'));

  const effectiveViewMode: ViewMode = isMobile ? 'gui' : viewMode;

  const value: AppContextValue = {
    lang,
    setLang,
    toggleLang,
    viewMode: effectiveViewMode,
    setViewMode,
    isMobile,
    t: TRANSLATIONS[lang],
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
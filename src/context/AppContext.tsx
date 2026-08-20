import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeProvider, useTheme, ThemeMode } from './ThemeContext';
import { LanguageProvider, useLanguage, Language } from './LanguageContext';

export { useTheme, useLanguage };
export type { ThemeMode, Language };

export type PageId = 'home' | 'menu' | 'gaming' | 'contact';
export type ModalType = 'table' | 'gaming' | 'birthday' | null;

export interface AppStateContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  isRTL: boolean;
  isDark: boolean;
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  activeModal: ModalType;
  modalInitialData: any;
  openModal: (type: 'table' | 'gaming' | 'birthday', data?: any) => void;
  closeModal: () => void;
  navigateTo: (page: PageId, hash?: string) => void;
}

const NavigationContext = createContext<{
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  activeModal: ModalType;
  modalInitialData: any;
  openModal: (type: 'table' | 'gaming' | 'birthday', data?: any) => void;
  closeModal: () => void;
  navigateTo: (page: PageId, hash?: string) => void;
} | null>(null);

export const AppNavProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [modalInitialData, setModalInitialData] = useState<any>(null);

  // Read URL hash on load
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'menu') setActivePage('menu');
      else if (hash === 'gaming' || hash === 'events') setActivePage('gaming');
      else if (hash === 'contact' || hash === 'visit') setActivePage('contact');
      else if (hash === 'home' || hash === '') setActivePage('home');
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openModal = (type: 'table' | 'gaming' | 'birthday', data?: any) => {
    setModalInitialData(data || null);
    setActiveModal(type);
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalInitialData(null);
  };

  const navigateTo = (page: PageId, hash?: string) => {
    setActivePage(page);
    window.location.hash = hash ? hash : page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <NavigationContext.Provider
      value={{
        activePage,
        setActivePage,
        activeModal,
        modalInitialData,
        openModal,
        closeModal,
        navigateTo,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useApp = (): AppStateContextValue => {
  const { lang, setLang, toggleLang, isRTL } = useLanguage();
  const { theme, setTheme, toggleTheme, isDark } = useTheme();
  const nav = useContext(NavigationContext);

  if (!nav) {
    throw new Error('useApp must be used within AppProvider');
  }

  return {
    lang,
    setLang,
    toggleLang,
    theme,
    setTheme,
    toggleTheme,
    isRTL,
    isDark,
    ...nav,
  };
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppNavProvider>
          {children}
        </AppNavProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

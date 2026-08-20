import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { VENUE_INFO } from '../data/restaurantData';
import { 
  Gamepad2, 
  UtensilsCrossed, 
  Calendar, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Menu as MenuIcon, 
  X, 
  Sun, 
  Moon, 
  Globe,
  Sparkles,
  TreePine
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    lang, 
    toggleLang, 
    theme, 
    toggleTheme, 
    activePage, 
    navigateTo, 
    openModal 
  } = useApp();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (pageId: 'home' | 'menu' | 'gaming' | 'contact') => {
    navigateTo(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-[#0B170E]/95 backdrop-blur-md shadow-lg border-b border-[#D6E4D9] dark:border-[#1E3A26]/80 py-2.5 sm:py-3'
          : 'bg-gradient-to-b from-white/90 via-white/50 to-transparent dark:from-[#0B170E]/90 dark:via-[#0B170E]/60 dark:to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            id="nav-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 sm:gap-3 text-start group cursor-pointer"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#10B981] to-[#1E4620] p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center text-white relative overflow-hidden">
              <div className="w-full h-full bg-[#0D1F12] rounded-[10px] flex items-center justify-center relative">
                <TreePine className="w-5 h-5 text-[#10B981] absolute -bottom-1 -left-1 opacity-60" />
                <Gamepad2 className="w-5 h-5 text-[#34D399] relative z-10" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-black text-lg sm:text-xl tracking-tight text-[#132E17] dark:text-white group-hover:text-[#10B981] transition-colors">
                  {t.brand}
                </span>
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold text-[#059669] dark:text-[#10B981] bg-[#E6F8F0] dark:bg-[#10B981]/15 px-2 py-0.5 rounded-full border border-[#059669]/30 dark:border-[#10B981]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span>{t.locationBadge}</span>
                </span>
              </div>
              <p className="text-[11px] text-[#059669] dark:text-[#A7F3D0] uppercase tracking-wider font-semibold">
                {t.tagline}
              </p>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#EAF2EC]/90 dark:bg-[#112417]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#D1E2D5] dark:border-[#1E3A26] shadow-sm">
            <button
              id="nav-link-home"
              onClick={() => handleNavClick('home')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activePage === 'home'
                  ? 'bg-[#10B981] text-[#0D1F12] shadow-sm'
                  : 'text-[#374151] dark:text-[#E2E8F0] hover:text-[#132E17] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {t.home}
            </button>
            <button
              id="nav-link-menu"
              onClick={() => handleNavClick('menu')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activePage === 'menu'
                  ? 'bg-[#10B981] text-[#0D1F12] shadow-sm'
                  : 'text-[#374151] dark:text-[#E2E8F0] hover:text-[#132E17] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {t.menu}
            </button>
            <button
              id="nav-link-gaming"
              onClick={() => handleNavClick('gaming')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activePage === 'gaming'
                  ? 'bg-[#10B981] text-[#0D1F12] shadow-sm'
                  : 'text-[#374151] dark:text-[#E2E8F0] hover:text-[#132E17] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {t.gaming}
            </button>
            <button
              id="nav-link-contact"
              onClick={() => handleNavClick('contact')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activePage === 'contact'
                  ? 'bg-[#10B981] text-[#0D1F12] shadow-sm'
                  : 'text-[#374151] dark:text-[#E2E8F0] hover:text-[#132E17] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {t.contact}
            </button>
          </nav>

          {/* Desktop Right CTAs & Controls */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Lang & Theme */}
            <div className="flex items-center gap-1 bg-[#EAF2EC]/90 dark:bg-[#112417]/80 p-1 rounded-full border border-[#D1E2D5] dark:border-[#1E3A26]">
              <button
                id="navbar-lang-toggle"
                onClick={toggleLang}
                className="px-2.5 py-1.5 rounded-full text-xs font-bold text-[#059669] dark:text-[#A7F3D0] hover:bg-[#D6E8D9] dark:hover:bg-[#1E3A26] transition-colors flex items-center gap-1 cursor-pointer"
                title="Toggle Language (EN/AR)"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
              </button>
              <button
                id="navbar-theme-toggle"
                onClick={toggleTheme}
                className="p-1.5 rounded-full text-[#059669] dark:text-[#A7F3D0] hover:bg-[#D6E8D9] dark:hover:bg-[#1E3A26] transition-colors cursor-pointer"
                title="Toggle Light/Dark Theme"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#F59E0B]" /> : <Moon className="w-3.5 h-3.5 text-[#132E17]" />}
              </button>
            </div>

            {/* Quick Actions */}
            <button
              id="navbar-gaming-btn"
              onClick={() => openModal('gaming')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EAF2EC] dark:bg-[#112417] hover:bg-[#D6E8D9] dark:hover:bg-[#183321] text-[#059669] dark:text-[#10B981] border border-[#059669]/40 dark:border-[#10B981]/40 text-xs font-bold transition-all duration-200 cursor-pointer hover:border-[#10B981]"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>{t.bookGaming}</span>
            </button>

            <button
              id="navbar-reserve-btn"
              onClick={() => openModal('table')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#34D399] hover:to-[#10B981] text-[#0B170E] font-extrabold text-xs shadow-md hover:shadow-[#10B981]/25 transition-all duration-200 cursor-pointer"
            >
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>{t.reserveTable}</span>
            </button>
          </div>

          {/* Mobile Right Icons (Lang, Theme, Menu Button) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="mobile-lang-btn"
              onClick={toggleLang}
              className="p-2 rounded-lg bg-[#EAF2EC] dark:bg-[#112417] text-[#059669] dark:text-[#10B981] border border-[#D1E2D5] dark:border-[#1E3A26] text-xs font-bold"
              aria-label="Language Toggle"
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>
            <button
              id="mobile-theme-btn"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-[#EAF2EC] dark:bg-[#112417] text-[#059669] dark:text-[#10B981] border border-[#D1E2D5] dark:border-[#1E3A26]"
              aria-label="Theme Toggle"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#F59E0B]" /> : <Moon className="w-4 h-4 text-[#132E17]" />}
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#10B981] text-[#0D1F12] font-bold"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/98 dark:bg-[#0B170E]/98 border-b border-[#D6E4D9] dark:border-[#1E3A26] px-4 pt-3 pb-6 space-y-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="p-3 bg-[#F4F7F4] dark:bg-[#112417] rounded-xl border border-[#D6E4D9] dark:border-[#1E3A26] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#132E17] dark:text-[#A7F3D0]">
                <MapPin className="w-4 h-4 text-[#10B981]" />
                <span>{VENUE_INFO.address}, {VENUE_INFO.district}</span>
              </div>
              <a
                href={`tel:${VENUE_INFO.phoneRaw}`}
                className="text-xs font-bold text-[#059669] dark:text-[#10B981] flex items-center gap-1 bg-[#10B981]/15 px-2.5 py-1 rounded-md"
              >
                <Phone className="w-3 h-3" />
                <span>Call</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                id="mobile-drawer-home"
                onClick={() => handleNavClick('home')}
                className={`p-3 rounded-xl text-start text-xs font-bold transition-all ${
                  activePage === 'home'
                    ? 'bg-[#10B981] text-[#0D1F12]'
                    : 'bg-[#F4F7F4] text-[#132E17] border border-[#D6E4D9] dark:bg-[#112417] dark:text-white dark:border-transparent'
                }`}
              >
                🏠 {t.home}
              </button>
              <button
                id="mobile-drawer-menu"
                onClick={() => handleNavClick('menu')}
                className={`p-3 rounded-xl text-start text-xs font-bold transition-all ${
                  activePage === 'menu'
                    ? 'bg-[#10B981] text-[#0D1F12]'
                    : 'bg-[#F4F7F4] text-[#132E17] border border-[#D6E4D9] dark:bg-[#112417] dark:text-white dark:border-transparent'
                }`}
              >
                🍕 {t.menu}
              </button>
              <button
                id="mobile-drawer-gaming"
                onClick={() => handleNavClick('gaming')}
                className={`p-3 rounded-xl text-start text-xs font-bold transition-all ${
                  activePage === 'gaming'
                    ? 'bg-[#10B981] text-[#0D1F12]'
                    : 'bg-[#F4F7F4] text-[#132E17] border border-[#D6E4D9] dark:bg-[#112417] dark:text-white dark:border-transparent'
                }`}
              >
                🎮 {t.gaming}
              </button>
              <button
                id="mobile-drawer-contact"
                onClick={() => handleNavClick('contact')}
                className={`p-3 rounded-xl text-start text-xs font-bold transition-all ${
                  activePage === 'contact'
                    ? 'bg-[#10B981] text-[#0D1F12]'
                    : 'bg-[#F4F7F4] text-[#132E17] border border-[#D6E4D9] dark:bg-[#112417] dark:text-white dark:border-transparent'
                }`}
              >
                📍 {t.contact}
              </button>
            </div>

            {/* Direct Booking Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openModal('table');
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#10B981] text-[#0D1F12] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>{t.reserveTable}</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openModal('gaming');
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] text-[#059669] dark:text-[#34D399] border border-[#059669]/40 dark:border-[#10B981]/50 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>{t.bookGaming}</span>
              </button>

              <a
                href={VENUE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{t.whatsapp}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );

};

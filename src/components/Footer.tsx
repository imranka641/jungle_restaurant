import React from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { VENUE_INFO } from '../data/restaurantData';
import { 
  Gamepad2, 
  TreePine, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  Instagram, 
  Facebook, 
  Heart,
  Navigation
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { lang, navigateTo, openModal } = useApp();
  const t = TRANSLATIONS[lang].footer;
  const tNav = TRANSLATIONS[lang].nav;

  return (
    <footer id="main-footer" className="bg-[#070F09] border-t border-[#1E3A26] text-[#CBD5E1] pt-16 pb-24 sm:pb-16 relative overflow-hidden">
      
      {/* Decorative foliage glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#10B981]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#1E3A26]/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10B981] to-[#1E4620] p-0.5 flex items-center justify-center text-white">
                <div className="w-full h-full bg-[#0D1F12] rounded-[10px] flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5 text-[#34D399]" />
                </div>
              </div>
              <div>
                <span className="font-heading font-black text-xl text-white tracking-tight">
                  {tNav.brand}
                </span>
                <p className="text-[11px] text-[#10B981] font-bold uppercase tracking-wider">
                  {tNav.tagline}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              {t.tagline}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#112417] hover:bg-[#183321] text-[#10B981] flex items-center justify-center border border-[#1E3A26] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#112417] hover:bg-[#183321] text-[#10B981] flex items-center justify-center border border-[#1E3A26] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={VENUE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => navigateTo('home')}
                  className="text-[#94A3B8] hover:text-[#10B981] transition-colors cursor-pointer"
                >
                  {tNav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('menu')}
                  className="text-[#94A3B8] hover:text-[#10B981] transition-colors cursor-pointer"
                >
                  {tNav.menu}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('gaming')}
                  className="text-[#94A3B8] hover:text-[#10B981] transition-colors cursor-pointer"
                >
                  {tNav.gaming}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="text-[#94A3B8] hover:text-[#10B981] transition-colors cursor-pointer"
                >
                  {tNav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Experience Bookings */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              {t.experience}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => openModal('table')}
                  className="text-[#94A3B8] hover:text-[#10B981] transition-colors cursor-pointer text-start"
                >
                  🍽️ {tNav.reserveTable}
                </button>
              </li>
              <li>
                <button
                  onClick={() => openModal('gaming')}
                  className="text-[#94A3B8] hover:text-[#10B981] transition-colors cursor-pointer text-start"
                >
                  🎮 {tNav.bookGaming}
                </button>
              </li>
              <li>
                <button
                  onClick={() => openModal('birthday')}
                  className="text-[#94A3B8] hover:text-[#10B981] transition-colors cursor-pointer text-start"
                >
                  🎂 {tNav.planBirthday}
                </button>
              </li>
              <li>
                <a
                  href={VENUE_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#10B981] transition-colors inline-flex items-center gap-1"
                >
                  <Navigation className="w-3 h-3 text-[#10B981]" />
                  <span>Google Maps Directions</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              {t.contactInfo}
            </h4>
            <div className="space-y-2 text-xs text-[#94A3B8]">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                <span>{VENUE_INFO.address}, {VENUE_INFO.district}, Cairo</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                <span>Sat-Thu: 9AM-1AM | Fri: 12PM-1AM</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                <a href={`tel:${VENUE_INFO.phoneRaw}`} className="hover:text-white">
                  {VENUE_INFO.phone}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                <a href={VENUE_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {VENUE_INFO.whatsapp}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>{t.rights}</p>
          <p className="flex items-center gap-1 text-[#94A3B8]">
            <span>{t.craftedWith}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

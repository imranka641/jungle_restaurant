import React from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { VENUE_INFO } from '../data/restaurantData';
import { 
  MessageCircle, 
  Gamepad2, 
  UtensilsCrossed, 
  BookOpen, 
  Phone 
} from 'lucide-react';

export const MobileQuickBar: React.FC = () => {
  const { lang, openModal, navigateTo, activePage } = useApp();
  const t = TRANSLATIONS[lang].mobileBar;

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0B170E]/95 backdrop-blur-xl border-t border-[#D6E4D9] dark:border-[#1E3A26] px-2 py-1.5 shadow-2xl transition-colors duration-300">
      <div className="grid grid-cols-5 gap-1 text-center">
        
        {/* WhatsApp */}
        <a
          href={VENUE_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center p-1 rounded-xl text-[#25D366] hover:bg-[#EAF2EC] dark:hover:bg-[#112417] transition-colors"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="text-[10px] font-bold mt-0.5">{t.whatsApp}</span>
        </a>

        {/* Gaming */}
        <button
          onClick={() => navigateTo('gaming')}
          className={`flex flex-col items-center justify-center p-1 rounded-xl transition-colors ${
            activePage === 'gaming' ? 'text-[#059669] dark:text-[#10B981] font-bold' : 'text-[#4B5563] dark:text-[#CBD5E1]'
          }`}
        >
          <Gamepad2 className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">{t.bookGaming}</span>
        </button>

        {/* Reserve Table (Center Big Button) */}
        <button
          onClick={() => openModal('table')}
          className="flex flex-col items-center justify-center -mt-3 p-1.5 rounded-full bg-gradient-to-tr from-[#10B981] to-[#34D399] text-[#0B170E] shadow-lg shadow-[#10B981]/30 font-black"
        >
          <UtensilsCrossed className="w-5 h-5" />
          <span className="text-[9px] font-extrabold">{t.reserve}</span>
        </button>

        {/* Menu */}
        <button
          onClick={() => navigateTo('menu')}
          className={`flex flex-col items-center justify-center p-1 rounded-xl transition-colors ${
            activePage === 'menu' ? 'text-[#059669] dark:text-[#10B981] font-bold' : 'text-[#4B5563] dark:text-[#CBD5E1]'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">{t.menu}</span>
        </button>

        {/* Call */}
        <a
          href={`tel:${VENUE_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center p-1 rounded-xl text-[#059669] dark:text-[#A7F3D0] hover:bg-[#EAF2EC] dark:hover:bg-[#112417] transition-colors"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">{t.call}</span>
        </a>

      </div>
    </div>
  );

};

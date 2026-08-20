import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { VENUE_INFO } from '../data/restaurantData';
import { MessageCircle, X, UtensilsCrossed, Gamepad2, PartyPopper, HelpCircle } from 'lucide-react';

export const StickyWhatsApp: React.FC = () => {
  const { lang, openModal } = useApp();
  const [open, setOpen] = useState(false);

  const quickLinks = [
    {
      label: lang === 'ar' ? '🍽️ حجز طاولة طعام' : '🍽️ Book a Dining Table',
      action: () => {
        setOpen(false);
        openModal('table');
      },
    },
    {
      label: lang === 'ar' ? '🎮 حجز بلايستيشن 5' : '🎮 Reserve PS5 Station',
      action: () => {
        setOpen(false);
        openModal('gaming');
      },
    },
    {
      label: lang === 'ar' ? '🎂 تنظيم عيد ميلاد' : '🎂 Plan a Birthday Event',
      action: () => {
        setOpen(false);
        openModal('birthday');
      },
    },
    {
      label: lang === 'ar' ? '💬 محادثة مباشرة' : '💬 Direct WhatsApp Chat',
      action: () => {
        setOpen(false);
        window.open(VENUE_INFO.whatsappUrl, '_blank', 'noopener,noreferrer');
      },
    },
  ];

  return (
    <div className="fixed bottom-20 sm:bottom-8 right-4 sm:right-6 rtl:right-auto rtl:left-4 sm:rtl:left-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="mb-3 bg-white dark:bg-[#112417] p-4 rounded-3xl border border-[#A7F3D0] dark:border-[#10B981]/40 shadow-2xl w-64 space-y-2.5 backdrop-blur-xl transition-colors duration-300"
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#D6E4D9] dark:border-[#1E3A26]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#132E17] dark:text-white">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                <span>Jungle & Play WhatsApp</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-[#6B7280] dark:text-[#94A3B8] hover:text-[#132E17] dark:hover:text-white p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-[11px] text-[#059669] dark:text-[#A7F3D0]">
              {lang === 'ar' ? 'كيف يمكننا مساعدتك اليوم؟' : 'How can we help your squad today?'}
            </p>

            <div className="space-y-1.5">
              {quickLinks.map((item, idx) => (
                <button
                  key={idx}
                  onClick={item.action}
                  className="w-full text-start p-2 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] hover:bg-[#EAF2EC] dark:hover:bg-[#183321] text-xs font-semibold text-[#132E17] dark:text-white hover:text-[#059669] dark:hover:text-[#34D399] transition-colors border border-[#D6E4D9] dark:border-[#1E3A26] flex items-center justify-between cursor-pointer"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-2xl flex items-center justify-center transition-transform transform hover:scale-110 cursor-pointer relative"
        aria-label="WhatsApp Assistant"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#10B981] border-2 border-[#0B170E] animate-ping" />
        <MessageCircle className="w-7 h-7 fill-white" />
      </button>
    </div>
  );
};

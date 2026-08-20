import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { VENUE_INFO } from '../data/restaurantData';
import { 
  UtensilsCrossed, 
  Gamepad2, 
  PartyPopper, 
  BookOpen, 
  MessageCircle,
  ArrowRight
} from 'lucide-react';

export const QuickActions: React.FC = () => {
  const { lang, openModal, navigateTo } = useApp();
  const t = TRANSLATIONS[lang].quickActions;

  const actions = [
    {
      id: 'quick-reserve',
      icon: <UtensilsCrossed className="w-5 h-5 text-[#10B981]" />,
      title: t.reserveTitle,
      desc: t.reserveDesc,
      onClick: () => openModal('table'),
      bgGradient: 'hover:border-[#10B981]/80 hover:bg-[#112417]',
      badge: 'Tables',
    },
    {
      id: 'quick-gaming',
      icon: <Gamepad2 className="w-5 h-5 text-[#34D399]" />,
      title: t.gamingTitle,
      desc: t.gamingDesc,
      onClick: () => navigateTo('gaming'),
      bgGradient: 'hover:border-[#34D399]/80 hover:bg-[#112417]',
      badge: 'PS5 Lounge',
    },
    {
      id: 'quick-events',
      icon: <PartyPopper className="w-5 h-5 text-[#F59E0B]" />,
      title: t.eventsTitle,
      desc: t.eventsDesc,
      onClick: () => openModal('birthday'),
      bgGradient: 'hover:border-[#F59E0B]/80 hover:bg-[#112417]',
      badge: 'VIP Squad',
    },
    {
      id: 'quick-menu',
      icon: <BookOpen className="w-5 h-5 text-[#60A5FA]" />,
      title: t.menuTitle,
      desc: t.menuDesc,
      onClick: () => navigateTo('menu'),
      bgGradient: 'hover:border-[#60A5FA]/80 hover:bg-[#112417]',
      badge: 'Pizza & Drinks',
    },
    {
      id: 'quick-whatsapp',
      icon: <MessageCircle className="w-5 h-5 text-[#25D366]" />,
      title: t.whatsappTitle,
      desc: t.whatsappDesc,
      onClick: () => window.open(VENUE_INFO.whatsappUrl, '_blank', 'noopener,noreferrer'),
      bgGradient: 'hover:border-[#25D366]/80 hover:bg-[#112417]',
      badge: 'Live Chat',
    },
  ];

  return (
    <section id="quick-actions" className="relative z-20 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-white/95 dark:bg-[#112417]/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-3 sm:p-5 border border-[#D6E4D9] dark:border-[#1E3A26] shadow-xl dark:shadow-2xl dark:shadow-[#0B170E]/80 transition-colors duration-300">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {actions.map((act, index) => (
            <motion.button
              key={act.id}
              id={act.id}
              onClick={act.onClick}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`text-start p-4 rounded-xl sm:rounded-2xl bg-[#F4F7F4] dark:bg-[#0E1D13] border border-[#D6E4D9] dark:border-[#1E3A26]/80 transition-all duration-300 group cursor-pointer flex flex-col justify-between hover:bg-white dark:hover:bg-[#112417] hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="flex items-center justify-between mb-2 w-full">
                <div className="w-9 h-9 rounded-lg bg-[#EAF2EC] dark:bg-[#183321] border border-[#D1E2D5] dark:border-[#1E3A26] flex items-center justify-center group-hover:scale-110 transition-transform">
                  {act.icon}
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#EAF2EC] dark:bg-white/5 text-[#059669] dark:text-[#CBD5E1]">
                  {act.badge}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-heading font-extrabold text-[#132E17] dark:text-white group-hover:text-[#10B981] transition-colors flex items-center justify-between">
                  <span>{act.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-180 text-[#10B981]" />
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5 line-clamp-1">
                  {act.desc}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );

};

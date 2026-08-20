import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { MENU_ITEMS, VENUE_INFO } from '../data/restaurantData';
import { 
  Sparkles, 
  ArrowRight, 
  Flame, 
  Clock, 
  MessageCircle,
  Utensils
} from 'lucide-react';

export const FeaturedHighlights: React.FC = () => {
  const { lang, navigateTo } = useApp();
  const t = TRANSLATIONS[lang].featured;
  const tMenu = TRANSLATIONS[lang].menuPage;

  // Filter featured items: 1 breakfast, 1 pizza, 1 drink, 1 molten cake
  const featuredList = [
    MENU_ITEMS.find((i) => i.id === 'pizza-truffle-wild-mushroom') || MENU_ITEMS[3],
    MENU_ITEMS.find((i) => i.id === 'breakfast-jungle-deluxe') || MENU_ITEMS[0],
    MENU_ITEMS.find((i) => i.id === 'drink-tropical-jungle-mojito') || MENU_ITEMS[7],
    MENU_ITEMS.find((i) => i.id === 'molten-classic-dark-belgian') || MENU_ITEMS[11],
  ];

  return (
    <section id="featured-food" className="py-20 bg-[#F4F7F4] dark:bg-[#0B170E] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#10B981] bg-[#EAF2EC] dark:bg-[#112417] px-3.5 py-1 rounded-full border border-[#A7F3D0] dark:border-[#10B981]/30 mb-2">
              <Flame className="w-3.5 h-3.5 text-[#059669] dark:text-[#10B981]" />
              <span>{t.eyebrow}</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#132E17] dark:text-white tracking-tight">
              {t.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4B5563] dark:text-[#94A3B8] max-w-xl">
              {t.subtitle}
            </p>
          </div>

          <button
            onClick={() => navigateTo('menu')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] hover:bg-[#10B981] hover:text-[#0B170E] text-[#059669] dark:text-[#34D399] border border-[#059669]/30 dark:border-[#10B981]/40 font-bold text-xs uppercase tracking-wider transition-all duration-200 self-start md:self-auto cursor-pointer"
          >
            <span>{t.viewFullMenu}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>

        {/* 4 Large Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredList.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white dark:bg-[#112417] rounded-2xl overflow-hidden border border-[#D6E4D9] dark:border-[#1E3A26] hover:border-[#10B981]/60 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image Container */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#EAF2EC] dark:bg-[#0D1F12]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent dark:from-[#112417] dark:via-transparent dark:to-transparent" />
                  
                  {/* Category & Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    {item.badge && (
                      <span className="bg-[#10B981] text-[#0B170E] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {item.prepTime && (
                    <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-[#0B170E]/80 backdrop-blur-sm text-[#059669] dark:text-[#A7F3D0] text-[10px] font-semibold px-2 py-0.5 rounded flex items-center gap-1 border border-[#D6E4D9] dark:border-[#1E3A26]">
                      <Clock className="w-3 h-3 text-[#059669] dark:text-[#10B981]" />
                      <span>{item.prepTime}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#059669] dark:text-[#10B981] block">
                    {item.category.toUpperCase().replace('-', ' ')}
                  </span>
                  
                  <h3 className="font-heading text-lg font-bold text-[#132E17] dark:text-white group-hover:text-[#10B981] transition-colors leading-snug">
                    {lang === 'ar' ? item.arabicName : item.name}
                  </h3>

                  <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] leading-relaxed line-clamp-3">
                    {lang === 'ar' ? item.arabicDescription : item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="p-5 pt-0 mt-2 flex items-center justify-between border-t border-[#D6E4D9] dark:border-[#1E3A26]/50 pt-3">
                <span className="text-xs font-semibold text-[#4B5563] dark:text-[#CBD5E1]">
                  {tMenu.priceOnRequest}
                </span>

                <a
                  href={`https://wa.me/201115444657?text=${encodeURIComponent(
                    `Hello Jungle & Play! I want to order / inquire about: ${item.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#059669] dark:text-[#10B981] hover:text-[#047857] dark:hover:text-[#34D399] inline-flex items-center gap-1 bg-[#EAF2EC] dark:bg-[#183321] px-3 py-1.5 rounded-lg border border-[#059669]/30 dark:border-[#10B981]/30 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{lang === 'ar' ? 'طلب' : 'Order'}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );

};

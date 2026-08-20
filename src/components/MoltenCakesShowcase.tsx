import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { MENU_ITEMS, VENUE_INFO } from '../data/restaurantData';
import { 
  Sparkles, 
  Flame, 
  Clock, 
  MessageCircle, 
  ArrowRight,
  Heart,
  ChefHat
} from 'lucide-react';

export const MoltenCakesShowcase: React.FC = () => {
  const { lang, navigateTo } = useApp();
  const t = TRANSLATIONS[lang].moltenCakes;
  const moltenList = MENU_ITEMS.filter((item) => item.category === 'molten-cakes');
  const [selectedCake, setSelectedCake] = useState(moltenList[0]);

  return (
    <section id="molten-cakes" className="py-20 sm:py-28 bg-[#EBF3ED] dark:bg-[#112417] relative overflow-hidden transition-colors duration-300">
      {/* Background glow and decorative accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8B5A2B]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#10B981]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B45309] dark:text-[#D4A373] bg-[#FEF3C7] dark:bg-[#2C1808]/80 px-4 py-1.5 rounded-full border border-[#FDE68A] dark:border-[#8B5A2B]/40 mb-3 shadow-md">
            <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#132E17] dark:text-white tracking-tight leading-tight">
            {t.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#059669] dark:text-[#A7F3D0] bg-white/90 dark:bg-[#0B170E]/80 px-3.5 py-1.5 rounded-lg border border-[#D6E4D9] dark:border-[#1E3A26] shadow-sm">
            <Clock className="w-3.5 h-3.5 text-[#059669] dark:text-[#10B981]" />
            <span>{t.badge}</span>
          </div>
        </div>

        {/* Sensory Featured Showcase: Interactive Selector & Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Big Interactive Spotlight Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCake.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl overflow-hidden bg-white dark:bg-[#0B170E] border-2 border-[#D4A373]/60 dark:border-[#8B5A2B]/50 shadow-2xl group"
              >
                {/* Hero Dessert Image */}
                <div className="h-[340px] sm:h-[440px] w-full overflow-hidden relative">
                  <img
                    src={selectedCake.image}
                    alt={selectedCake.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Floating Tags */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-[#0B170E] text-xs font-black uppercase tracking-wider shadow-lg">
                      🔥 Molten Center
                    </span>
                    {selectedCake.badge && (
                      <span className="px-3 py-1 rounded-full bg-[#10B981] text-[#0B170E] text-xs font-black uppercase tracking-wider shadow-lg">
                        {selectedCake.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Details Overlay */}
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-heading text-2xl sm:text-3xl font-black text-[#132E17] dark:text-white">
                      {lang === 'ar' ? selectedCake.arabicName : selectedCake.name}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-[#374151] dark:text-[#CBD5E1] leading-relaxed">
                    {lang === 'ar' ? selectedCake.arabicDescription : selectedCake.description}
                  </p>

                  <div className="pt-3 border-t border-[#D6E4D9] dark:border-[#1E3A26] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                      <ChefHat className="w-4 h-4 text-[#D4A373]" />
                      <span>{lang === 'ar' ? 'يُقدم ساخناً مع آيس كريم فانيليا فرنسي' : 'Served oven-hot with French vanilla gelato'}</span>
                    </div>

                    <a
                      href={`https://wa.me/201115444657?text=${encodeURIComponent(
                        `Hello! I would love to order the ${selectedCake.name} at Jungle & Play Downtown Cairo.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>{t.ctaOrderLava}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: 4 Flavor Selector Buttons */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs uppercase font-bold tracking-widest text-[#059669] dark:text-[#10B981] mb-2">
              {lang === 'ar' ? 'اختر نكهتك المفضلة' : 'Select Your Molten Flavor'}
            </h3>

            <div className="space-y-3">
              {moltenList.map((cake) => {
                const isSelected = selectedCake.id === cake.id;
                return (
                  <button
                    key={cake.id}
                    onClick={() => setSelectedCake(cake)}
                    className={`w-full text-start p-4 rounded-2xl transition-all duration-300 border flex items-center gap-4 cursor-pointer shadow-sm ${
                      isSelected
                        ? 'bg-[#EAF2EC] dark:bg-[#183321] border-[#10B981] shadow-lg shadow-[#10B981]/20 scale-[1.02]'
                        : 'bg-white dark:bg-[#0E1D13] border-[#D6E4D9] dark:border-[#1E3A26] hover:border-[#10B981]/50 hover:bg-[#F4F7F4] dark:hover:bg-[#112417]'
                    }`}
                  >
                    <img
                      src={cake.image}
                      alt={cake.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#D6E4D9] dark:border-[#1E3A26]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-sm font-bold truncate ${isSelected ? 'text-[#059669] dark:text-[#10B981]' : 'text-[#132E17] dark:text-white'}`}>
                          {lang === 'ar' ? cake.arabicName : cake.name}
                        </h4>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] line-clamp-1 mt-0.5">
                        {lang === 'ar' ? cake.arabicDescription : cake.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Explore Button */}
            <div className="pt-3">
              <button
                onClick={() => navigateTo('menu')}
                className="w-full py-3.5 px-6 rounded-2xl bg-white dark:bg-[#0B170E] hover:bg-[#EAF2EC] dark:hover:bg-[#183321] text-[#059669] dark:text-[#34D399] border border-[#059669]/30 dark:border-[#10B981]/40 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <span>{t.ctaExploreDesserts}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );

};

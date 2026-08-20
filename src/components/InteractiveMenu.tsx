import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { MENU_ITEMS, VENUE_INFO } from '../data/restaurantData';
import { MenuCategory, MenuItem } from '../types';
import { 
  Search, 
  UtensilsCrossed, 
  Flame, 
  Clock, 
  MessageCircle, 
  Sparkles, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const InteractiveMenu: React.FC = () => {
  const { lang, openModal } = useApp();
  const t = TRANSLATIONS[lang].menuPage;
  
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { id: MenuCategory; label: string; icon: string }[] = [
    { id: 'all', label: t.allTab, icon: '✨' },
    { id: 'breakfast', label: t.breakfastTab, icon: '🍳' },
    { id: 'pizza', label: t.pizzaTab, icon: '🍕' },
    { id: 'beverages', label: t.beveragesTab, icon: '🍹' },
    { id: 'molten-cakes', label: t.moltenCakesTab, icon: '🍫' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === '' ||
        item.name.toLowerCase().includes(q) ||
        item.arabicName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.arabicDescription.toLowerCase().includes(q) ||
        (item.tags && item.tags.some((tag) => tag.toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="full-menu" className="py-16 sm:py-24 bg-[#F4F7F4] dark:bg-[#0B170E] min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#10B981] bg-[#EAF2EC] dark:bg-[#112417] px-4 py-1.5 rounded-full border border-[#A7F3D0] dark:border-[#10B981]/40 mb-3 shadow-md">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-black text-[#132E17] dark:text-white tracking-tight leading-tight">
            {t.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Live Menu Sync Notification */}
        <div className="mb-8 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7280] dark:text-[#94A3B8] shadow-sm">
          <div className="flex items-center gap-2 text-center sm:text-start">
            <Sparkles className="w-4 h-4 text-[#059669] dark:text-[#10B981] shrink-0" />
            <span>{t.syncNotice}</span>
          </div>
          <a
            href={VENUE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#059669] dark:text-[#10B981] hover:underline flex items-center gap-1 shrink-0"
          >
            <span>Ask for Today's Kitchen Specials</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="space-y-4 mb-10">
          
          {/* Search Input Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-[#9CA3AF] dark:text-[#94A3B8] absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-11 pr-4 rtl:pl-4 rtl:pr-11 py-3 rounded-2xl bg-white dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-sm placeholder-[#9CA3AF] dark:placeholder-[#64748B] focus:outline-none focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 rtl:right-auto rtl:left-3 top-1/2 -translate-y-1/2 text-xs text-[#6B7280] dark:text-[#94A3B8] hover:text-black dark:hover:text-white bg-[#EAF2EC] dark:bg-[#183321] px-2 py-0.5 rounded"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#10B981] text-[#0B170E] shadow-lg shadow-[#10B981]/25 scale-105'
                      : 'bg-white dark:bg-[#112417] text-[#132E17] dark:text-[#CBD5E1] hover:bg-[#EAF2EC] dark:hover:bg-[#183321] border border-[#D6E4D9] dark:border-[#1E3A26] shadow-sm'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-[#112417] rounded-3xl border border-[#D6E4D9] dark:border-[#1E3A26] max-w-md mx-auto p-8 shadow-sm">
            <UtensilsCrossed className="w-10 h-10 text-[#9CA3AF] dark:text-[#64748B] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#132E17] dark:text-white mb-1">
              {lang === 'ar' ? 'لم يتم العثور على أطباق' : 'No items found'}
            </h3>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mb-4">
              {lang === 'ar' ? 'جرب البحث بكلمة أخرى أو تصفح كل الفئات' : 'Try searching for something else or view all categories'}
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#10B981] text-[#0B170E] font-bold text-xs"
            >
              {lang === 'ar' ? 'عرض كل المنيو' : 'Show All Items'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-[#112417] rounded-3xl overflow-hidden border border-[#D6E4D9] dark:border-[#1E3A26] hover:border-[#10B981]/60 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Item Image */}
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-[#EAF2EC] dark:bg-[#0D1F12]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent dark:from-[#112417] dark:via-transparent dark:to-transparent" />
                      
                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {item.badge && (
                          <span className="bg-[#10B981] text-[#0B170E] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow">
                            {item.badge}
                          </span>
                        )}
                        {item.isMoltenSpecialty && (
                          <span className="bg-[#F59E0B] text-[#0B170E] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow">
                            🔥 Molten Center
                          </span>
                        )}
                      </div>

                      {item.prepTime && (
                        <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-[#0B170E]/85 text-[#059669] dark:text-[#A7F3D0] text-[10px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 border border-[#D6E4D9] dark:border-[#1E3A26] shadow-sm">
                          <Clock className="w-3 h-3 text-[#059669] dark:text-[#10B981]" />
                          <span>{item.prepTime}</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-black tracking-widest text-[#059669] dark:text-[#10B981]">
                          {item.category.toUpperCase().replace('-', ' ')}
                        </span>
                      </div>

                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#132E17] dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#10B981] transition-colors leading-snug">
                        {lang === 'ar' ? item.arabicName : item.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#94A3B8] leading-relaxed">
                        {lang === 'ar' ? item.arabicDescription : item.description}
                      </p>

                      {/* Tags */}
                      {item.tags && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[10px] text-[#059669] dark:text-[#A7F3D0] bg-[#EAF2EC] dark:bg-[#183321] px-2 py-0.5 rounded-full border border-[#D1E2D5] dark:border-[#1E3A26]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom: Price Note & 1-Click WhatsApp Order */}
                  <div className="p-6 pt-0 mt-2 flex items-center justify-between border-t border-[#D6E4D9] dark:border-[#1E3A26]/50 pt-4">
                    <span className="text-xs font-semibold text-[#4B5563] dark:text-[#CBD5E1]">
                      {t.priceOnRequest}
                    </span>

                    <a
                      href={`https://wa.me/201115444657?text=${encodeURIComponent(
                        `Hello Jungle & Play! I want to order/inquire: ${item.name} (${lang === 'ar' ? item.arabicName : ''})`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs shadow-md transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
                      <span>{lang === 'ar' ? 'طلب عبر واتساب' : 'Order on WhatsApp'}</span>
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Bottom Callout */}
        <div className="mt-16 text-center">
          <div className="p-8 rounded-3xl bg-white dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] max-w-2xl mx-auto space-y-4 shadow-md">
            <h3 className="text-xl font-bold text-[#132E17] dark:text-white font-heading">
              {lang === 'ar' ? 'هل تريد حجز طاولة وتناول وجبتك في الغابة؟' : 'Ready to Dine in Our Tropical Jungle?'}
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#94A3B8]">
              {lang === 'ar' ? 'احجز طاولتك مسبقاً لضمان أفضل مكان وتجربة استثنائية في وسط البلد' : 'Book your table in advance for the best spots and an unforgettable experience in Downtown Cairo.'}
            </p>
            <button
              onClick={() => openModal('table')}
              className="px-8 py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#34D399] text-[#0B170E] font-black text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer"
            >
              {lang === 'ar' ? 'احجز طاولتك الآن' : 'Reserve a Table Now'}
            </button>
          </div>
        </div>

      </div>
    </section>
  );

};

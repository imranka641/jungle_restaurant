import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { GAMING_TITLES, GAMING_PACKAGES, VENUE_INFO } from '../data/restaurantData';
import { 
  Gamepad2, 
  Tv, 
  Users, 
  Trophy, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  MessageCircle, 
  Flame, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

export const GamingSection: React.FC = () => {
  const { lang, openModal } = useApp();
  const t = TRANSLATIONS[lang].gamingSection;
  
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Competitive PvP' | 'Party Squad' | 'Local Coop'>('All');
  
  // Interactive Session Configurator State
  const [selectedHours, setSelectedHours] = useState('2 Hours');
  const [selectedPlayers, setSelectedPlayers] = useState('4 Players (Squad)');
  const [selectedTitle, setSelectedTitle] = useState('EA SPORTS FC 25');

  const filteredTitles = selectedFilter === 'All'
    ? GAMING_TITLES
    : GAMING_TITLES.filter((g) => g.multiplayerType.includes(selectedFilter) || g.multiplayerType === selectedFilter);

  const handleQuickWhatsAppBook = () => {
    const message = `🎮 *PlayStation 5 Booking Request - Jungle & Play Downtown Cairo*\n\n• Session Duration: ${selectedHours}\n• Squad / Controllers: ${selectedPlayers}\n• Preferred Title: ${selectedTitle}\n\nPlease confirm available station!`;
    window.open(`https://wa.me/201115444657?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="gaming-lounge" className="py-20 sm:py-28 bg-white dark:bg-[#0B170E] relative overflow-hidden transition-colors duration-300">
      {/* Glow Effects */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-[#00FF87]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#34D399] bg-[#EAF2EC] dark:bg-[#112417] px-4 py-1.5 rounded-full border border-[#A7F3D0] dark:border-[#10B981]/40 mb-3 shadow-md">
            <Gamepad2 className="w-3.5 h-3.5 text-[#059669] dark:text-[#10B981]" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#132E17] dark:text-white tracking-tight leading-tight">
            {t.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 4 Station Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <div className="p-5 rounded-2xl bg-[#F4F7F4] dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] border border-[#A7F3D0] dark:border-[#10B981]/40 flex items-center justify-center shrink-0 text-[#059669] dark:text-[#10B981]">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#132E17] dark:text-white mb-1">PS5 & DualSense</h4>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{t.feature1}</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#F4F7F4] dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] border border-[#A7F3D0] dark:border-[#10B981]/40 flex items-center justify-center shrink-0 text-[#059669] dark:text-[#34D399]">
              <Tv className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#132E17] dark:text-white mb-1">4K Low-Latency</h4>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{t.feature2}</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#F4F7F4] dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] dark:bg-[#183321] border border-[#FDE68A] dark:border-[#10B981]/40 flex items-center justify-center shrink-0 text-[#D97706] dark:text-[#F59E0B]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#132E17] dark:text-white mb-1">Plush Group Lounges</h4>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{t.feature3}</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#F4F7F4] dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-[#183321] border border-[#BFDBFE] dark:border-[#10B981]/40 flex items-center justify-center shrink-0 text-[#2563EB] dark:text-[#60A5FA]">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#132E17] dark:text-white mb-1">In-Game Food Service</h4>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{t.feature4}</p>
            </div>
          </div>
        </div>

        {/* Game Title Catalog Header & Filters */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-black font-heading text-[#132E17] dark:text-white">
              {t.catalogTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#94A3B8]">
              {t.catalogSubtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(['All', 'Competitive PvP', 'Party Squad', 'Local Coop'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === filter
                    ? 'bg-[#10B981] text-[#0D1F12] shadow-md shadow-[#10B981]/25'
                    : 'bg-[#EAF2EC] dark:bg-[#112417] text-[#132E17] dark:text-[#CBD5E1] hover:bg-[#D6E8D9] dark:hover:bg-[#183321] border border-[#D6E4D9] dark:border-[#1E3A26]'
                }`}
              >
                {filter === 'All' ? t.genreFilterAll : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Game Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {filteredTitles.map((game, idx) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-[#F4F7F4] dark:bg-[#112417] rounded-2xl overflow-hidden border border-[#D6E4D9] dark:border-[#1E3A26] hover:border-[#34D399]/60 shadow-md hover:shadow-xl group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-[#EAF2EC] dark:bg-[#0D1F12]">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Platform & Popular Tag */}
                  <div className="absolute top-2.5 left-2.5 flex gap-1">
                    <span className="bg-black/75 backdrop-blur-md text-[#34D399] text-[10px] font-bold px-2 py-0.5 rounded border border-[#10B981]/30">
                      PS5
                    </span>
                    {game.isPopular && (
                      <span className="bg-[#F59E0B] text-[#0B170E] text-[10px] font-black px-2 py-0.5 rounded shadow">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2.5 right-2.5 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    {game.players}
                  </div>
                </div>

                <div className="p-4 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669] dark:text-[#10B981]">
                    {lang === 'ar' ? game.arabicGenre : game.genre}
                  </span>
                  <h4 className="text-base font-black text-[#132E17] dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors leading-snug">
                    {game.title}
                  </h4>
                  <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
                    {lang === 'ar' ? game.arabicDescription : game.description}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 mt-2">
                <button
                  onClick={() => {
                    setSelectedTitle(game.title);
                    openModal('gaming', { defaultTitle: game.title });
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] hover:bg-[#10B981] text-[#059669] dark:text-[#34D399] hover:text-[#0B170E] border border-[#059669]/30 dark:border-[#10B981]/40 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'حجز جلسة للعبة' : 'Book Session for Game'}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Gaming Session Calculator & Squad Booking Box */}
        <div className="bg-gradient-to-br from-[#EAF2EC] to-[#F4F7F4] dark:from-[#112417] dark:to-[#0E1D13] p-6 sm:p-10 rounded-3xl border-2 border-[#10B981]/40 shadow-xl dark:shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669] dark:text-[#10B981] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Instant Squad Reservation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#132E17] dark:text-white font-heading">
                {t.calculatorTitle}
              </h3>
              <p className="text-sm text-[#4B5563] dark:text-[#CBD5E1]">
                {t.calculatorSubtitle}
              </p>

              {/* Select Duration */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-[#059669] dark:text-[#A7F3D0] uppercase tracking-wider">
                  {t.durationLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['1 Hour', '2 Hours', '3 Hours VIP', 'Midnight Grind'].map((dur) => (
                    <button
                      key={dur}
                      onClick={() => setSelectedHours(dur)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        selectedHours === dur
                          ? 'bg-[#10B981] text-[#0D1F12] border-[#10B981] shadow-md'
                          : 'bg-white dark:bg-[#0B170E] text-[#132E17] dark:text-[#CBD5E1] border-[#D6E4D9] dark:border-[#1E3A26] hover:border-[#10B981]/50'
                      }`}
                    >
                      {dur}
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Players */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-[#059669] dark:text-[#A7F3D0] uppercase tracking-wider">
                  {t.playersLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {['1 - 2 Players', '4 Players (Squad)', 'Tournament (6-10)'].map((ply) => (
                    <button
                      key={ply}
                      onClick={() => setSelectedPlayers(ply)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        selectedPlayers === ply
                          ? 'bg-[#10B981] text-[#0D1F12] border-[#10B981] shadow-md'
                          : 'bg-white dark:bg-[#0B170E] text-[#132E17] dark:text-[#CBD5E1] border-[#D6E4D9] dark:border-[#1E3A26] hover:border-[#10B981]/50'
                      }`}
                    >
                      {ply}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary & Direct WhatsApp Book Action */}
            <div className="lg:col-span-5 bg-white dark:bg-[#0B170E] p-6 rounded-2xl border border-[#D6E4D9] dark:border-[#1E3A26] space-y-4 shadow-md">
              <div className="flex items-center justify-between pb-3 border-b border-[#D6E4D9] dark:border-[#1E3A26]">
                <span className="text-xs text-[#6B7280] dark:text-[#94A3B8] uppercase font-bold tracking-wider">
                  Station Setup
                </span>
                <span className="text-xs font-bold text-[#059669] dark:text-[#10B981]">
                  PS5 4K Station
                </span>
              </div>

              <div className="space-y-2 text-xs text-[#374151] dark:text-[#CBD5E1]">
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span className="font-bold text-[#132E17] dark:text-white">{selectedHours}</span>
                </div>
                <div className="flex justify-between">
                  <span>Controllers:</span>
                  <span className="font-bold text-[#132E17] dark:text-white">{selectedPlayers}</span>
                </div>
                <div className="flex justify-between">
                  <span>Game Focus:</span>
                  <span className="font-bold text-[#059669] dark:text-[#34D399]">{selectedTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span className="font-bold text-[#132E17] dark:text-white">Downtown Cairo (7 Emad El-Deen)</span>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  onClick={handleQuickWhatsAppBook}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t.bookGamingBtn}</span>
                </button>

                <button
                  onClick={() => openModal('gaming', { hours: selectedHours, players: selectedPlayers, title: selectedTitle })}
                  className="w-full py-3 px-4 rounded-xl bg-[#EAF2EC] dark:bg-[#112417] hover:bg-[#D6E8D9] dark:hover:bg-[#183321] text-[#059669] dark:text-[#34D399] border border-[#059669]/30 dark:border-[#10B981]/40 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'حجز عبر استمارة الموقع' : 'Book via Website Form'}
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );

};

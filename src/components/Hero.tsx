import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { VENUE_INFO } from '../data/restaurantData';
import { 
  UtensilsCrossed, 
  Gamepad2, 
  Sparkles, 
  MapPin, 
  ArrowRight, 
  Clock, 
  Volume2, 
  VolumeX,
  Play,
  Flame,
  ChevronDown
} from 'lucide-react';

export const Hero: React.FC = () => {
  const { lang, openModal, navigateTo } = useApp();
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const t = TRANSLATIONS[lang].hero;
  const tNav = TRANSLATIONS[lang].nav;

  // High quality energetic ambient venue video (looping)
  const heroVideoUrl = "https://assets.mixkit.co/videos/preview/mixkit-friends-sitting-at-a-restaurant-table-talking-41584-large.mp4";
  const heroPosterUrl = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80";

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F4F7F4] dark:bg-[#0B170E] transition-colors duration-300">
      
      {/* Background Video & Fallback Poster Container */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Poster Image while video loads or as fallback */}
        <img
          src={heroPosterUrl}
          alt="Jungle & Play Downtown Cairo interior"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-20 dark:opacity-30' : 'opacity-70 dark:opacity-80 scale-105'
          }`}
        />

        {/* Looping Ambient Background Video */}
        <video
          autoPlay
          loop
          muted={isMuted}
          playsInline
          poster={heroPosterUrl}
          onLoadedData={() => setVideoLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 dark:opacity-45 mix-blend-multiply dark:mix-blend-screen scale-105"
        >
          <source src={heroVideoUrl} type="video/mp4" />
        </video>

        {/* Multi-layered Jungle + Graffiti Neon Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F4F7F4] via-[#F4F7F4]/80 to-[#F4F7F4]/90 dark:from-[#0B170E] dark:via-[#0B170E]/80 dark:to-[#0B170E]/90 transition-colors duration-300" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#10B981]/20 via-transparent to-transparent" />
        
        {/* Subtle decorative jungle leaf overlays & neon blobs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#10B981]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#8B5A2B]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-[#00FF87]/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Hero Content Box */}
      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6 sm:space-y-8">
        
        {/* Top Badges: Location & Concept */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-[#112417]/90 border border-[#A7F3D0] dark:border-[#10B981]/40 text-[#059669] dark:text-[#A7F3D0] text-xs font-extrabold tracking-wide backdrop-blur-md shadow-md">
            <MapPin className="w-3.5 h-3.5 text-[#059669] dark:text-[#10B981]" />
            <span>{VENUE_INFO.district} • {VENUE_INFO.address}</span>
          </div>

          {/* Live Status Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#183321]/90 border border-[#D6E4D9] dark:border-[#1E3A26] text-[#059669] dark:text-[#34D399] text-xs font-semibold backdrop-blur-md shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
            <Clock className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'مفتوح حتى الواحدة صباحاً' : 'Sat-Thu: 9 AM–1 AM | Fri: 12 PM–1 AM'}</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-3"
        >
          <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#059669] dark:text-[#10B981] flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#10B981] dark:text-[#34D399]" />
            <span>{t.eyebrow}</span>
            <Sparkles className="w-4 h-4 text-[#10B981] dark:text-[#34D399]" />
          </div>

          <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#132E17] dark:text-white leading-none drop-shadow-md">
            <span className="bg-gradient-to-r from-[#132E17] via-[#1E4620] to-[#059669] dark:from-white dark:via-[#F4F6F6] dark:to-[#E2E8F0] bg-clip-text text-transparent">
              {t.titlePrimary}
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-[#374151] dark:text-[#CBD5E1] font-normal leading-relaxed pt-2">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Primary Call To Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 max-w-xl mx-auto pt-2"
        >
          {/* Reserve Table Button */}
          <button
            id="hero-reserve-btn"
            onClick={() => openModal('table')}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#34D399] hover:to-[#10B981] text-[#0B170E] font-black text-sm uppercase tracking-wider shadow-lg hover:shadow-[#10B981]/30 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <UtensilsCrossed className="w-5 h-5" />
            <span>{t.ctaReserve}</span>
          </button>

          {/* Explore Gaming Button */}
          <button
            id="hero-gaming-btn"
            onClick={() => navigateTo('gaming')}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white dark:bg-[#112417] hover:bg-[#EAF2EC] dark:hover:bg-[#183321] text-[#059669] dark:text-[#34D399] border-2 border-[#10B981]/50 hover:border-[#10B981] font-extrabold text-sm uppercase tracking-wider shadow-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Gamepad2 className="w-5 h-5" />
            <span>{t.ctaGaming}</span>
          </button>

          {/* View Menu Button */}
          <button
            id="hero-menu-btn"
            onClick={() => navigateTo('menu')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/70 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 text-[#132E17] dark:text-white font-bold text-sm tracking-wide border border-[#D6E4D9] dark:border-white/10 transition-all duration-200 cursor-pointer shadow-sm"
          >
            <span>{t.ctaMenu}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </motion.div>

        {/* Ambient Features Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="pt-6 sm:pt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-[#6B7280] dark:text-[#94A3B8]"
        >
          <div className="flex items-center gap-2">
            <span className="text-[#10B981]">🌴</span>
            <span>{lang === 'ar' ? 'نباتات استوائية طبيعية' : 'Indoor Jungle Foliage'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#10B981]">🎨</span>
            <span>{lang === 'ar' ? 'جرافيتي وإضاءات نيون' : 'Urban Graffiti Murals'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#10B981]">🎮</span>
            <span>{lang === 'ar' ? 'محطات بلايستيشن 5' : 'PlayStation 5 Stations'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#10B981]">🎂</span>
            <span>{lang === 'ar' ? 'حفلات أعياد ميلاد' : 'VIP Birthday Packages'}</span>
          </div>
        </motion.div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-[#6B7280] dark:text-[#94A3B8] hidden sm:block">
        <span className="text-[10px] uppercase tracking-widest block mb-1">{t.scrollDown}</span>
        <ChevronDown className="w-4 h-4 mx-auto animate-bounce text-[#10B981]" />
      </div>

    </section>
  );

};

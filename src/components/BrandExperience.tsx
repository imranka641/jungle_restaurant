import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { VENUE_INFO } from '../data/restaurantData';
import { 
  Sparkles, 
  TreePine, 
  Gamepad2, 
  PartyPopper, 
  UtensilsCrossed, 
  Users, 
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';

export const BrandExperience: React.FC = () => {
  const { lang, openModal, navigateTo } = useApp();
  const t = TRANSLATIONS[lang].brandExperience;

  const pillars = [
    {
      icon: <UtensilsCrossed className="w-5 h-5 text-[#10B981]" />,
      title: t.pillar1Title,
      desc: t.pillar1Desc,
      tag: 'Fresh Cuisine',
    },
    {
      icon: <Gamepad2 className="w-5 h-5 text-[#34D399]" />,
      title: t.pillar2Title,
      desc: t.pillar2Desc,
      tag: 'PlayStation 5',
    },
    {
      icon: <PartyPopper className="w-5 h-5 text-[#F59E0B]" />,
      title: t.pillar3Title,
      desc: t.pillar3Desc,
      tag: 'Private Lounge',
    },
    {
      icon: <Users className="w-5 h-5 text-[#60A5FA]" />,
      title: t.pillar4Title,
      desc: t.pillar4Desc,
      tag: 'Downtown Cairo',
    },
  ];

  return (
    <section id="experience" className="py-20 sm:py-28 bg-white dark:bg-[#0D1F12] relative overflow-hidden transition-colors duration-300">
      {/* Ambient glowing jungle orbs */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#8B5A2B]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#10B981] bg-[#EAF2EC] dark:bg-[#112417] px-4 py-1.5 rounded-full border border-[#A7F3D0] dark:border-[#10B981]/30 mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#132E17] dark:text-white tracking-tight leading-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B5563] dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Two-Column Grid: Visual Media Showcase & Feature Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Visual Showcase Bento */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#D6E4D9] dark:border-[#1E3A26] shadow-2xl group bg-[#F4F7F4] dark:bg-[#112417]">
              
              {/* Main Visual Image */}
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
                alt="Jungle & Play venue dining and gaming lounge"
                className="w-full h-[380px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B170E] via-[#0B170E]/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B170E]/60 to-transparent" />

              {/* Floating Highlight Card on Image */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#0B170E]/90 backdrop-blur-md border border-[#10B981]/40 shadow-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#10B981] uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Downtown Cairo's #1 Social Destination</span>
                  </span>
                  <span className="text-[11px] text-[#CBD5E1] bg-white/10 px-2 py-0.5 rounded">
                    7 Emad El-Deen St.
                  </span>
                </div>
                <p className="text-sm font-semibold text-white leading-snug">
                  "Where you never have to choose between exceptional food, vibrant vibes, and competitive gaming."
                </p>
              </div>

              {/* Corner Neon Badge */}
              <div className="absolute top-4 right-4 bg-[#10B981] text-[#0B170E] px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1">
                <span>🌴 Jungle Vibe</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Story & 4 Pillar Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4 text-sm sm:text-base text-[#374151] dark:text-[#CBD5E1] leading-relaxed">
              <p>{t.desc1}</p>
              <p>{t.desc2}</p>
            </div>

            {/* 4 Feature Pillar Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#F4F7F4] dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] hover:border-[#10B981]/60 transition-colors group shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF2EC] dark:bg-[#183321] border border-[#D1E2D5] dark:border-[#1E3A26] flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <span className="text-[10px] uppercase font-bold text-[#059669] dark:text-[#A7F3D0] bg-[#E6F8F0] dark:bg-[#10B981]/10 px-2 py-0.5 rounded">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#132E17] dark:text-white mb-1 group-hover:text-[#10B981] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Action Link */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openModal('table')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#0B170E] font-black text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                <span>Reserve Your Table</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              <button
                onClick={() => navigateTo('gaming')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#EAF2EC] dark:bg-[#112417] hover:bg-[#D6E8D9] dark:hover:bg-[#183321] text-[#059669] dark:text-[#34D399] border border-[#059669]/40 dark:border-[#10B981]/40 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                <span>Explore Gaming Catalog</span>
              </button>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );

};

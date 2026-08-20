import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { BIRTHDAY_PACKAGES, VENUE_INFO } from '../data/restaurantData';
import { 
  PartyPopper, 
  Sparkles, 
  CheckCircle2, 
  Users, 
  MessageCircle, 
  Gift, 
  Flame,
  ArrowRight
} from 'lucide-react';

export const EventsSection: React.FC = () => {
  const { lang, openModal } = useApp();
  const t = TRANSLATIONS[lang].eventsSection;

  const handleWhatsAppInquiry = (pkgName: string) => {
    const msg = `🎉 *Birthday / Event Inquiry - Jungle & Play Downtown Cairo*\n\nI want to inquire about the: *${pkgName}*\n\nPlease let me know available dates and details!`;
    window.open(`https://wa.me/201115444657?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="events" className="py-20 sm:py-28 bg-white dark:bg-[#0D1F12] relative overflow-hidden transition-colors duration-300">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#10B981]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B45309] dark:text-[#F59E0B] bg-[#FEF3C7] dark:bg-[#2C1808] px-4 py-1.5 rounded-full border border-[#FDE68A] dark:border-[#F59E0B]/40 mb-3 shadow-md">
            <PartyPopper className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#132E17] dark:text-white tracking-tight leading-tight">
            {t.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 2 Big Event Package Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {BIRTHDAY_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-3xl p-6 sm:p-8 border transition-all duration-300 flex flex-col justify-between relative shadow-sm ${
                pkg.highlight
                  ? 'bg-gradient-to-b from-[#EAF2EC] to-[#F4F7F4] dark:from-[#183321] dark:to-[#112417] border-[#10B981] shadow-xl dark:shadow-2xl dark:shadow-[#10B981]/15'
                  : 'bg-[#F4F7F4] dark:bg-[#112417] border-[#D6E4D9] dark:border-[#1E3A26] hover:border-[#10B981]/50'
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-3.5 right-6 bg-[#10B981] text-[#0B170E] text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-lg">
                  {pkg.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAF2EC] dark:bg-[#183321] border border-[#A7F3D0] dark:border-[#10B981]/40 flex items-center justify-center text-[#059669] dark:text-[#10B981]">
                    <Gift className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#059669] dark:text-[#A7F3D0] bg-white dark:bg-[#0B170E]/80 px-3 py-1.5 rounded-xl border border-[#D6E4D9] dark:border-[#1E3A26]">
                    👥 {t.groupSizeLabel}: {pkg.groupSize}
                  </span>
                </div>

                <h3 className="text-2xl font-black font-heading text-[#132E17] dark:text-white mb-1">
                  {lang === 'ar' ? pkg.arabicName : pkg.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#94A3B8] mb-6">
                  {lang === 'ar' ? pkg.arabicTagline : pkg.tagline}
                </p>

                {/* Features List */}
                <div className="space-y-3 pt-2 border-t border-[#D6E4D9] dark:border-[#1E3A26]/80 mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-[#10B981]">
                    {t.includedHeader}
                  </h4>
                  <ul className="space-y-2.5">
                    {(lang === 'ar' ? pkg.arabicFeatures : pkg.features).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#374151] dark:text-[#CBD5E1]">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Actions */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3 border-t border-[#D6E4D9] dark:border-[#1E3A26]/60">
                <button
                  onClick={() => openModal('birthday', { packageName: pkg.name })}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#10B981] hover:bg-[#34D399] text-[#0B170E] font-black text-xs uppercase tracking-wider transition-all cursor-pointer text-center"
                >
                  {t.planMyBirthday}
                </button>

                <button
                  onClick={() => handleWhatsAppInquiry(pkg.name)}
                  className="py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Group Buyout Banner */}
        <div className="bg-[#F4F7F4] dark:bg-[#112417] p-6 sm:p-8 rounded-3xl border border-[#D6E4D9] dark:border-[#1E3A26] flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center md:text-start">
            <h4 className="text-lg font-bold text-[#132E17] dark:text-white font-heading">
              {t.customRequestTitle}
            </h4>
            <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#94A3B8] max-w-xl">
              {t.customRequestDesc}
            </p>
          </div>

          <a
            href={`https://wa.me/201115444657?text=${encodeURIComponent(
              'Hello Jungle & Play! I would like to plan a custom private event / venue buyout.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] hover:bg-[#10B981] text-[#059669] dark:text-[#34D399] hover:text-[#0B170E] border border-[#059669]/30 dark:border-[#10B981]/50 font-bold text-xs uppercase tracking-wider transition-all shrink-0 cursor-pointer"
          >
            <span>{t.bookEventWhatsApp}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </a>
        </div>

      </div>
    </section>
  );

};

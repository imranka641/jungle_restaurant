import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { TESTIMONIALS, VENUE_INFO } from '../data/restaurantData';
import { Star, MessageSquareQuote, Sparkles, Instagram, Facebook } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { lang } = useApp();
  const t = TRANSLATIONS[lang].testimonials;

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#F4F7F4] dark:bg-[#0B170E] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#10B981] bg-[#EAF2EC] dark:bg-[#112417] px-4 py-1.5 rounded-full border border-[#A7F3D0] dark:border-[#10B981]/40 mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#132E17] dark:text-white tracking-tight leading-tight">
            {t.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {TESTIMONIALS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white dark:bg-[#112417] p-6 sm:p-7 rounded-3xl border border-[#D6E4D9] dark:border-[#1E3A26] flex flex-col justify-between shadow-md relative group hover:border-[#10B981]/50 transition-colors"
            >
              <div className="space-y-4">
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-[#F59E0B]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm text-[#374151] dark:text-[#CBD5E1] leading-relaxed italic">
                  "{lang === 'ar' ? rev.arabicQuote : rev.quote}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#D6E4D9] dark:border-[#1E3A26] flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#132E17] dark:text-white">
                    {rev.author}
                  </h4>
                  <p className="text-[11px] text-[#059669] dark:text-[#10B981]">
                    {rev.visitContext}
                  </p>
                </div>
                <span className="text-[10px] font-bold text-[#6B7280] dark:text-[#64748B] bg-[#F4F7F4] dark:bg-[#0B170E] px-2.5 py-1 rounded-md">
                  {rev.source}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Community Bar */}
        <div className="bg-white dark:bg-[#112417] p-6 rounded-2xl border border-[#D6E4D9] dark:border-[#1E3A26] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📸</span>
            <div>
              <h4 className="text-sm font-bold text-[#132E17] dark:text-white">
                {lang === 'ar' ? 'شارك صورك وفيديوهاتك مع هاشتاج #JungleAndPlay' : 'Tag your squad moments with #JungleAndPlay'}
              </h4>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                {lang === 'ar' ? 'تابعنا على منصات التواصل الاجتماعي للمسابقات والعروض الأسبوعية' : 'Follow our official channels for tournament schedules & weekly specials'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] hover:bg-[#EAF2EC] dark:hover:bg-[#183321] text-[#132E17] dark:text-[#A7F3D0] border border-[#D6E4D9] dark:border-[#1E3A26] text-xs font-bold transition-colors shadow-sm"
            >
              <Instagram className="w-4 h-4 text-[#E1306C]" />
              <span>Instagram</span>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] hover:bg-[#EAF2EC] dark:hover:bg-[#183321] text-[#132E17] dark:text-[#A7F3D0] border border-[#D6E4D9] dark:border-[#1E3A26] text-xs font-bold transition-colors shadow-sm"
            >
              <Facebook className="w-4 h-4 text-[#1877F2]" />
              <span>Facebook</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );

};

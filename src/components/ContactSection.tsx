import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { VENUE_INFO } from '../data/restaurantData';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  Navigation, 
  ExternalLink,
  Sparkles,
  Share2
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { lang, openModal } = useApp();
  const t = TRANSLATIONS[lang].contact;

  // Real-time Cairo Business Hours Status calculation
  const cairoStatus = useMemo(() => {
    try {
      const now = new Date();
      // Format current time in Africa/Cairo timezone
      const cairoTimeString = now.toLocaleString("en-US", { timeZone: "Africa/Cairo" });
      const cairoDate = new Date(cairoTimeString);
      const day = cairoDate.getDay(); // 0 = Sunday, 5 = Friday, 6 = Saturday
      const hour = cairoDate.getHours();
      const minute = cairoDate.getMinutes();
      const decimalTime = hour + minute / 60;

      // Regular: Sat (6) to Thu (4) -> 9:00 AM (9) to 1:00 AM next day (25 or 1)
      // Friday (5) -> 12:00 PM (12) to 1:00 AM next day (25 or 1)
      let isOpen = false;
      if (day === 5) {
        // Friday: 12 PM (12.0) to 1 AM (which is 0.0 to 1.0 or >= 12.0)
        isOpen = decimalTime >= 12.0 || decimalTime < 1.0;
      } else {
        // Sat-Thu: 9 AM (9.0) to 1 AM (which is 0.0 to 1.0 or >= 9.0)
        isOpen = decimalTime >= 9.0 || decimalTime < 1.0;
      }

      return {
        isOpen,
        text: isOpen ? t.liveStatusOpen : t.liveStatusClosed,
      };
    } catch (e) {
      return {
        isOpen: true,
        text: t.liveStatusOpen,
      };
    }
  }, [lang, t]);

  const handleShareLocation = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Jungle & Play Downtown Cairo',
        text: 'Visit Jungle & Play at 7 Emad El-Deen Street, Downtown Cairo!',
        url: VENUE_INFO.googleMapsLink,
      }).catch(() => {});
    } else {
      window.open(VENUE_INFO.googleMapsLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white dark:bg-[#0B170E] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#10B981] bg-[#EAF2EC] dark:bg-[#112417] px-4 py-1.5 rounded-full border border-[#A7F3D0] dark:border-[#10B981]/40 mb-3 shadow-md">
            <MapPin className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#132E17] dark:text-white tracking-tight leading-tight">
            {t.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4B5563] dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>

          {/* Live Cairo Status */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF2EC] dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] text-xs font-bold text-[#059669] dark:text-[#A7F3D0] shadow-sm">
            <span className={`w-2.5 h-2.5 rounded-full ${cairoStatus.isOpen ? 'bg-[#10B981] animate-ping' : 'bg-red-500'}`} />
            <span>{cairoStatus.text}</span>
          </div>
        </div>

        {/* 2-Column Layout: Contact Cards & Live Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Venue Details, Hours, Phone & WhatsApp Actions */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Address Card */}
            <div className="p-6 rounded-3xl bg-[#F4F7F4] dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] space-y-3 shadow-sm">
              <div className="flex items-center gap-3 text-[#059669] dark:text-[#10B981]">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] border border-[#A7F3D0] dark:border-[#10B981]/40 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#132E17] dark:text-white text-base">
                  {t.addressTitle}
                </h3>
              </div>
              
              <div className="text-sm text-[#4B5563] dark:text-[#CBD5E1] space-y-1">
                <p className="font-semibold text-[#132E17] dark:text-white">{t.addressLine1}</p>
                <p>{t.addressLine2}</p>
                <p className="text-xs text-[#059669] dark:text-[#10B981] font-semibold pt-1">
                  {t.landmarks}
                </p>
              </div>

              <div className="pt-2 flex gap-2">
                <a
                  href={VENUE_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] hover:bg-[#10B981] text-[#059669] dark:text-[#34D399] hover:text-[#0B170E] border border-[#059669]/30 dark:border-[#10B981]/40 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{t.getDirections}</span>
                </a>
                <button
                  onClick={handleShareLocation}
                  className="p-2.5 rounded-xl bg-white dark:bg-[#0B170E] hover:bg-[#EAF2EC] dark:hover:bg-[#183321] text-[#059669] dark:text-[#A7F3D0] border border-[#D6E4D9] dark:border-[#1E3A26] transition-colors shadow-sm cursor-pointer"
                  title="Share Location"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="p-6 rounded-3xl bg-[#F4F7F4] dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] space-y-3 shadow-sm">
              <div className="flex items-center gap-3 text-[#059669] dark:text-[#34D399]">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2EC] dark:bg-[#183321] border border-[#A7F3D0] dark:border-[#10B981]/40 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#132E17] dark:text-white text-base">
                  {t.hoursTitle}
                </h3>
              </div>
              <div className="space-y-2 text-xs sm:text-sm text-[#4B5563] dark:text-[#CBD5E1]">
                <div className="flex justify-between py-1 border-b border-[#D6E4D9] dark:border-[#1E3A26]">
                  <span className="font-semibold text-[#132E17] dark:text-white">Sat – Thu:</span>
                  <span className="text-[#059669] dark:text-[#A7F3D0] font-bold">9:00 AM – 1:00 AM</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="font-semibold text-[#132E17] dark:text-white">Friday:</span>
                  <span className="text-[#059669] dark:text-[#A7F3D0] font-bold">12:00 PM – 1:00 AM</span>
                </div>
              </div>
            </div>

            {/* Direct Phone & WhatsApp Booking Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:${VENUE_INFO.phoneRaw}`}
                className="p-4 rounded-2xl bg-[#EAF2EC] dark:bg-[#183321] hover:bg-[#10B981] text-[#059669] dark:text-[#34D399] hover:text-[#0B170E] border border-[#059669]/30 dark:border-[#10B981]/40 flex flex-col justify-between transition-all group cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <Phone className="w-5 h-5" />
                  <span className="text-[10px] uppercase font-bold tracking-wider">Direct Call</span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#132E17] dark:text-white group-hover:text-[#0B170E]">
                    {VENUE_INFO.phone}
                  </h4>
                  <p className="text-[10px] text-[#059669] dark:text-[#A7F3D0] group-hover:text-[#0B170E]/80">
                    {lang === 'ar' ? 'للاستفسار والحجز الفوري' : 'Instant Table / Gaming'}
                  </p>
                </div>
              </a>

              <a
                href={VENUE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white flex flex-col justify-between shadow-lg transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span className="text-[10px] uppercase font-black tracking-wider">WhatsApp</span>
                </div>
                <div>
                  <h4 className="text-xs font-black">
                    {VENUE_INFO.whatsapp}
                  </h4>
                  <p className="text-[10px] text-white/90">
                    {lang === 'ar' ? 'محادثة سريعة وحجوزات' : 'Chat & Birthday Inquiries'}
                  </p>
                </div>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Frame */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border-2 border-[#D6E4D9] dark:border-[#1E3A26] bg-[#F4F7F4] dark:bg-[#112417] shadow-xl dark:shadow-2xl space-y-0">
              <div className="p-4 bg-white dark:bg-[#112417] border-b border-[#D6E4D9] dark:border-[#1E3A26] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-[#132E17] dark:text-white">
                  <MapPin className="w-4 h-4 text-[#059669] dark:text-[#10B981]" />
                  <span>{t.mapHeader}</span>
                </div>
                <a
                  href={VENUE_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#059669] dark:text-[#10B981] hover:underline flex items-center gap-1 font-bold"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="h-[380px] sm:h-[480px] w-full relative">
                <iframe
                  title="Jungle & Play Downtown Cairo Location Map"
                  src={VENUE_INFO.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );

};

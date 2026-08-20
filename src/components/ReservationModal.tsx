import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { VENUE_INFO } from '../data/restaurantData';
import { 
  X, 
  UtensilsCrossed, 
  Gamepad2, 
  PartyPopper, 
  Calendar, 
  Clock, 
  Users, 
  MessageCircle,
  Phone,
  User,
  Sparkles
} from 'lucide-react';

export const ReservationModal: React.FC = () => {
  const { lang, activeModal, modalInitialData, closeModal } = useApp();
  const t = TRANSLATIONS[lang].modals;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    notes: '',
    duration: '2 Hours',
    gameTitle: 'EA SPORTS FC 25',
    packageName: 'Jungle Squad Birthday Bash',
  });

  useEffect(() => {
    if (modalInitialData) {
      setFormData((prev) => ({
        ...prev,
        duration: modalInitialData.hours || modalInitialData.duration || prev.duration,
        guests: modalInitialData.players || modalInitialData.guests || prev.guests,
        gameTitle: modalInitialData.defaultTitle || modalInitialData.title || prev.gameTitle,
        packageName: modalInitialData.packageName || prev.packageName,
      }));
    }
  }, [modalInitialData]);

  if (!activeModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let msg = '';
    if (activeModal === 'table') {
      msg = `🍽️ *Table Reservation Request - Jungle & Play Downtown Cairo*\n\n` +
        `• Name: ${formData.name || 'Guest'}\n` +
        `• Phone: ${formData.phone || 'N/A'}\n` +
        `• Guests: ${formData.guests} persons\n` +
        `• Date: ${formData.date}\n` +
        `• Time: ${formData.time}\n` +
        (formData.notes ? `• Notes: ${formData.notes}\n` : '') +
        `\nPlease confirm our table!`;
    } else if (activeModal === 'gaming') {
      msg = `🎮 *PlayStation 5 Station Booking - Jungle & Play Downtown Cairo*\n\n` +
        `• Name: ${formData.name || 'Gamer'}\n` +
        `• Phone: ${formData.phone || 'N/A'}\n` +
        `• Squad Size / Controllers: ${formData.guests}\n` +
        `• Duration: ${formData.duration}\n` +
        `• Preferred Game: ${formData.gameTitle}\n` +
        `• Date: ${formData.date}\n` +
        `• Time: ${formData.time}\n` +
        (formData.notes ? `• Special Requests: ${formData.notes}\n` : '') +
        `\nPlease confirm station availability!`;
    } else if (activeModal === 'birthday') {
      msg = `🎉 *Birthday / VIP Event Booking - Jungle & Play Downtown Cairo*\n\n` +
        `• Name: ${formData.name || 'Organizer'}\n` +
        `• Phone: ${formData.phone || 'N/A'}\n` +
        `• Package: ${formData.packageName}\n` +
        `• Guest Count: ${formData.guests} people\n` +
        `• Date: ${formData.date}\n` +
        `• Time: ${formData.time}\n` +
        (formData.notes ? `• Requests / Customizations: ${formData.notes}\n` : '') +
        `\nPlease let us know the next steps for our birthday celebration!`;
    }

    window.open(`https://wa.me/201115444657?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    closeModal();
  };

  const getModalTitle = () => {
    if (activeModal === 'table') return { title: t.reserveTableTitle, desc: t.reserveTableDesc, icon: <UtensilsCrossed className="w-5 h-5 text-[#10B981]" /> };
    if (activeModal === 'gaming') return { title: t.bookGamingTitle, desc: t.bookGamingDesc, icon: <Gamepad2 className="w-5 h-5 text-[#34D399]" /> };
    return { title: t.planBirthdayTitle, desc: t.planBirthdayDesc, icon: <PartyPopper className="w-5 h-5 text-[#F59E0B]" /> };
  };

  const meta = getModalTitle();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="fixed inset-0 bg-[#0B170E]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white dark:bg-[#112417] border border-[#D6E4D9] dark:border-[#1E3A26] rounded-3xl p-6 sm:p-8 shadow-2xl z-10 my-8 overflow-hidden transition-colors duration-300"
        >
          {/* Top glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-[#10B981]/20 rounded-full blur-2xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={closeModal}
            className="absolute top-5 right-5 rtl:right-auto rtl:left-5 text-[#6B7280] dark:text-[#94A3B8] hover:text-[#132E17] dark:hover:text-white p-2 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] hover:bg-[#EAF2EC] dark:hover:bg-[#183321] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF2EC] dark:bg-[#183321] border border-[#A7F3D0] dark:border-[#10B981]/40 flex items-center justify-center shrink-0 text-[#059669] dark:text-[#10B981]">
              {meta.icon}
            </div>
            <div>
              <h3 className="text-xl font-heading font-black text-[#132E17] dark:text-white">
                {meta.title}
              </h3>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                {meta.desc}
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-[#059669] dark:text-[#A7F3D0] mb-1.5 uppercase tracking-wider">
                {t.fullName}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#9CA3AF] dark:text-[#94A3B8] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={lang === 'ar' ? 'اكتب اسمك هنا' : 'e.g., Omar Hassan'}
                  className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-xs placeholder-[#9CA3AF] dark:placeholder-[#64748B] focus:outline-none focus:border-[#10B981]"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-[#059669] dark:text-[#A7F3D0] mb-1.5 uppercase tracking-wider">
                {t.phoneNumber}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#9CA3AF] dark:text-[#94A3B8] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+20 1..."
                  className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-xs placeholder-[#9CA3AF] dark:placeholder-[#64748B] focus:outline-none focus:border-[#10B981]"
                />
              </div>
            </div>

            {/* Guests & Date Row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#059669] dark:text-[#A7F3D0] mb-1.5 uppercase tracking-wider">
                  {t.guestsCount}
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-[#9CA3AF] dark:text-[#94A3B8] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    placeholder="2 persons"
                    className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-xs focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#059669] dark:text-[#A7F3D0] mb-1.5 uppercase tracking-wider">
                  {t.date}
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#9CA3AF] dark:text-[#94A3B8] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-xs focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>
            </div>

            {/* Time Slot & Specific Mode Input */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#059669] dark:text-[#A7F3D0] mb-1.5 uppercase tracking-wider">
                  {t.timeSlot}
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#9CA3AF] dark:text-[#94A3B8] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-xs focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>

              {activeModal === 'gaming' && (
                <div>
                  <label className="block text-xs font-bold text-[#059669] dark:text-[#A7F3D0] mb-1.5 uppercase tracking-wider">
                    Duration
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-xs focus:outline-none focus:border-[#10B981]"
                  >
                    <option value="1 Hour">1 Hour</option>
                    <option value="2 Hours">2 Hours (Popular)</option>
                    <option value="3 Hours VIP">3 Hours VIP</option>
                    <option value="Midnight Grind">Midnight Grind (1 AM)</option>
                  </select>
                </div>
              )}

              {activeModal === 'birthday' && (
                <div>
                  <label className="block text-xs font-bold text-[#059669] dark:text-[#A7F3D0] mb-1.5 uppercase tracking-wider">
                    Package
                  </label>
                  <select
                    value={formData.packageName}
                    onChange={(e) => setFormData({ ...formData, packageName: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-xs focus:outline-none focus:border-[#10B981]"
                  >
                    <option value="Jungle Squad Birthday Bash">Squad Bash (8-15)</option>
                    <option value="VIP Private Jungle Takeover">VIP Takeover (15-30+)</option>
                  </select>
                </div>
              )}
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-[#059669] dark:text-[#A7F3D0] mb-1.5 uppercase tracking-wider">
                {t.notes}
              </label>
              <textarea
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder={lang === 'ar' ? 'أي تفضيلات خاصة، ألعاب محددة، أو كيكة مولتن بشموع؟' : 'Any specific game title, pizza preference, or molten cake sparklers?'}
                className="w-full p-3 rounded-xl bg-[#F4F7F4] dark:bg-[#0B170E] border border-[#D6E4D9] dark:border-[#1E3A26] text-[#132E17] dark:text-white text-xs placeholder-[#9CA3AF] dark:placeholder-[#64748B] focus:outline-none focus:border-[#10B981]"
              />
            </div>

            {/* Confirm via WhatsApp CTA */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{t.confirmViaWhatsApp}</span>
              </button>
            </div>

          </form>

        </motion.div>

      </div>
    </AnimatePresence>
  );
};

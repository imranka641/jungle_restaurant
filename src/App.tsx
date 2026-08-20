import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickActions } from './components/QuickActions';
import { BrandExperience } from './components/BrandExperience';
import { FeaturedHighlights } from './components/FeaturedHighlights';
import { MoltenCakesShowcase } from './components/MoltenCakesShowcase';
import { GamingSection } from './components/GamingSection';
import { EventsSection } from './components/EventsSection';
import { InteractiveMenu } from './components/InteractiveMenu';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ReservationModal } from './components/ReservationModal';
import { StickyWhatsApp } from './components/StickyWhatsApp';
import { MobileQuickBar } from './components/MobileQuickBar';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const { activePage } = useApp();

  return (
    <div className="min-h-screen bg-[#F4F7F4] dark:bg-[#0B170E] text-[#132E17] dark:text-slate-100 font-sans selection:bg-[#10B981] selection:text-[#0B170E] relative antialiased transition-colors duration-300">
      
      {/* Top Navbar */}
      <Navbar />


      {/* Main Page Routing & Content */}
      <main className="w-full">
        {activePage === 'home' && (
          <>
            <Hero />
            <QuickActions />
            <BrandExperience />
            <FeaturedHighlights />
            <MoltenCakesShowcase />
            <GamingSection />
            <EventsSection />
            <TestimonialsSection />
            <ContactSection />
          </>
        )}

        {activePage === 'menu' && (
          <div className="pt-20">
            <InteractiveMenu />
            <MoltenCakesShowcase />
            <ContactSection />
          </div>
        )}

        {activePage === 'gaming' && (
          <div className="pt-20">
            <GamingSection />
            <EventsSection />
            <ContactSection />
          </div>
        )}

        {activePage === 'contact' && (
          <div className="pt-20">
            <ContactSection />
            <BrandExperience />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Reservation & Booking Modal */}
      <ReservationModal />

      {/* Sticky Interactive WhatsApp Floating Assistant */}
      <StickyWhatsApp />

      {/* Mobile Sticky 1-Tap Quick Action Bar */}
      <MobileQuickBar />

    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

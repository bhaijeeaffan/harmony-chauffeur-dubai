import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CustomCursor } from './components/CustomCursor';
import { VideoModal } from './components/VideoModal';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { FleetPage } from './pages/FleetPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { BookingPage } from './pages/BookingPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { AccountPage } from './pages/AccountPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppShell: React.FC = () => {
  const { route } = useApp();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'fleet':
        return <FleetPage />;
      case 'vehicle':
        return <VehicleDetailPage id={route.id} />;
      case 'services':
        return <ServicesPage />;
      case 'booking':
        return (
          <BookingPage
            preselectVehicleId={route.preselectVehicleId}
            preselectService={route.preselectService}
            preselectRoute={route.preselectRoute}
          />
        );
      case 'features':
        return <FeaturesPage />;
      case 'about':
        return <AboutPage />;
      case 'blog':
        return <BlogPage />;
      case 'contact':
        return <ContactPage />;
      case 'account':
        return <AccountPage />;
      case '404':
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F1F2] dark:bg-[#111214] text-[#1A1A1A] dark:text-[#F4F4F6] transition-colors duration-200">
      <CustomCursor />
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route.page + (route.page === 'vehicle' ? route.id : '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingActions />
      <VideoModal />
      <AuthModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

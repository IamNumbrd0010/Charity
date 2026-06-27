/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ActiveView } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ImpactView } from './components/ImpactView';
import { GalleryView } from './components/GalleryView';
import { NewsView } from './components/NewsView';
import { DonateView } from './components/DonateView';
import { ContactView } from './components/ContactView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeView, setActiveView] = useState(ActiveView.Home);
  const [selectedStoryId, setSelectedStoryId] = useState(null);

  const renderActiveView = () => {
    switch (activeView) {
      case ActiveView.Home:
        return (
          <HomeView
            setActiveView={setActiveView}
            setSelectedStoryId={setSelectedStoryId}
          />
        );
      case ActiveView.About:
        return <AboutView />;
      case ActiveView.Impact:
        return <ImpactView setActiveView={setActiveView} />;
      case ActiveView.Gallery:
        return <GalleryView />;
      case ActiveView.News:
        return (
          <NewsView
            selectedStoryId={selectedStoryId}
            setSelectedStoryId={setSelectedStoryId}
          />
        );
      case ActiveView.GetInvolved:
        return <DonateView />;
      case ActiveView.Contact:
        return <ContactView />;
      default:
        return (
          <HomeView
            setActiveView={setActiveView}
            setSelectedStoryId={setSelectedStoryId}
          />
        );
    }
  };

  return (
    <div id="app-container" className="min-h-screen bg-gray-50 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* Dynamic Header */}
      <Header activeView={activeView} setActiveView={setActiveView} />

      {/* Main View Transition Stage */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer setActiveView={setActiveView} />
    </div>
  );
}

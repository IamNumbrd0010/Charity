/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { galleryItems } from '../data';
import { Images, Grid, Filter, MapPin, Eye, X, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const GalleryView = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'education', label: 'Education Systems' },
    { id: 'water', label: 'Clean Water' },
    { id: 'health', label: 'Mobile Medicine' },
    { id: 'environment', label: 'Environment' },
  ];

  const getFilteredItems = () => {
    if (activeCategory === 'all') return galleryItems;
    if (activeCategory === 'education') {
      return galleryItems.filter((item) => item.category.toLowerCase().includes('education') || item.category.toLowerCase().includes('leadership'));
    }
    if (activeCategory === 'water') {
      return galleryItems.filter((item) => item.category.toLowerCase().includes('water'));
    }
    if (activeCategory === 'health') {
      return galleryItems.filter((item) => item.category.toLowerCase().includes('health') || item.category.toLowerCase().includes('vaccination') || item.category.toLowerCase().includes('pediatric'));
    }
    if (activeCategory === 'environment') {
      return galleryItems.filter((item) => item.category.toLowerCase().includes('reforestation') || item.category.toLowerCase().includes('flora') || item.category.toLowerCase().includes('agriculture') || item.category.toLowerCase().includes('garden'));
    }
    return galleryItems;
  };

  const filtered = getFilteredItems();

  return (
    <div id="gallery-view" className="space-y-0 pt-20">
      {/* 1. HERO HEADER */}
      <section id="gallery-intro" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-xs uppercase tracking-widest font-bold">
            <Images className="w-3.5 h-3.5" />
            <span>Operational Archives</span>
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Impact in Focus
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Explore authentic captured moments of hope, infrastructure deployments, clean water boring, and digital classroom restorations across our primary active global zones.
          </p>
        </div>
      </section>

      {/* 2. FILTER CONTROLS */}
      <section id="gallery-filters" className="py-6 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Left title */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-emerald-600" />
              <span className="font-sans font-bold text-xs uppercase tracking-wider text-gray-700">Filter Archives:</span>
            </div>

            {/* Filter buttons pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`filter-btn-${cat.id}`}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15 font-semibold'
                        : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MASONRY PHOTO GRID */}
      <section id="gallery-grid" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => {
                // Determine height styling based on aspect
                let heightClass = 'h-72';
                if (item.aspect === 'tall') heightClass = 'h-[420px]';
                if (item.aspect === 'wide') heightClass = 'h-60';

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={item.id}
                    id={`gallery-item-${item.id}`}
                    onClick={() => setSelectedItem(item)}
                    className={`bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden group cursor-pointer hover:border-emerald-500/20 hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${heightClass}`}
                  >
                    {/* Visual stage wrapper */}
                    <div className="relative w-full h-full overflow-hidden flex-grow bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 select-none"
                      />
                      {/* Dark overlay banner */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                      
                      {/* Interactive Zoom pill */}
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-2.5 rounded-full shadow-md scale-75 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all">
                        <Eye className="w-4.5 h-4.5 text-gray-900" />
                      </div>

                      {/* Floating Meta tags on hover */}
                      <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                        <div className="flex items-center space-x-1.5 text-emerald-400 font-sans text-[10px] uppercase font-bold tracking-widest">
                          <MapPin className="w-3 h-3 flex-shrink-0" />
                          <span>{item.location}</span>
                        </div>
                        <h4 className="font-sans font-bold text-base leading-snug">{item.title}</h4>
                      </div>
                    </div>

                    {/* Metadata summary (Optional bottom drawer for taller cards) */}
                    <div className="p-5 border-t border-gray-100 bg-white">
                      <span className="text-[10px] font-mono uppercase font-bold text-emerald-600 block mb-1">
                        {item.category}
                      </span>
                      <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 bg-white border border-gray-100 rounded-3xl space-y-3">
              <Grid className="w-12 h-12 text-gray-300 mx-auto" />
              <h3 className="font-sans font-bold text-lg text-gray-900">No archival matches found</h3>
              <p className="text-sm text-gray-400 max-w-sm mx-auto">
                No active records match the selected project filter. Choose "All Projects" to view GSF field collections.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4. MODAL POPUP DIALOGUE (LIGHTBOX) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="gallery-lightbox-overlay"
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            {/* Modal Wrapper content */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden border border-gray-100 flex flex-col md:flex-row h-auto md:h-[500px]"
            >
              {/* Image Col (Left half) */}
              <div className="w-full md:w-3/5 h-64 md:h-full relative bg-gray-900">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center select-none"
                />
                {/* Close Button on image for mobile layout */}
                <button
                  id="lightbox-close-mobile-btn"
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white hover:bg-emerald-600 p-2 rounded-full md:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Text Col (Right half) */}
              <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-between space-y-6 md:space-y-0">
                {/* Meta header */}
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-sans text-[10px] uppercase font-extrabold tracking-wider">
                      {selectedItem.category}
                    </span>
                    {/* Close Button for desktop */}
                    <button
                      id="lightbox-close-desktop-btn"
                      onClick={() => setSelectedItem(null)}
                      className="hidden md:flex bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 p-1.5 rounded-full transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-1.5 text-gray-500 font-sans text-xs">
                      <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>{selectedItem.location}</span>
                    </div>
                    <h3 className="font-sans font-extrabold text-2xl text-gray-900 tracking-tight leading-tight">
                      {selectedItem.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                {/* Bottom Trust Stamp */}
                <div className="border-t border-gray-100 pt-4 flex items-center space-x-3 text-xs">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 font-bold">
                    <Award className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-[10px] uppercase font-mono tracking-wider leading-none">Verified Field Record</h5>
                    <p className="text-gray-400 text-[10px] mt-0.5">Global Stewardship Foundation Ledger</p>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

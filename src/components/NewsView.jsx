/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { stories } from '../data';
import { BookOpen, Search, Filter, Calendar, User, ArrowLeft, ArrowRight, Share2, Award, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const NewsView = ({ selectedStoryId, setSelectedStoryId }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Narratives' },
    { id: 'education', label: 'Education Initiatives' },
    { id: 'water', label: 'Clean Water' },
    { id: 'health', label: 'Mobile Medicine' },
    { id: 'updates', label: 'Latest Reports' },
  ];

  const getFilteredStories = () => {
    let result = stories;

    // Category filter
    if (activeCategory !== 'all') {
      if (activeCategory === 'education') {
        result = result.filter((s) => s.category.toLowerCase().includes('education'));
      } else if (activeCategory === 'water') {
        result = result.filter((s) => s.category.toLowerCase().includes('water'));
      } else if (activeCategory === 'health') {
        result = result.filter((s) => s.category.toLowerCase().includes('health') || s.category.toLowerCase().includes('vaccination') || s.category.toLowerCase().includes('pediatric'));
      } else if (activeCategory === 'updates') {
        result = result.filter((s) => s.category.toLowerCase().includes('update') || s.category.toLowerCase().includes('advocacy'));
      }
    }

    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((s) => s.title.toLowerCase().includes(q) || s.excerpt.toLowerCase().includes(q) || s.content.toLowerCase().includes(q));
    }

    return result;
  };

  const filtered = getFilteredStories();
  const selectedStory = stories.find((s) => s.id === selectedStoryId);

  const handleBackToList = () => {
    setSelectedStoryId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="news-view" className="space-y-0 pt-20">
      <AnimatePresence mode="wait">
        {!selectedStory ? (
          /* ================= STORY ARCHIVE BROWSER VIEW ================= */
          <motion.div
            key="story-list-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-0"
          >
            {/* 1. INTRO HERO */}
            <section id="news-intro" className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-6 text-center max-w-3xl mx-auto space-y-4">
                <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-xs uppercase tracking-widest font-bold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>The GSF Ledger</span>
                </span>
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                  Stories from the Field
                </h1>
                <p className="text-gray-600 text-sm md:text-base">
                  Authentic, audited, chronological field logs compiled directly by our on-the-ground pediatricians, civil engineers, and program stewards.
                </p>
              </div>
            </section>

            {/* 2. CONTROLS: SEARCH + PILLS */}
            <section id="news-controls" className="py-6 bg-gray-50 border-t border-b border-gray-100">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
                  {/* Search query block */}
                  <div className="relative w-full lg:max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                    <input
                      id="news-search-input"
                      type="text"
                      placeholder="Search field reports or stories..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-500 text-xs bg-white"
                    />
                  </div>

                  {/* Pills filtering */}
                  <div className="flex flex-wrap gap-2 items-center">
                    {categories.map((cat) => {
                      const isActive = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          id={`news-filter-btn-${cat.id}`}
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

            {/* 3. NARRATIVES CARD GRID */}
            <section id="news-card-grid" className="py-16 bg-gray-50">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filtered.map((story) => (
                    <div
                      key={story.id}
                      id={`story-card-${story.id}`}
                      onClick={() => {
                        setSelectedStoryId(story.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between cursor-pointer hover:shadow-lg hover:border-emerald-500/25 group transition-all duration-300"
                    >
                      {/* Top banner visual */}
                      <div className="relative h-56 bg-gray-100 overflow-hidden">
                        <img
                          src={story.image}
                          alt={story.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500 select-none"
                        />
                        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-emerald-800 font-sans text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full font-bold shadow-sm">
                          {story.category}
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-3 text-[10px] text-gray-400 font-mono uppercase tracking-wider">
                            <span className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3 text-emerald-600" />
                              <span>{story.date}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3 text-emerald-600" />
                              <span>{story.readTime || '4 min'}</span>
                            </span>
                          </div>

                          <h3 className="font-sans font-extrabold text-lg text-gray-900 group-hover:text-emerald-700 transition-colors leading-snug">
                            {story.title}
                          </h3>
                          <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">
                            {story.excerpt}
                          </p>
                        </div>

                        {/* Card bottom: read trigger */}
                        <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-[10px]">
                            <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                              {story.author[0]}
                            </div>
                            <span className="text-gray-600 font-medium">{story.author}</span>
                          </div>

                          <span className="text-xs font-bold text-emerald-600 group-hover:text-emerald-700 flex items-center space-x-1.5 transition-colors">
                            <span>Read Report</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {filtered.length === 0 && (
                  <div className="text-center py-20 bg-white border border-gray-100 rounded-3xl space-y-3">
                    <BookOpen className="w-12 h-12 text-gray-300 mx-auto" />
                    <h3 className="font-sans font-bold text-lg text-gray-900">No narrative reports found</h3>
                    <p className="text-sm text-gray-400 max-w-sm mx-auto">
                      No active records correspond to your criteria. Try adjusting filters or searching general keywords.
                    </p>
                  </div>
                )}
              </div>
            </section>
          </motion.div>
        ) : (
          /* ================= SINGLE DETAILED STORY READER ================= */
          <motion.div
            key="story-details-stage"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-gray-50 py-12 md:py-20"
          >
            <div className="max-w-4xl mx-auto px-6 space-y-8">
              {/* Toolbar */}
              <div className="flex items-center justify-between">
                <button
                  id="story-reader-back-btn"
                  onClick={handleBackToList}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-white text-gray-700 font-sans font-semibold text-xs transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Chronicles</span>
                </button>

                <button
                  onClick={() => alert('Chronicle report URL successfully duplicated to system clipboard. (Simulated)')}
                  className="p-2.5 rounded-xl border border-gray-200 hover:bg-white text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Comprehensive Article card */}
              <article className="bg-white rounded-[32px] border border-gray-100 shadow-md shadow-gray-200/20 overflow-hidden">
                {/* Huge Cover visual */}
                <div className="relative h-[280px] sm:h-[380px] md:h-[440px] bg-gray-100">
                  <img
                    src={selectedStory.image}
                    alt={selectedStory.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                    <span className="bg-emerald-600 text-white font-mono text-[9px] uppercase tracking-widest px-3 py-1 rounded-full font-bold shadow-sm">
                      {selectedStory.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mt-2 leading-tight">
                      {selectedStory.title}
                    </h1>
                  </div>
                </div>

                {/* Article Body */}
                <div className="p-6 sm:p-10 space-y-8">
                  {/* Metadata bar */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 text-xs text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center">
                          {selectedStory.author[0]}
                        </div>
                        <div>
                          <p className="font-extrabold text-gray-900 leading-none">{selectedStory.author}</p>
                          <p className="text-[10px] text-gray-400 mt-1 uppercase font-mono tracking-wider">Field Officers Director</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 font-mono uppercase text-[10px] tracking-wider">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Published: {selectedStory.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{selectedStory.readTime || '5 min'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Impact metric Boxout */}
                  {selectedStory.impactMetric && (
                    <div className="bg-emerald-950 text-emerald-100 rounded-2xl p-6 border border-emerald-900 flex items-start space-x-4 relative overflow-hidden shadow-sm">
                      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-emerald-900/40 translate-x-12 -translate-y-12 blur-md" />
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center flex-shrink-0 text-white shadow-inner">
                        <Award className="w-5.5 h-5.5" />
                      </div>
                      <div className="space-y-1 relative z-10 flex-grow">
                        <span className="text-emerald-400 font-mono text-[9px] uppercase tracking-widest font-bold">
                          Direct Impact audited metric
                        </span>
                        <h4 className="text-white font-sans font-extrabold text-sm tracking-tight">
                          {selectedStory.impactMetric}
                        </h4>
                      </div>
                    </div>
                  )}

                  {/* True written narrative details */}
                  <div className="prose max-w-none text-gray-600 text-sm sm:text-base leading-relaxed space-y-6">
                    <p className="font-sans font-bold text-gray-900 text-base leading-relaxed border-l-4 border-emerald-500 pl-4 py-1 italic bg-emerald-50/25 rounded-r-xl">
                      {selectedStory.excerpt}
                    </p>
                    <p>
                      {selectedStory.content}
                    </p>
                    <p>
                      Through this targeted deployment, GSF coordinates with native engineers and water stewardship councils on a daily basis. Every logistics ledger remains open to external auditors, maintaining our commitment to 100% financial and functional integrity. We thank our public sponsors for securing children's potentials.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

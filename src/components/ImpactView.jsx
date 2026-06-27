/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { regionProjects } from '../data';
import { ActiveView } from '../types';
import { Map, MapPin, Landmark, Award, ArrowRight, Heart, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ImpactView = ({ setActiveView }) => {
  const [selectedProj, setSelectedProj] = useState(regionProjects[0]);

  return (
    <div id="impact-view" className="space-y-0 pt-20">
      {/* 1. INTRO / HERO HEADER */}
      <section id="impact-intro" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-xs uppercase tracking-widest font-bold">
            <Map className="w-3.5 h-3.5" />
            <span>Interactive Surveillance Map</span>
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Our Active Global Operations
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Click on the designated location pins across the synchronized workspace map to inspect budget statistics, active services, and real-time project metrics.
          </p>
        </div>
      </section>

      {/* 2. CORE WORKSPACE: INTERACTIVE MAP + SELECTED DETAILS */}
      <section id="impact-interactive-workspace" className="pb-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Visual Interactive Map (7 Columns) */}
            <div className="lg:col-span-7 bg-emerald-950 rounded-3xl p-6 md:p-8 relative min-h-[400px] lg:min-h-[500px] shadow-lg overflow-hidden flex flex-col justify-between border border-emerald-900">
              {/* Abs grid bg layer */}
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
              
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-emerald-400 font-mono text-[10px] uppercase tracking-widest font-bold">
                  Surveillance Map Interface
                </span>
                <span className="flex items-center space-x-1.5 text-xs text-white/70 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>4 Stations Online</span>
                </span>
              </div>

              {/* Vector Map Pins (Positioned inside relative space) */}
              <div className="relative w-full h-[320px] md:h-[380px] bg-emerald-900/10 rounded-2xl border border-white/[0.03]">
                {/* Simulated World outlines to provide orientation */}
                <div className="absolute inset-0 opacity-10 font-sans font-black flex items-center justify-center text-4xl select-none text-emerald-200 uppercase pointer-events-none tracking-[12px]">
                  GSF Global map
                </div>

                {regionProjects.map((proj) => {
                  const isActive = selectedProj?.id === proj.id;
                  return (
                    <button
                      key={proj.id}
                      id={`map-pin-${proj.id}`}
                      onClick={() => setSelectedProj(proj)}
                      className={`absolute ${proj.topCoords} z-20 group transform -translate-x-1/2 -translate-y-1/2 transition-all focus:outline-none`}
                    >
                      <div className="relative flex items-center justify-center">
                        {/* Ripple circles */}
                        <div className={`absolute w-10 h-10 rounded-full bg-emerald-500/30 transition-all ${
                          isActive ? 'scale-120 animate-ping' : 'scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100'
                        }`} />
                        
                        {/* Pin body */}
                        <div className={`relative p-2.5 rounded-full border transition-all ${
                          isActive
                            ? 'bg-emerald-500 text-white border-white scale-110 shadow-lg'
                            : 'bg-emerald-950 text-emerald-400 border-emerald-500/50 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-white'
                        }`}>
                          <MapPin className="w-4.5 h-4.5" />
                        </div>

                        {/* Hover Name label */}
                        <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white font-mono text-[9px] px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-35 font-semibold">
                          {proj.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="relative z-10 text-emerald-300 font-sans text-[10px] uppercase font-bold tracking-wider">
                Click pins to synch project details
              </div>
            </div>

            {/* Project Details Panel (5 Columns) */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {selectedProj ? (
                  <motion.div
                    key={selectedProj.id}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-md shadow-gray-200/30 h-full flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      {/* Meta */}
                      <div className="flex justify-between items-center">
                        <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider font-bold">
                          {selectedProj.category}
                        </span>
                        <span className="text-gray-400 font-mono text-[10px] uppercase font-bold">
                          Ref: {selectedProj.id}
                        </span>
                      </div>

                      {/* Header block */}
                      <div className="space-y-1.5">
                        <div className="flex items-center space-x-1.5 text-gray-500 font-sans text-xs">
                          <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>{selectedProj.location}</span>
                        </div>
                        <h3 className="font-sans font-extrabold text-2xl text-gray-900 tracking-tight leading-snug">
                          {selectedProj.name}
                        </h3>
                      </div>

                      <p className="text-gray-600 text-sm leading-relaxed">
                        {selectedProj.description}
                      </p>

                      {/* Progress bar statistics */}
                      <div className="space-y-2 pt-2">
                        <div className="flex justify-between text-xs font-mono uppercase font-bold text-gray-500">
                          <span>Target Financing Met</span>
                          <span className="text-emerald-700">{selectedProj.percentageFunded}%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedProj.percentageFunded}%` }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-emerald-600 h-full rounded-full"
                          />
                        </div>
                      </div>

                      {/* Verified stats highlights */}
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 text-xs">
                        <div className="space-y-1">
                          <span className="text-gray-400 block font-mono text-[9px] uppercase tracking-wider leading-none">Status</span>
                          <span className="text-emerald-700 font-sans font-extrabold flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span>Active Field Phase</span>
                          </span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-gray-400 block font-mono text-[9px] uppercase tracking-wider leading-none">Security Design</span>
                          <span className="text-gray-900 font-sans font-bold flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Independent Audit</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Navigation Actions */}
                    <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                      <button
                        id="impact-donate-cta-btn"
                        onClick={() => {
                          setActiveView(ActiveView.GetInvolved);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-1/2 flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/10 hover:shadow-lg transition-all"
                      >
                        <Heart className="w-4 h-4 fill-white/10" />
                        <span>Fund This Project</span>
                      </button>
                      
                      <button
                        id="impact-history-cta-btn"
                        onClick={() => {
                          setActiveView(ActiveView.News);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-1/2 flex items-center justify-center space-x-2 py-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-sans font-semibold text-xs transition-colors"
                      >
                        <span>Read Field Stories</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-md h-full flex flex-col justify-center items-center text-center space-y-4">
                    <MapPin className="w-12 h-12 text-gray-300 animate-bounce" />
                    <h3 className="font-sans font-bold text-lg text-gray-900">Select an Active Project</h3>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto">
                      Click any interactive target point pin across the tactical workspace map to synchronize ledger details.
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

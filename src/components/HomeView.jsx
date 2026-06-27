/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ActiveView } from '../types';
import { stories } from '../data';
import { Shield, BookOpen, Droplet, Activity, ArrowRight, Heart, HeartHandshake, Milestone, Award, FlameKindling } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HomeView = ({ setActiveView, setSelectedStoryId }) => {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  const heroSlides = [
    {
      title: 'High-Integrity Sanctuary for Every Vulnerable Child',
      subtitle: 'Designing earthquake-resistant school shelters, digital learning hubs, and pediatric medical clinics for the next generation.',
      tag: 'Sanctuary & Education',
      cta: 'View Interactive Map',
      view: ActiveView.Impact,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG1ZiXM66xgmWPeNRgNQylxcATDlPJXhAEK9CF_XiPgxMzJZdD2iAhlJj61Ds6ZW0VVjwVTjB7SQsU553Tkp1Va8TaJF3Vxt5Zbsus2cJhqWm46GtHw86oVt1hF7bCmw5BTTLEVicEr_qOTkNAXOi5GDYTJIX9iX6BjOT1TPnvMz49WlZ2pRgUWK9E3bYmQ7QhQTJYN1KXlv9QyYPvNvpK7KKEcaqPyYi25t1PeWXiFNBKg45PRMWc',
    },
    {
      title: 'Solar-Powered Clean Water Wells Delivered Directly',
      subtitle: 'Installing deep boreholes and training local water councils to completely eliminate waterborne illness in East Africa.',
      tag: 'Sustainable Development',
      cta: 'Make Donation',
      view: ActiveView.GetInvolved,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCjzXkbodB6tYYkQTMlB3eNvE-lLeWLPty8TBs9msH9GBHPfp7dXDpyUXa_vv_gZRiy-TEgpc9OABpypMOcQPPpgOP_8wrhR8ORTrm_SZSb9Z8VdE7DS5WW4hkQpekeIunaaxqT3Y-nrowSVetQ9mIboUQFRuFCWFg_tAdyfzZpWSd5tAcTprr6Tyj-xbfTqPgvyxA0i7Nmk0gEuMmB3wy3_j5KeGh3XIS3kLKY89nHSls2E4ZPIRA',
    },
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveHeroSlide((prev) => (prev === 0 ? 1 : 0));
    }, 8000);
    return () => clearInterval(slideInterval);
  }, []);

  const handleStoryClick = (id) => {
    setSelectedStoryId(id);
    setActiveView(ActiveView.News);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const corePillars = [
    {
      icon: <Shield className="w-6 h-6 text-emerald-600" />,
      title: 'Sanctuary Architecture',
      desc: 'We construct earthquake-proof learning centers with concrete reinforcements and independent solar-powered microgrids.',
    },
    {
      icon: <BookOpen className="w-6 h-6 text-emerald-600" />,
      title: 'Education Systems',
      desc: 'Formulating intensive curriculum modules, teacher trainings, and fully connected digital terminals to bypass the digital gap.',
    },
    {
      icon: <Droplet className="w-6 h-6 text-emerald-600" />,
      title: 'Clean Water',
      desc: 'Deploying high-efficiency solar pumps inside deep deep aquifers to secure reliable water lines directly inside village grids.',
    },
    {
      icon: <Activity className="w-6 h-6 text-emerald-600" />,
      title: 'Pediatric Health',
      desc: 'Funding custom off-road pediatric trucks to administer life-saving vaccinations, primary care, and nutrition logs in remote zones.',
    },
  ];

  const stats = [
    { value: '12', label: 'Schools Sanctuary Built' },
    { value: '50+', label: 'Solar Wells Configured' },
    { value: '15,000+', label: 'Children Medical Visits' },
    { value: '100%', label: 'Direct Public Impact Flow' },
  ];

  return (
    <div id="home-view" className="space-y-0 pt-16">
      {/* 1. SLIDER HERO STAGE */}
      <section id="hero-slider-section" className="relative bg-gray-900 text-white min-h-[600px] lg:min-h-[660px] flex items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeHeroSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-black/60 z-10" />
            <img
              src={heroSlides[activeHeroSlide].image}
              alt="GSF Field Target"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center select-none"
            />
          </motion.div>
        </AnimatePresence>

        {/* Content Overlay Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="max-w-3xl space-y-6">
            <span className="inline-block bg-emerald-600/90 text-white font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-bold">
              {heroSlides[activeHeroSlide].tag}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight select-none">
              {heroSlides[activeHeroSlide].title}
            </h1>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl">
              {heroSlides[activeHeroSlide].subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-primary-cta"
                onClick={() => {
                  setActiveView(heroSlides[activeHeroSlide].view);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all"
              >
                <span>{heroSlides[activeHeroSlide].cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="hero-secondary-cta"
                onClick={() => {
                  setActiveView(ActiveView.About);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl border border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold text-sm transition-all"
              >
                <span>About GSF Operations</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-15 flex space-x-3">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              id={`hero-slide-indicator-${idx}`}
              onClick={() => setActiveHeroSlide(idx)}
              className={`w-3.5 h-3.5 rounded-full transition-all ${
                activeHeroSlide === idx ? 'bg-emerald-500 w-8' : 'bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. STATS REVEAL BAR */}
      <section id="stats-banner" className="bg-emerald-950 text-emerald-100 py-12 border-b border-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-1 border-r border-emerald-900 last:border-0 pr-4">
                <span className="block text-3xl md:text-4xl font-extrabold text-white font-sans tracking-tight">
                  {stat.value}
                </span>
                <span className="block text-xs text-emerald-400 font-medium font-mono uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE CORE PILLARS OF CARE */}
      <section id="core-pillars" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-bold">
              The GSF Approach
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              Four Pillars of Sustained Child Sanctuary
            </h2>
            <p className="text-gray-600 text-sm">
              We operate under rigorous field frameworks, deploying highly targeted services directly through local community stewardship councils.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {corePillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-lg hover:border-emerald-500/25 transition-all duration-300 space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
                  {pillar.icon}
                </div>
                <h3 className="font-sans font-bold text-lg text-gray-900">{pillar.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CHRONO HIGHLIGHT STORY SPOTLIGHT */}
      <section id="featured-field-report" className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-6 relative h-[380px] lg:h-[420px] rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50">
              <img
                src={stories[0].image}
                alt={stories[0].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center select-none"
              />
              <div className="absolute top-4 left-4 bg-emerald-600 text-white font-mono text-[9px] uppercase tracking-widest px-3 py-1 rounded-full font-bold">
                Featured Field Report
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-bold">
                {stories[0].category}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {stories[0].title}
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                {stories[0].excerpt}
              </p>

              {/* Dynamic Metric card */}
              <div className="p-4 bg-white border border-gray-100 rounded-2xl flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Award className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h5 className="font-sans font-extrabold text-xs text-gray-900">Verified Direct Impact</h5>
                  <p className="text-xs text-emerald-700 font-semibold mt-0.5">{stories[0].impactMetric}</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  id="featured-story-read-btn"
                  onClick={() => handleStoryClick(stories[0].id)}
                  className="flex items-center space-x-2 py-3.5 px-6 rounded-xl bg-gray-900 hover:bg-emerald-600 text-white font-bold text-xs transition-colors"
                >
                  <span>Read Full Narrative</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. DUAL CTA SECTOR (INVITATION) */}
      <section id="get-involved-banner" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-emerald-950 text-white rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-xl shadow-emerald-950/10">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-emerald-900/30 translate-x-[200px] -translate-y-[150px] blur-2xl" />
            
            <div className="space-y-4 max-w-2xl relative z-10">
              <span className="text-emerald-400 font-mono text-xs uppercase tracking-widest font-bold">
                Join the Stewardship Hub
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
                Ready to Help Us Expand the Child Sanctuary Network?
              </h2>
              <p className="text-emerald-100/80 text-sm md:text-base leading-relaxed">
                Whether you choose to coordinate a recurring financial gift or register inside our global volunteer database, your action fuels immediate child protection.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto relative z-10 flex-shrink-0">
              <button
                id="cta-donate-btn"
                onClick={() => {
                  setActiveView(ActiveView.GetInvolved);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-white text-emerald-950 hover:bg-emerald-50 font-extrabold text-sm shadow-md transition-all"
              >
                <Heart className="w-4.5 h-4.5 fill-emerald-900/10 text-emerald-950" />
                <span>Make a Contribution</span>
              </button>
              <button
                id="cta-volunteer-btn"
                onClick={() => {
                  setActiveView(ActiveView.GetInvolved);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-emerald-800/60 hover:bg-emerald-800 border border-emerald-700 hover:border-emerald-600 text-white font-bold text-sm transition-all"
              >
                <HeartHandshake className="w-4.5 h-4.5 text-white" />
                <span>Apply to Volunteer</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

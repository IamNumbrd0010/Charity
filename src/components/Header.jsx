/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ActiveView } from '../types';
import { Globe, Menu, X, Heart, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header = ({ activeView, setActiveView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', view: ActiveView.Home },
    { label: 'About Us', view: ActiveView.About },
    { label: 'Interactive Map', view: ActiveView.Impact },
    { label: 'Impact Gallery', view: ActiveView.Gallery },
    { label: 'Field Stories', view: ActiveView.News },
    { label: 'Contact', view: ActiveView.Contact },
  ];

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100 py-3.5'
          : 'bg-white/80 backdrop-blur-sm py-5 border-b border-gray-100/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand block */}
        <button
          id="logo-brand-btn"
          onClick={() => handleNavClick(ActiveView.Home)}
          className="flex items-center space-x-2.5 group text-left cursor-pointer animate-none bg-transparent p-0 border-0 outline-none"
        >
          <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/10 group-hover:scale-102 transition-transform duration-300">
            <Globe className="w-4.5 h-4.5" />
          </div>
          <div>
            <span className="block font-sans font-bold text-sm tracking-tight text-gray-900 group-hover:text-emerald-700 transition-colors leading-none">
              GSF Stewardship
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-widest text-emerald-600 font-bold mt-0.5 leading-none">
              Securing Futures
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1.5 text-xs font-semibold">
          {navLinks.map((link) => {
            const isActive = activeView === link.view;
            return (
              <button
                key={link.view}
                id={`nav-link-${link.view}`}
                onClick={() => handleNavClick(link.view)}
                className={`px-3.5 py-2 rounded-xl transition-all relative ${
                  isActive
                    ? 'text-emerald-700 bg-emerald-50/50 font-bold'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Action Button: Get Involved / Donate */}
        <div className="hidden lg:block">
          <button
            id="header-donate-btn"
            onClick={() => handleNavClick(ActiveView.GetInvolved)}
            className="flex items-center space-x-1.5 px-4.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20 transition-all duration-300"
          >
            <Heart className="w-3.5 h-3.5 fill-white/10" />
            <span>Make Donation</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-nav-drawer"
            className="lg:hidden bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-1 gap-2">
                {navLinks.map((link) => {
                  const isActive = activeView === link.view;
                  return (
                    <button
                      key={link.view}
                      id={`mobile-nav-link-${link.view}`}
                      onClick={() => handleNavClick(link.view)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                        isActive
                          ? 'text-emerald-700 bg-emerald-50 font-bold'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>

              {/* Mobile CTA */}
              <div className="pt-4 border-t border-gray-100">
                <button
                  id="mobile-header-donate-btn"
                  onClick={() => handleNavClick(ActiveView.GetInvolved)}
                  className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                >
                  <Heart className="w-4 h-4 fill-white/15" />
                  <span>Make Donation</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

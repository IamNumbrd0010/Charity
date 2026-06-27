/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ActiveView } from '../types';
import { Globe, ArrowRight, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Footer = ({ setActiveView }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setIsSubscribed(true);
    setEmail('');
  };

  const handleNavClick = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-gray-900 text-gray-400 font-sans border-t border-gray-800">
      {/* Top Banner: Newsletter */}
      <div className="max-w-7xl mx-auto px-6 py-12 border-b border-gray-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="text-emerald-500 font-mono text-xs uppercase tracking-widest font-semibold">
              Stay Informed
            </span>
            <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
              Subscribe to GSF Field Reports
            </h3>
            <p className="text-sm text-gray-400 mt-2">
              Receive direct monthly updates, stories of impact, and progress photos from our global operations.
            </p>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form
                  key="subscribe-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    id="newsletter-email-input"
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-grow px-5 py-3.5 rounded-xl bg-gray-800/80 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-all"
                  />
                  <button
                    id="newsletter-submit-btn"
                    type="submit"
                    className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-all"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="subscribe-success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center space-x-3 bg-emerald-950/40 border border-emerald-900/50 rounded-xl p-4 text-emerald-300"
                >
                  <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-sm text-white">Subscription Successful!</p>
                    <p className="text-xs text-emerald-400/80 mt-0.5">
                      Thank you. You will now receive monthly field reports directly from our global projects.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        {/* Foundation Summary */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/10">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <span className="block font-sans font-bold text-base tracking-tight text-white">
                Global Stewardship Foundation
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-widest text-emerald-500 font-semibold leading-none">
                Securing Futures
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            A high-integrity global non-profit organization dedicated to securing the futures and nurturing the potential of vulnerable children through education, sustainable health, and sanctuary.
          </p>
          <div className="flex space-x-4">
            {['Twitter', 'Facebook', 'Instagram', 'LinkedIn'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 text-xs transition-colors"
              >
                {platform[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 lg:col-start-6 space-y-4">
          <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">
            Explore
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                onClick={() => handleNavClick(ActiveView.Home)}
                className="hover:text-white transition-colors animate-none"
              >
                Home Overview
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick(ActiveView.About)}
                className="hover:text-white transition-colors animate-none"
              >
                About Our Board
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick(ActiveView.Impact)}
                className="hover:text-white transition-colors animate-none"
              >
                Interactive Map
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick(ActiveView.Gallery)}
                className="hover:text-white transition-colors animate-none"
              >
                Impact Gallery
              </button>
            </li>
          </ul>
        </div>

        {/* Support Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">
            Engage
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                onClick={() => handleNavClick(ActiveView.News)}
                className="hover:text-white transition-colors animate-none"
              >
                Field Stories
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick(ActiveView.GetInvolved)}
                className="hover:text-white transition-colors animate-none"
              >
                Make Donation
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick(ActiveView.GetInvolved)}
                className="hover:text-white transition-colors animate-none"
              >
                Volunteer Hub
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick(ActiveView.Contact)}
                className="hover:text-white transition-colors animate-none"
              >
                Contact Officers
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">
            Contact
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span>
                1240 Constitution Ave NW,<br />
                Washington, DC 20002, USA
              </span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>+1 (202) 555-0189</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <a href="mailto:contact@globalstewardship.org" className="hover:text-white transition-colors">
                contact@globalstewardship.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Disclaimer */}
      <div className="bg-gray-950 text-xs py-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Global Stewardship Foundation. All rights reserved. Registered 501(c)(3) organization.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Financial Accountability</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

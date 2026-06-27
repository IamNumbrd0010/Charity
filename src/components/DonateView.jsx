/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { donationPresets } from '../data';
import { Heart, Landmark, ShieldAlert, CheckCircle, ArrowRight, User, Mail, DollarSign, Download, Printer, HandHelping } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const DonateView = () => {
  // Donation States
  const [frequency, setFrequency] = useState('once');
  const [selectedPreset, setSelectedPreset] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [receipt, setReceipt] = useState(null);

  // Volunteer States
  const [vFirstName, setVFirstName] = useState('');
  const [vLastName, setVLastName] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vSkill, setVSkill] = useState('education');
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);

  const getActiveAmount = () => {
    if (customAmount) {
      const parsed = parseFloat(customAmount);
      return isNaN(parsed) ? 0 : parsed;
    }
    return selectedPreset;
  };

  const getImpactTranslation = (amount) => {
    if (amount <= 0) return 'Please enter or select a donation amount to view verified impact.';
    if (amount < 30) {
      return `This $${amount} contribution is estimated to supply clean, hot, nutritional lunches for a child for up to ${Math.round(amount / 1.5)} days.`;
    } else if (amount < 50) {
      return `This $${amount} contribution will cover custom textbooks, school backpacks, and educational supply packs for ${Math.round(amount / 17.5)} children.`;
    } else if (amount < 100) {
      return `This $${amount} contribution will secure clean, disease-free water filtration elements for up to ${Math.round(amount / 10)} families for an entire year.`;
    } else if (amount < 250) {
      return `This $${amount} contribution will finance standard pediatric medical diagnostics, critical preventative vaccines, and medicines delivered via GSF mobile trucks.`;
    } else if (amount < 500) {
      return `This $${amount} contribution funds desks, boards, solar battery kits, and primary classroom installations in expanding rural areas.`;
    } else {
      return `This $${amount} contribution directly finances deep agricultural borehole well segments or multi-station computer setups for entire villages.`;
    }
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    const amount = getActiveAmount();
    if (amount <= 0) return;
    if (!firstName || !lastName || !email) return;

    // Generate random mock transaction
    const mockTx = {
      txId: `GSF-TX-${Math.floor(10000000 + Math.random() * 90000000)}`,
      amount,
      frequency,
      name: `${firstName} ${lastName}`,
      email,
      impactDescription: getImpactTranslation(amount),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    };

    setReceipt(mockTx);
  };

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    if (!vFirstName || !vLastName || !vEmail) return;
    setVolunteerSubmitted(true);
  };

  const resetDonation = () => {
    setReceipt(null);
    setFirstName('');
    setLastName('');
    setEmail('');
    setCustomAmount('');
    setSelectedPreset(50);
  };

  return (
    <div id="donate-view" className="space-y-0 pt-20">
      {/* 1. INTRO HEADER */}
      <section id="donate-intro" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-xs uppercase tracking-widest font-bold">
            <Heart className="w-3.5 h-3.5" />
            <span>Support Global Stewardship</span>
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Nurture Potential. Secure Futures.
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Every contribution translates directly into safe schools, solar water boreholes, and pediatric mobile clinic visits. Choose to make a one-time gift or a recurring monthly impact.
          </p>
        </div>
      </section>

      {/* 2. DUAL COLUMNS: DONATION VS VOLUNTEER */}
      <section id="donate-forms" className="pb-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Donation Column (7 Columns) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {!receipt ? (
                  /* ================= ACTIVE DONATION FORM ================= */
                  <motion.div
                    key="donation-form"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="bg-white border border-gray-100 rounded-3xl p-6 md:p-10 shadow-md shadow-gray-200/30 space-y-8"
                  >
                    <div>
                      <h3 className="font-sans font-bold text-xl text-gray-900">
                        Interactive Donation Widget
                      </h3>
                      <p className="font-sans text-xs text-gray-500 mt-0.5">
                        Choose an amount to see its physical output equivalent.
                      </p>
                    </div>

                    {/* Frequency selector */}
                    <div className="flex bg-gray-100 rounded-xl p-1">
                      <button
                        id="freq-once-btn"
                        type="button"
                        onClick={() => setFrequency('once')}
                        className={`w-1/2 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                          frequency === 'once'
                            ? 'bg-white text-gray-900 shadow-sm font-semibold'
                            : 'text-gray-500 hover:text-gray-900'
                        }`}
                      >
                        Give Once
                      </button>
                      <button
                        id="freq-monthly-btn"
                        type="button"
                        onClick={() => setFrequency('monthly')}
                        className={`w-1/2 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                          frequency === 'monthly'
                            ? 'bg-white text-emerald-700 shadow-sm font-semibold'
                            : 'text-gray-500 hover:text-emerald-600'
                        }`}
                      >
                        <span>Give Monthly</span>
                        <span className="bg-emerald-100 text-emerald-700 text-[9px] px-1.5 py-0.5 rounded">Popular</span>
                      </button>
                    </div>

                    {/* Preset Grid */}
                    <div className="space-y-3">
                      <label className="block text-xs font-mono uppercase font-bold text-gray-500">
                        Select Preset Amount (USD)
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                        {donationPresets.map((preset) => {
                          const isSelected = selectedPreset === preset.amount && !customAmount;
                          return (
                            <button
                              key={preset.amount}
                              id={`preset-btn-${preset.amount}`}
                              type="button"
                              onClick={() => {
                                setSelectedPreset(preset.amount);
                                setCustomAmount('');
                              }}
                              className={`py-3.5 rounded-xl border text-sm font-extrabold font-sans transition-all ${
                                isSelected
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/15'
                                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              ${preset.amount}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Custom amount */}
                    <div className="space-y-2">
                      <label className="block text-xs font-mono uppercase font-bold text-gray-500">
                        Or enter a custom amount ($)
                      </label>
                      <div className="relative">
                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input
                          id="custom-amount-input"
                          type="number"
                          placeholder="Other Amount"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setSelectedPreset(0);
                          }}
                          className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm bg-gray-50/50"
                        />
                      </div>
                    </div>

                    {/* Impact Calculator block */}
                    <div className="bg-emerald-950 text-white rounded-2xl p-6 border border-emerald-900 flex items-start space-x-4 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-emerald-900/40 translate-x-12 -translate-y-12 blur-md" />
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center flex-shrink-0 text-white">
                        <Heart className="w-5 h-5 fill-white/10" />
                      </div>
                      <div className="space-y-1 relative z-10 flex-grow">
                        <span className="text-emerald-400 font-mono text-[9px] uppercase tracking-widest font-bold">
                          Direct-Aid Impact translation
                        </span>
                        <p className="text-sm font-semibold leading-relaxed">
                          {getImpactTranslation(getActiveAmount())}
                        </p>
                      </div>
                    </div>

                    {/* Donor Form Details */}
                    <form onSubmit={handleDonateSubmit} className="space-y-4 pt-4 border-t border-gray-100">
                      <h4 className="text-xs font-mono uppercase font-bold text-gray-500 mb-2">
                        Donor Contact Details
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-medium text-gray-700">First Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              id="donor-first-name"
                              type="text"
                              required
                              placeholder="John"
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-medium text-gray-700">Last Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              id="donor-last-name"
                              type="text"
                              required
                              placeholder="Doe"
                              value={lastName}
                              onChange={(e) => setLastName(e.target.value)}
                              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-medium text-gray-700">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            id="donor-email"
                            type="email"
                            required
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                          />
                        </div>
                      </div>

                      {/* Security disclaimers */}
                      <div className="flex items-start space-x-2.5 p-3 bg-gray-50 border border-gray-100 rounded-xl text-[10px] text-gray-500 mt-2">
                        <ShieldAlert className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>
                          Secure 256-bit SSL Payment Gateway. GSF does not persist card credentials. All general public donations map directly into field programs. Registered 501(c)(3) tax deductible.
                        </span>
                      </div>

                      <button
                        id="submit-donation-btn"
                        type="submit"
                        className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20 transition-all duration-300 mt-4"
                      >
                        <Heart className="w-4 h-4 fill-white/10" />
                        <span>Complete ${getActiveAmount()} Donation</span>
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  /* ================= DONATION SUCCESS RECEIPT ================= */
                  <motion.div
                    key="donation-receipt"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-white border border-gray-100 rounded-3xl p-6 md:p-10 shadow-lg shadow-gray-200/40 space-y-8 relative overflow-hidden"
                  >
                    {/* Background seal */}
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-emerald-50/50 translate-x-8 -translate-y-8 border-4 border-emerald-100/30 flex items-center justify-center">
                      <CheckCircle className="w-12 h-12 text-emerald-100" />
                    </div>

                    <div className="text-center space-y-3 pb-6 border-b border-gray-100">
                      <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="font-sans font-bold text-2xl text-gray-900">
                        Thank You, {firstName}!
                      </h3>
                      <p className="text-sm text-gray-500">
                        Your transaction has been securely processed and logged under physical direct-aid operations.
                      </p>
                    </div>

                    {/* Receipt Details Card */}
                    <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 space-y-4 text-xs font-mono">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Transaction ID:</span>
                        <span className="text-gray-900 font-bold">{receipt.txId}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Timestamp:</span>
                        <span className="text-gray-900">{receipt.date}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Payment Status:</span>
                        <span className="text-emerald-600 font-extrabold uppercase">SUCCESS</span>
                      </div>
                      <div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-3">
                        <span className="text-gray-400">Contributor:</span>
                        <span className="text-gray-900 font-sans font-semibold">{receipt.name}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Email:</span>
                        <span className="text-gray-900 font-sans">{receipt.email}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Frequency:</span>
                        <span className="text-gray-900 capitalize font-sans font-medium">{receipt.frequency} Gift</span>
                      </div>
                      <div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-3 text-sm">
                        <span className="text-gray-500 uppercase font-bold">Total Contribution:</span>
                        <span className="text-emerald-700 font-sans font-extrabold text-lg">${receipt.amount}.00 USD</span>
                      </div>
                    </div>

                    {/* Impact outcome translation summary */}
                    <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100 flex items-start space-x-3.5">
                      <Heart className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5 animate-pulse" />
                      <div>
                        <h5 className="font-sans font-extrabold text-xs text-emerald-950">Active Aid Allocation Summary</h5>
                        <p className="text-xs text-emerald-800 leading-relaxed mt-1">
                          {receipt.impactDescription}
                        </p>
                      </div>
                    </div>

                    {/* PDF/Print toolbar */}
                    <div className="flex gap-4 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => alert('Receipt PDF downloaded successfully. (Simulated)')}
                        className="w-1/2 flex items-center justify-center space-x-2 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-sans font-semibold text-xs transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download PDF</span>
                      </button>
                      <button
                        onClick={() => window.print()}
                        className="w-1/2 flex items-center justify-center space-x-2 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-sans font-semibold text-xs transition-colors"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Print Receipt</span>
                      </button>
                    </div>

                    {/* Reset Button */}
                    <div className="pt-2">
                      <button
                        onClick={resetDonation}
                        className="w-full py-3.5 rounded-xl bg-gray-900 hover:bg-emerald-600 text-white font-sans font-bold text-xs transition-colors"
                      >
                        Make another Contribution
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Volunteer Registration (5 Columns) */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {!volunteerSubmitted ? (
                  <motion.div
                    key="volunteer-form"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-md shadow-gray-200/30 space-y-6"
                  >
                    <div className="space-y-1">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <HandHelping className="w-5 h-5" />
                      </div>
                      <h3 className="font-sans font-bold text-lg text-gray-900 pt-2">
                        Volunteer Hub Registration
                      </h3>
                      <p className="font-sans text-xs text-gray-500">
                        Join the GSF Circle to assist in schools, clinics, or borehole drilling networks.
                      </p>
                    </div>

                    <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500">First Name</label>
                          <input
                            id="v-first-name"
                            type="text"
                            required
                            placeholder="Jane"
                            value={vFirstName}
                            onChange={(e) => setVFirstName(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500">Last Name</label>
                          <input
                            id="v-last-name"
                            type="text"
                            required
                            placeholder="Smith"
                            value={vLastName}
                            onChange={(e) => setVLastName(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] uppercase font-mono font-bold text-gray-500">Email Address</label>
                        <input
                          id="v-email"
                          type="email"
                          required
                          placeholder="jane.smith@example.com"
                          value={vEmail}
                          onChange={(e) => setVEmail(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] uppercase font-mono font-bold text-gray-500">Core Specialty / Interest</label>
                        <select
                          id="v-skill-select"
                          value={vSkill}
                          onChange={(e) => setVSkill(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                        >
                          <option value="education">Teaching & Digital Literacy Sanctuary</option>
                          <option value="water">Sustainable Solar Borehole Boring</option>
                          <option value="medical">Mobile Pediatric Clinical Support</option>
                          <option value="admin">Stewardship Events & Regional DC Management</option>
                        </select>
                      </div>

                      <button
                        id="submit-volunteer-btn"
                        type="submit"
                        className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-gray-900 hover:bg-emerald-600 text-white font-bold text-xs transition-colors"
                      >
                        <span>Apply to Volunteer Hub</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="volunteer-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-950 text-white border border-emerald-900 rounded-3xl p-6 md:p-8 shadow-md flex flex-col items-center text-center space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-800 text-emerald-300 flex items-center justify-center shadow-sm">
                      <CheckCircle className="w-6 h-6 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-sans font-bold text-lg text-white">Application Received!</h4>
                      <p className="text-xs text-emerald-200 leading-relaxed">
                        Thank you, {vFirstName}. Our Volunteer coordination officers in Washington, DC, and Nairobi will audit your credentials and contact you with further orientation dispatches.
                      </p>
                    </div>
                    <button
                      onClick={() => setVolunteerSubmitted(false)}
                      className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                    >
                      Return to Registry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

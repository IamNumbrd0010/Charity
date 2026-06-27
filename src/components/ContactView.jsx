/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, ChevronDown, ChevronUp, Send, HelpCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ContactView = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('general');
  const [message, setMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState(null);

  // FAQ Accordion state
  const [openFaq, setOpenFaq] = useState('faq-1');

  const faqs = [
    {
      id: 'faq-1',
      q: 'How does GSF guarantee that 100% of general donations reach children?',
      a: 'We partner with exclusive trustee corporate sponsors who directly fund all administrative costs, logistics, rent, and staff salaries. This guarantees that 100% of public general gifts map onto direct-aid outputs, such as solar water borehole boring, school reconstruction, and pediatric vaccines.',
    },
    {
      id: 'faq-2',
      q: 'Is my financial contribution tax-deductible?',
      a: 'Yes. The Global Stewardship Foundation is a registered 501(c)(3) tax-exempt non-profit organization in the United States. Following your donation, you will receive an official automated tax receipt detailing transaction details, which can be presented for tax filing purposes.',
    },
    {
      id: 'faq-3',
      q: 'How are the schools designed to ensure structural sanctuary?',
      a: 'All reconstruction projects adhere strictly to international seismic protection blueprints. We employ earthquake-resistant structures, deploy robust reinforced concrete foundations, configure eco-friendly solar grids, and construct independent gender-segregated sanitation blocks to establish complete sanctuary environments.',
    },
    {
      id: 'faq-4',
      q: 'How can our institution coordinate a corporate partnership?',
      a: 'Please use our inquiry form and set the inquiry type to "Partnership". Our Director of Stewardship in Washington, DC, will review your details and reach out within 48 hours to discuss tailored corporate trust models.',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !message) return;

    const mockTicket = {
      tckId: `GSF-TCK-${Math.floor(1000000 + Math.random() * 9000000)}`,
      name: `${firstName} ${lastName}`,
      email,
      type: inquiryType.charAt(0).toUpperCase() + inquiryType.slice(1),
    };

    setSubmittedTicket(mockTicket);
  };

  const resetForm = () => {
    setSubmittedTicket(null);
    setFirstName('');
    setLastName('');
    setEmail('');
    setInquiryType('general');
    setMessage('');
  };

  return (
    <div id="contact-view" className="space-y-0 pt-20">
      {/* 1. INTRO HEADER */}
      <section id="contact-intro" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-xs uppercase tracking-widest font-bold">
            <Mail className="w-3.5 h-3.5" />
            <span>Connect With Our Officers</span>
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            How Can We Assist You Today?
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Whether you are general donor seeking tax disclaimers, a journalist looking for field reports, or a global corporation coordinating trust sponsorship, we are here to support.
          </p>
        </div>
      </section>

      {/* 2. DUAL LAYOUT: FORM VS CONTACT DIRECTORIES */}
      <section id="contact-details-form" className="pb-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Inquiry Form Column (7 Columns) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {!submittedTicket ? (
                  /* ================= INQUIRY FORM ================= */
                  <motion.div
                    key="inquiry-form"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-white border border-gray-100 rounded-3xl p-6 md:p-10 shadow-md shadow-gray-200/30 space-y-6"
                  >
                    <div>
                      <h3 className="font-sans font-bold text-xl text-gray-900">
                        Officer Inquiry Form
                      </h3>
                      <p className="font-sans text-xs text-gray-500 mt-0.5">
                        Submit details below and a GSF representative will respond within 24-48 hours.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-medium text-gray-700">First Name</label>
                          <input
                            id="contact-first-name"
                            type="text"
                            required
                            placeholder="John"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-medium text-gray-700">Last Name</label>
                          <input
                            id="contact-last-name"
                            type="text"
                            required
                            placeholder="Doe"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-medium text-gray-700">Email Address</label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="john.doe@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-medium text-gray-700">Inquiry Classification</label>
                        <select
                          id="contact-type-select"
                          value={inquiryType}
                          onChange={(e) => setInquiryType(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                        >
                          <option value="general">General Support & Tax Receipt Questions</option>
                          <option value="partnership">Institutional Corporate Sponsorship & Partnerships</option>
                          <option value="press">Press, Editorial, & Media Inquiries</option>
                          <option value="donation">Dedicated Large-scale Endowments & Assets</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-medium text-gray-700">Message Content</label>
                        <textarea
                          id="contact-message-body"
                          required
                          rows={5}
                          placeholder="Please formulate your specific question here..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                        />
                      </div>

                      <button
                        id="contact-submit-btn"
                        type="submit"
                        className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20 transition-all duration-300"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Support Ticket</span>
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  /* ================= INQUIRY SUCCESS CONFIRMATION ================= */
                  <motion.div
                    key="inquiry-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-lg shadow-gray-200/40 text-center space-y-6 relative overflow-hidden"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-sans font-bold text-2xl text-gray-900">Inquiry Logged!</h3>
                      <p className="text-sm text-gray-500 max-w-md mx-auto">
                        Thank you, {submittedTicket.name}. Your support inquiry has been allocated a unique GSF surveillance ticket number.
                      </p>
                    </div>

                    {/* Ticket details */}
                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-left text-xs font-mono max-w-md mx-auto space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Ticket Ref ID:</span>
                        <span className="text-gray-900 font-bold">{submittedTicket.tckId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Classification:</span>
                        <span className="text-gray-900 font-sans font-medium">{submittedTicket.type} Inquiry</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Allocated To:</span>
                        <span className="text-emerald-700 font-sans font-semibold">GSF DC Headquarters</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                      An email duplicate verification has been transmitted to <strong className="text-gray-700">{submittedTicket.email}</strong>. Our designated regional officers will analyze your notes and reply.
                    </p>

                    <button
                      onClick={resetForm}
                      className="px-6 py-3 rounded-xl bg-gray-900 hover:bg-emerald-600 text-white font-bold text-xs transition-colors"
                    >
                      Return to Inquiry Form
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Support Directories & FAQs (5 Columns) */}
            <div className="lg:col-span-5 space-y-8">
              {/* Regional Directories */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-md shadow-gray-200/30 space-y-6">
                <h4 className="font-sans font-bold text-lg text-gray-900">
                  Global HQ Hubs
                </h4>
                
                <div className="space-y-5 text-sm">
                  <div className="flex items-start space-x-3.5">
                    <MapPin className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h5 className="font-bold text-gray-900 text-xs uppercase font-mono tracking-wider">Washington, DC Office</h5>
                      <p className="text-xs text-gray-500 mt-0.5">1240 Constitution Ave NW, Washington, DC 20002, USA</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <MapPin className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h5 className="font-bold text-gray-900 text-xs uppercase font-mono tracking-wider">Nairobi, Kenya Hub</h5>
                      <p className="text-xs text-gray-500 mt-0.5">Stewardship Block 4, Kitisuru, Nairobi, Kenya</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3.5 border-t border-gray-100 pt-4">
                    <Phone className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0" />
                    <span className="text-xs text-gray-700 font-mono font-semibold">+1 (202) 555-0189</span>
                  </div>

                  <div className="flex items-center space-x-3.5">
                    <Mail className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0" />
                    <a href="mailto:contact@globalstewardship.org" className="text-xs text-emerald-600 hover:underline font-semibold font-sans">
                      contact@globalstewardship.org
                    </a>
                  </div>
                </div>
              </div>

              {/* FAQ Accordions block */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-sans font-bold text-base text-gray-900">
                    Frequently Asked Questions
                  </h4>
                </div>

                <div className="space-y-2">
                  {faqs.map((faq) => {
                    const isOpen = openFaq === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
                      >
                        <button
                          id={`faq-toggle-${faq.id}`}
                          onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                          className="w-full text-left px-5 py-4 flex items-center justify-between font-sans font-bold text-xs text-gray-900 hover:text-emerald-700 transition-colors focus:outline-none"
                        >
                          <span className="max-w-[90%]">{faq.q}</span>
                          {isOpen ? <ChevronUp className="w-4 h-4 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 flex-shrink-0" />}
                        </button>

                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="border-t border-gray-50 bg-gray-50/50"
                            >
                              <p className="px-5 py-4 text-xs text-gray-600 leading-relaxed">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

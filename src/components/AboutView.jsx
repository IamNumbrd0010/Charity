/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ShieldCheck, Award, HeartHandshake, Eye, Users, ChevronRight, Milestone } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutView = () => {
  const [activeTimelineYear, setActiveTimelineYear] = useState('2018');

  const timelineEvents = [
    {
      year: '2018',
      title: 'Foundation Inception',
      desc: 'Formed by a dedicated group of international educators and medical practitioners, establishing our initial focus on school sanctuary safety.',
    },
    {
      year: '2020',
      title: 'The Clean Water Alliance',
      desc: 'Launched our first solar water well initiative in East Africa, delivering drinking water to over 10,000 children and families.',
    },
    {
      year: '2022',
      title: 'Pediatric Medical Expansion',
      desc: 'Successfully deployed mobile vaccine and clinic trucks in rural mountainous terrain to expand direct child health monitoring.',
    },
    {
      year: '2024',
      title: 'Digital Literacy Framework',
      desc: 'Configured modern solar computer terminals and internet links for over 100 rural schools to prepare youth for a tech-driven future.',
    },
  ];

  const boardTrustees = [
    {
      name: 'Dr. Evelyn Martinez',
      role: 'Chairperson of the Board',
      bio: 'Evelyn is a pediatrician with 22 years of experience leading field nutrition operations at international aid assemblies.',
    },
    {
      name: 'Alistair Sterling',
      role: 'Director of Operations',
      bio: 'Alistair manages infrastructure and engineering projects in East Africa, ensuring our well boring operations are structurally flawless.',
    },
    {
      name: 'Rohan Deshmukh',
      role: 'Head of Financial Stewardship',
      bio: 'Rohan acts as the former CFO of global credit organizations, auditing every single dollar to ensure 100% direct-impact efficiency.',
    },
  ];

  const partners = [
    { name: 'Altruist Global', logo: 'AG' },
    { name: 'Apex Foundation', logo: 'AF' },
    { name: 'Nurture Group', logo: 'NG' },
    { name: 'Stewardship Capital', logo: 'SC' },
  ];

  return (
    <div id="about-view" className="space-y-0 pt-20">
      {/* 1. INTRO / MISSION STORY */}
      <section id="about-mission" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Mission Content */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-bold">
                Who We Are
              </span>
              <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Our Mission is to Secure and Nurture Vulnerable Youth
              </h1>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                The Global Stewardship Foundation was established on a simple, uncompromising premise: every single child deserves high-integrity education, sustainable clean water, and safe environments.
              </p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                We believe top-down charity falls short without deep, community-led infrastructure. By training native water committees, designing earthquake-proof learning structures, and launching digital literacy labs, we provide children with tools to rewrite their own destinies.
              </p>

              {/* Core Values Icons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">Total Transparency</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Every financial gift is audited and directly deployed to field projects.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Award className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">Sustainability First</h4>
                    <p className="text-xs text-gray-500 mt-0.5">We design systems with native parts and train local stewards to manage them.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission Image */}
            <div className="lg:col-span-6 relative h-96 rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD87iqR7Rf9i8pcq2vCmD62RlZFni5TTEx_Ap5TKeOUBK1zTkK87Bbs3ZSmkWLa8jBkWtGXe0EIdGg5_B2iiVLi1e-eo-rQWkDty-3sw9EIeI2Hi1leevX2q_l8vwMGDX-0ILplB8zdMqEAVzuSRVvgQDPnKRfBH_Fipf4-MVvk3dfoK-7T00CHlZRTVvzMibJs4RTmwkxJLFN5AIfIlwxQcnUyuOIpwmV2mXWYUo90-sxewpMk2q5"
                alt="Children in Classroom"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center select-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE TRUSTEES / BOARD OF DIRECTORS */}
      <section id="about-board" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Board Image */}
            <div className="lg:col-span-6 order-2 lg:order-1 relative h-96 lg:h-[450px] rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIK8aFX6gtGsN2RbDx5HnDmv0CxegWHpoOWLX_jCyVL2Q0y-_bOg-e3xApTw_bKW_kYZHjdBX4s3PVTUx6BrPFwQwP_x6NUBiXEPa60oRCp8RvwkNL2L5nEaG7GyJN9sTgWxSebw5ouY88XHHl9COyI0gOuKWx3AVpC-Z0Z0gUaxNzZq9i7TX-moClPTVBATSpN8I--tS-u6G06N9fjv4F6dyDfSiX0IqYCd0IR32Ri619zSuK_BG6"
                alt="GSF Trustees Meeting"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-white/70 font-mono text-xs uppercase tracking-wider">Annual Board Meeting</span>
                <p className="text-white font-sans text-sm font-semibold mt-1">Reviewing 2026 Direct Aid Outflow and Allocations</p>
              </div>
            </div>

            {/* Board Information */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-bold">
                Governance & Leadership
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                Our Board of Trustees
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                GSF operates under strict independent oversight from a global board of specialists, educators, and field veterinarians. They ensure 100% of donations map cleanly onto children services.
              </p>

              <div className="space-y-4">
                {boardTrustees.map((trustee, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm flex items-start space-x-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 font-sans font-bold flex items-center justify-center flex-shrink-0">
                      {trustee.name.split(' ')[1][0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">{trustee.name}</h4>
                      <p className="text-xs text-emerald-600 font-medium">{trustee.role}</p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{trustee.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE TIMELINE */}
      <section id="about-timeline" className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-bold">
              Our Journey
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              A History of Sustainable Milestones
            </h2>
            <p className="text-gray-600 text-sm">
              Click on the active years below to view how the Global Stewardship Foundation has expanded operations and scaled child support structures.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            {/* Timeline navigation */}
            <div className="flex items-center justify-between border-b border-gray-200 relative pb-4">
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-100 -z-10" />
              {timelineEvents.map((ev) => {
                const isActive = activeTimelineYear === ev.year;
                return (
                  <button
                    key={ev.year}
                    id={`timeline-year-btn-${ev.year}`}
                    onClick={() => setActiveTimelineYear(ev.year)}
                    className={`font-sans font-extrabold text-lg md:text-xl px-4 py-2 relative transition-all ${
                      isActive ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-700'
                    }`}
                  >
                    {ev.year}
                    {isActive && (
                      <motion.div
                        layoutId="activeTimelineLine"
                        className="absolute bottom-[-17px] left-0 right-0 h-1 bg-emerald-600 rounded-full z-10"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Year Detail Box */}
            <div className="bg-emerald-950 text-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-emerald-900/40 translate-x-12 -translate-y-12 blur-xl" />
              <div className="w-16 h-16 rounded-2xl bg-emerald-600 flex items-center justify-center flex-shrink-0 text-white">
                <Milestone className="w-8 h-8" />
              </div>
              <div className="space-y-3 flex-grow relative z-10">
                <span className="text-emerald-400 font-mono text-xs uppercase tracking-widest font-bold">
                  Milestone Achieved in {activeTimelineYear}
                </span>
                <h3 className="text-2xl font-bold tracking-tight">
                  {timelineEvents.find((e) => e.year === activeTimelineYear)?.title}
                </h3>
                <p className="text-emerald-100 text-sm leading-relaxed max-w-2xl">
                  {timelineEvents.find((e) => e.year === activeTimelineYear)?.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORPORATE PARTNERS SHOWCASE */}
      <section id="about-partners" className="py-20 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Partners Text */}
            <div className="lg:col-span-4 space-y-4">
              <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-bold">
                Synergy & Impact
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                Trustee Partners
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                We partner with select high-integrity global institutions to cover administrative costs, ensuring all public general donor gifts go 100% to field initiatives.
              </p>
            </div>

            {/* Partners Logos Grid */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {partners.map((partner, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center justify-center h-28 space-y-2 group hover:border-emerald-50/30 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-100 font-mono text-xs font-bold text-gray-500 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
                    {partner.logo}
                  </div>
                  <span className="font-sans font-semibold text-xs text-gray-600 group-hover:text-gray-900">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. OPERATIONAL OFFICE SPOTLIGHT */}
      <section id="about-office" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-bold">
                Stewardship Workspace
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
                Operating with High Efficiency and Rigor
              </h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                From our administrative nerve-centers in Washington, DC, and Nairobi, GSF tracks solar well flow metrics, student rosters, vaccine distributions, and financial ledger logs in real-time.
              </p>
              <div className="flex items-center space-x-4 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <Users className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-gray-950">140+ Field Advocates</h4>
                  <p className="text-xs text-emerald-800">Delivering daily child care on the ground.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-80 rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyZnGPaaCjQaF4JFDoYz6hUk8Q5X2cjofcsO7H0yVsMgEw_EsIJyjyDPJ0zOlE9PBCVtnNbHkGDzjHbwStVTua6HEW-s00K555cqbOtyolK7zxdFfYLkQ_oVhZwCs-ElmZhspOdvBBUXRQ89bkzkmoQFsFHhIisd1kW_rZ5hEUDuCio0xlLG-TemfoTWKgjfKBtl_DofumAF_HdGLAYuUwPkKyOoRfXLWvQIcULP7Lh9EJgnUyMnlw"
                alt="Active GSF Office Space"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center select-none"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

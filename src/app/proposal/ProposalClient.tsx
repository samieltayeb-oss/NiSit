'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2,
  ShieldCheck,
  Zap,
  Smartphone,
  Search,
  Eye,
  FileText,
  Calendar,
  Check,
  ArrowRight,
  Printer,
  Sparkles,
  ChevronRight,
  Clock,
  AlertCircle,
  X,
  Mail,
  Phone,
  HelpCircle,
  ExternalLink,
  Award,
  Layers,
  Lock,
  Heart
} from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

const PROPOSAL_CONFIG = {
  id: 'NISIT-DX-2026-01',
  date: 'August 10, 2026',
  validUntil: 'September 10, 2026',
  client: {
    name: 'NiSit Care Homes Inc.',
    location: 'Calgary, Alberta',
  },
  agency: {
    name: 'NEXORA Digital Agency',
    contact: 'sam@nexorayyc.io',
  },
  pricing: {
    standard: 19500,
    launch: 16900,
    optionA: {
      deposit: 8450,
      launch: 8450,
    },
    optionB: {
      deposit: 6760,
      handoff: 5070,
      final: 5070,
    },
    maintenanceMonthly: 495,
    growthMonthly: 950,
  },
}

export default function ProposalClient() {
  const [selectedPaymentOption, setSelectedPaymentOption] = useState<'A' | 'B'>('A')
  const [activeDeliverableTab, setActiveDeliverableTab] = useState<'brand' | 'experience' | 'motion' | 'mobile' | 'conversion' | 'accessibility' | 'seo'>('brand')
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false)
  const [isApprovalSubmitted, setIsApprovalSubmitted] = useState(false)
  const [isSubmittingApproval, setIsSubmittingApproval] = useState(false)
  
  // Modal Form State
  const [approvalForm, setApprovalForm] = useState({
    name: '',
    title: '',
    email: '',
    agreed: false,
  })

  const handlePrint = () => {
    window.print()
  }

  const handleApprovalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!approvalForm.name || !approvalForm.email || !approvalForm.agreed) return

    setIsSubmittingApproval(true)
    try {
      const { submitContact } = await import('@/app/actions/contact')
      await submitContact({
        name: approvalForm.name,
        email: approvalForm.email,
        contactMethod: 'email',
        supportFor: 'myself',
        supportTypes: ['not-sure'],
        funding: 'private',
        message: `[PROPOSAL APPROVAL REQUEST]
Name: ${approvalForm.name}
Title: ${approvalForm.title}
Email: ${approvalForm.email}
Selected Payment Option: Option ${selectedPaymentOption}
Proposal ID: ${PROPOSAL_CONFIG.id}
Investment: CAD $${PROPOSAL_CONFIG.pricing.launch.toLocaleString()}`,
        honeypot: '',
      })
      setIsApprovalSubmitted(true)
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmittingApproval(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-800 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Top Bar for Demo Navigation (Hidden in Print) */}
      <div className="print:hidden bg-slate-900 text-white text-xs py-2.5 px-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold tracking-wide text-slate-300">CONFIDENTIAL COMMERCIAL PROPOSAL</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400">ID: {PROPOSAL_CONFIG.id}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors font-medium cursor-pointer"
            >
              <Printer size={13} />
              <span>Save as PDF / Print</span>
            </button>
            <Link
              href="/"
              className="hover:text-emerald-400 transition-colors text-slate-300 font-medium inline-flex items-center gap-1"
            >
              View Live Website <ExternalLink size={11} />
            </Link>
            <Link
              href="/presentation"
              className="hover:text-emerald-400 transition-colors text-slate-300 font-medium inline-flex items-center gap-1"
            >
              View Transformation Pitch <ExternalLink size={11} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-16 lg:space-y-24">

        {/* HERO SECTION */}
        <header className="relative bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-60 -mr-20 -mt-20 pointer-events-none" />
          
          <div className="relative z-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <Image
                src="/images/logo.png"
                alt="NiSit Care Homes Logo"
                width={150}
                height={50}
                className="h-10 w-auto object-contain"
                priority
              />
              <div className="text-right">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/60 mb-1">
                  DIGITAL EXPERIENCE PROPOSAL
                </span>
                <p className="text-xs text-slate-400 font-mono">Proposal #{PROPOSAL_CONFIG.id}</p>
              </div>
            </div>

            <div className="space-y-4 max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                The Next Chapter of NiSit Starts Here.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                A complete digital transformation designed to elevate trust, improve service discovery, strengthen NiSit’s mobile presence, support accessibility, and create a premium experience for families seeking care.
              </p>
            </div>

            {/* Metadata Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-sm">
              <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Prepared For</p>
                <p className="font-bold text-slate-900">{PROPOSAL_CONFIG.client.name}</p>
                <p className="text-xs text-slate-500">{PROPOSAL_CONFIG.client.location}</p>
              </div>
              <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Prepared By</p>
                <p className="font-bold text-slate-900">{PROPOSAL_CONFIG.agency.name}</p>
                <p className="text-xs text-slate-500">{PROPOSAL_CONFIG.agency.contact}</p>
              </div>
              <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Proposal Terms</p>
                <p className="font-bold text-slate-900">Date: {PROPOSAL_CONFIG.date}</p>
                <p className="text-xs text-slate-500">Valid: {PROPOSAL_CONFIG.validUntil}</p>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 01 — THE OPPORTUNITY */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            <span>01</span>
            <span>Strategic Opportunity</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            More Than a Website Redesign
          </h2>
          <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
            <p>
              Families looking for disability care, senior support, or youth funding in Calgary often form an emotional impression of a care provider before they ever pick up the phone. When a website feels outdated or difficult to navigate, families may hesitate.
            </p>
            <p>
              This project has transformed NiSit Care Homes from a basic informational website into a modern digital platform built around <strong>trust, clarity, accessibility, and conversion</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {[
              { title: 'Immediate Professionalism', desc: 'Communicates care, safety, and operational excellence from the first second.' },
              { title: 'Human & Dignified Care', desc: 'Presents care services through authentic visual storytelling and empathetic language.' },
              { title: 'Mobile Touch Native', desc: 'Engineered specifically for single-thumb mobile browsing on modern smartphones.' },
              { title: 'Clear Service Discovery', desc: 'Structured 14-page hierarchy so families effortlessly find exact care solutions.' },
              { title: 'Search Engine Visibility', desc: 'Comprehensive technical SEO, canonical tags, and structured JSON-LD data.' },
              { title: 'Frictionless Inquiries', desc: 'Multi-step Contact Wizard guiding families smoothly from intent to consultation.' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                    <CheckCircle2 size={18} />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 02 — WHAT WAS DELIVERED (INTERACTIVE SCOPE) */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            <span>02</span>
            <span>Comprehensive Deliverables</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            What Was Delivered
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Every layer of the new digital experience has been custom-designed, engineered, and optimized for NiSit Care Homes.
          </p>

          {/* Interactive Deliverable Tabs */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="flex overflow-x-auto border-b border-slate-100 bg-slate-50/50 p-2 gap-1 scrollbar-none print:hidden">
              {[
                { id: 'brand', label: 'Brand & Creative' },
                { id: 'experience', label: '14 Custom Pages' },
                { id: 'motion', label: 'Care In Motion' },
                { id: 'mobile', label: 'Mobile UX' },
                { id: 'conversion', label: 'Conversion' },
                { id: 'accessibility', label: 'Accessibility' },
                { id: 'seo', label: 'SEO & Tech' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveDeliverableTab(tab.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    activeDeliverableTab === tab.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6 sm:p-8 space-y-8 print:space-y-6">
              <div className={activeDeliverableTab === 'brand' ? 'block' : 'hidden print:block'}>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">Brand & Creative System</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Refined visual identity honoring NiSit’s core mission.</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Complete NiSit color palette calibration</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Typography system (Plus Jakarta Sans + Inter)</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Logo optimization & vector assets</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Bespoke 14-image campaign photography</li>
                  </ul>
                </div>
              </div>

              <div className={activeDeliverableTab === 'experience' ? 'block' : 'hidden print:block'}>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">14 Purpose-Built Digital Pages</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Full information architecture covering every care offering.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-medium text-slate-700">
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">1. Homepage</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">2. About Nisit</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">3. Contact Page</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">4. Funding Guide</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">5. FAQ Center</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">6. Children & Youth</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">7. Adult Support</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">8. Senior Care</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">9. Daily Care</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">10. Life Skills</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">11. Home & Meal</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">12. Community Access</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">13. Work & Volunteer</span>
                    <span className="p-2 rounded-lg bg-slate-50 border border-slate-100">14. Residential Care</span>
                  </div>
                </div>
              </div>

              <div className={activeDeliverableTab === 'motion' ? 'block' : 'hidden print:block'}>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">“Care In Motion” Interactive System</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Restrained, high-end motion designed to build emotional resonance.</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Choreographed cinematic hero entrance</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Pinned hero-to-content transition</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Scroll-driven Life Stages narrative</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Interactive Services Ecosystem</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Microinteractions on major buttons & CTAs</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Decoupled footer reveal transform</li>
                  </ul>
                </div>
              </div>

              <div className={activeDeliverableTab === 'mobile' ? 'block' : 'hidden print:block'}>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">Mobile Experience Rebuild</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Designed intentionally for touch — not simply scaled down from desktop.</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Full-screen mobile navigation sheet</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Persistent sticky bottom conversion bar</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Horizontal snap-scroll Services carousel</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> iOS safe-area inset compliance</li>
                  </ul>
                </div>
              </div>

              <div className={activeDeliverableTab === 'conversion' ? 'block' : 'hidden print:block'}>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">Lead Conversion Engine</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Guided pathways to turn family interest into consultations.</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Multi-step Contact Wizard</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Next.js Server Action architecture</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Invisible honeypot spam protection</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Resend integration readiness</li>
                  </ul>
                </div>
              </div>

              <div className={activeDeliverableTab === 'accessibility' ? 'block' : 'hidden print:block'}>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">Accessibility Foundation</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Designed and tested toward WCAG 2.2 AA standards.</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> 4.5:1 minimum color contrast ratio</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Full keyboard navigation support</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> OS-level reduced-motion enforcement</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Screen-reader semantic structure</li>
                  </ul>
                </div>
              </div>

              <div className={activeDeliverableTab === 'seo' ? 'block' : 'hidden print:block'}>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">Technical SEO & Infrastructure</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Built for search visibility and rapid performance.</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Unique metadata for all 14 pages</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Canonical URLs & OpenGraph tags</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> LocalBusiness, Service & FAQ schema</li>
                    <li className="flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Dynamic XML sitemap & robots.txt</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03 — BEFORE / AFTER VALUE */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            <span>03</span>
            <span>Value Comparison</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Before vs. Now
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-100/80 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-200/80 px-3 py-1 rounded-full">
                PREVIOUS DIGITAL PRESENCE
              </span>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Basic informational website layout</li>
                <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Limited visual storytelling & stock imagery</li>
                <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Standard desktop-only presentation</li>
                <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Limited service depth & navigation</li>
                <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Basic inquiry contact form</li>
              </ul>
            </div>

            <div className="bg-emerald-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600 rounded-full blur-3xl opacity-20 pointer-events-none" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-800/80 px-3 py-1 rounded-full border border-emerald-700">
                NEW NISIT PLATFORM
              </span>
              <ul className="space-y-3 text-sm text-emerald-100 relative z-10">
                <li className="flex items-start gap-2"><Check size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Premium digital brand identity</li>
                <li className="flex items-start gap-2"><Check size={16} className="text-emerald-400 shrink-0 mt-0.5" /> 14-page custom service architecture</li>
                <li className="flex items-start gap-2"><Check size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Bespoke 14-photo campaign system</li>
                <li className="flex items-start gap-2"><Check size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Touch-first mobile product experience</li>
                <li className="flex items-start gap-2"><Check size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Multi-step guided Contact Wizard</li>
                <li className="flex items-start gap-2"><Check size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Technical SEO & WCAG 2.2 AA foundation</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 04 — BUSINESS OUTCOMES */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            <span>04</span>
            <span>Strategic Outcomes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Built to Strengthen How NiSit Is Perceived
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: 'TRUST', text: 'Premium presentation helps families feel confidence before making first contact.' },
              { icon: Eye, title: 'CLARITY', text: 'Care services are structured logically, making them effortless to discover.' },
              { icon: Heart, title: 'ACCESSIBILITY', text: 'Designed around inclusive interaction, readable copy, and clear focus states.' },
              { icon: Smartphone, title: 'MOBILE', text: 'Intentionally optimized for mobile phones — where most families browse first.' },
              { icon: Search, title: 'DISCOVERABILITY', text: 'Technical SEO provides search engines structured data to understand offerings.' },
              { icon: Zap, title: 'CONVERSION', text: 'Clear calls-to-action and guided inquiry paths turn visitors into consultations.' },
            ].map((outcome) => (
              <div key={outcome.title} className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3">
                <outcome.icon className="w-6 h-6 text-emerald-700" />
                <h3 className="font-bold text-slate-900 text-sm tracking-wide">{outcome.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{outcome.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 05 — TECHNOLOGY FOUNDATION */}
        <section className="bg-slate-900 text-white p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Layers size={16} />
            <span>Built for the Long Term</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-300 text-xs sm:text-sm">
            <div>
              <p className="font-bold text-white mb-1 text-base">Next.js 15 & React 19</p>
              <p>Modern Server Components delivering ultra-fast page loads and automatic static optimization.</p>
            </div>
            <div>
              <p className="font-bold text-white mb-1 text-base">Tailwind CSS & Motion</p>
              <p>Utility-first styling paired with Framer Motion & GSAP for smooth 60fps animations.</p>
            </div>
            <div>
              <p className="font-bold text-white mb-1 text-base">Maintainable Architecture</p>
              <p>Clean, modular TypeScript codebase designed for simple long-term maintenance and updates.</p>
            </div>
          </div>
        </section>

        {/* SECTION 06 & 07 — INVESTMENT & PAYMENT STRUCTURE */}
        <section className="space-y-8" id="investment">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            <span>05</span>
            <span>Commercial Investment</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Investment Summary
          </h2>

          <div className="bg-white rounded-3xl border-2 border-emerald-500 shadow-xl overflow-hidden">
            <div className="bg-emerald-900 text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative">
              <div className="space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-800 px-3 py-1 rounded-full">
                  PREFERRED LAUNCH OFFER
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold">Complete Digital Transformation</h3>
                <p className="text-xs sm:text-sm text-emerald-200 max-w-md">
                  Includes full 14-page platform, campaign photography system, mobile UX rebuild, and launch support.
                </p>
              </div>

              <div className="text-left md:text-right space-y-1">
                <p className="text-xs text-emerald-300 uppercase tracking-wider font-semibold">Standard Project Value</p>
                <p className="text-lg text-emerald-300/60 line-through font-bold">CAD ${PROPOSAL_CONFIG.pricing.standard.toLocaleString()}</p>
                <p className="text-xs text-emerald-300 uppercase tracking-wider font-semibold pt-1">Preferred Launch Investment</p>
                <p className="text-4xl sm:text-5xl font-black text-white">
                  CAD ${PROPOSAL_CONFIG.pricing.launch.toLocaleString()}
                </p>
              </div>
            </div>

            {/* PAYMENT STRUCTURE SELECTOR */}
            <div className="p-6 sm:p-10 space-y-6">
              <h4 className="font-bold text-slate-900 text-base">Select Preferred Payment Schedule:</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* OPTION A */}
                <div
                  onClick={() => setSelectedPaymentOption('A')}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedPaymentOption === 'A'
                      ? 'border-emerald-700 bg-emerald-50/50 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-slate-900 text-base">Option A — Standard (50 / 50)</span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedPaymentOption === 'A' ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-300'}`}>
                      {selectedPaymentOption === 'A' && <Check size={12} />}
                    </div>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <div className="flex justify-between py-1 border-b border-slate-200/60">
                      <span>50% Project Approval / Deposit:</span>
                      <strong className="text-slate-900">CAD ${PROPOSAL_CONFIG.pricing.optionA.deposit.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span>50% Production Launch / Transfer:</span>
                      <strong className="text-slate-900">CAD ${PROPOSAL_CONFIG.pricing.optionA.launch.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>

                {/* OPTION B */}
                <div
                  onClick={() => setSelectedPaymentOption('B')}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedPaymentOption === 'B'
                      ? 'border-emerald-700 bg-emerald-50/50 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-slate-900 text-base">Option B — Flexible (40 / 30 / 30)</span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedPaymentOption === 'B' ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-300'}`}>
                      {selectedPaymentOption === 'B' && <Check size={12} />}
                    </div>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <div className="flex justify-between py-1 border-b border-slate-200/60">
                      <span>40% Project Approval:</span>
                      <strong className="text-slate-900">CAD ${PROPOSAL_CONFIG.pricing.optionB.deposit.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200/60">
                      <span>30% Production Handoff:</span>
                      <strong className="text-slate-900">CAD ${PROPOSAL_CONFIG.pricing.optionB.handoff.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span>30% 30-Days Post-Launch:</span>
                      <strong className="text-slate-900">CAD ${PROPOSAL_CONFIG.pricing.optionB.final.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 08 & 09 — WHAT IS INCLUDED / NOT INCLUDED */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-600" size={20} />
              What Is Included at Launch
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2"><Check size={14} className="text-emerald-600 mt-1 shrink-0" /> Full 14-page Next.js digital platform</li>
              <li className="flex items-start gap-2"><Check size={14} className="text-emerald-600 mt-1 shrink-0" /> Bespoke campaign photography system</li>
              <li className="flex items-start gap-2"><Check size={14} className="text-emerald-600 mt-1 shrink-0" /> Vercel production deployment & SSL setup</li>
              <li className="flex items-start gap-2"><Check size={14} className="text-emerald-600 mt-1 shrink-0" /> Environment variable & Resend activation support</li>
              <li className="flex items-start gap-2"><Check size={14} className="text-emerald-600 mt-1 shrink-0" /> GA4 / GTM tracking configuration guidance</li>
              <li className="flex items-start gap-2"><Check size={14} className="text-emerald-600 mt-1 shrink-0" /> Technical documentation & code handoff</li>
            </ul>
          </div>

          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200/80 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <AlertCircle className="text-slate-500" size={20} />
              Not Included / Third-Party Items
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Paid advertising campaign budgets (Google/Meta)</li>
              <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Professional legal audit or custom legal drafting</li>
              <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Domain renewal fees (standard annual domain costs)</li>
              <li className="flex items-start gap-2"><span className="text-slate-400 font-bold">•</span> Resend / email provider fees above free tiers</li>
            </ul>
          </div>
        </section>

        {/* SECTION 10 — OPTIONAL ONGOING SUPPORT */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            <span>06</span>
            <span>Optional Ongoing Care</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Post-Launch Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">CARE & MAINTENANCE</span>
                <p className="text-3xl font-bold text-slate-900">CAD $495 <span className="text-xs font-normal text-slate-500">/ month</span></p>
                <p className="text-xs text-slate-600">Essential technical maintenance and peace of mind.</p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-2">
                  <li className="flex items-center gap-2"><Check size={14} className="text-emerald-600" /> Next.js & dependency updates</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-emerald-600" /> Security monitoring & uptime checks</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-emerald-600" /> Minor text & phone content updates</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-emerald-600" /> Monthly website health check</li>
                </ul>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-lg space-y-4 flex flex-col justify-between relative overflow-hidden">
              <div className="space-y-3 relative z-10">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">DIGITAL GROWTH</span>
                <p className="text-3xl font-bold text-white">CAD $950 <span className="text-xs font-normal text-slate-400">/ month</span></p>
                <p className="text-xs text-slate-300">Continuous local SEO and conversion optimization.</p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-200 pt-2">
                  <li className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> Everything in Care & Maintenance</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> Local SEO & Google Business Profile support</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> Monthly analytics summary & recommendations</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> Landing page optimizations for Calgary search</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 11 & 12 — PROJECT STATUS & TIMELINE */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Development Status: Complete</h3>
              <p className="text-xs text-slate-500">All core engineering, mobile pass, and performance passes are finished.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              <CheckCircle2 size={14} /> READY FOR LAUNCH
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {['Design', 'Development', 'Mobile UX', 'Motion', 'SEO Base', 'Accessibility', 'QA Audit', 'Production Build'].map((item) => (
              <div key={item} className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 text-emerald-900 font-semibold flex items-center gap-2">
                <Check size={13} className="text-emerald-700" /> {item}: 100%
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Launch Timeline (2-3 Business Days Post-Approval)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <strong className="block text-slate-900 mb-1">Day 1: Approval & Credentials</strong>
                Commercial authorization + receipt of final Resend API keys.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <strong className="block text-slate-900 mb-1">Day 2: Verification</strong>
                Production credential configuration + DNS setup.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <strong className="block text-slate-900 mb-1">Day 3: Final Launch</strong>
                Domain pointing + live production verification.
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 14 — FINAL APPROVAL CTA */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-14 text-center space-y-8 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-4 py-1.5 rounded-full border border-emerald-800">
              FINAL AUTHORIZATION
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Ready to Launch the New NiSit?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              A digital experience designed to reflect the quality, care, and ambition of NiSit Care Homes Inc.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsApprovalModalOpen(true)}
                className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-base shadow-lg hover:shadow-xl transition-all cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>APPROVE PROPOSAL</span>
                <ArrowRight size={18} />
              </button>
              <a
                href={`mailto:sam@nexora.io?subject=Discussion%20regarding%20NiSit%20Proposal%20${PROPOSAL_CONFIG.id}`}
                className="px-8 py-4 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-base border border-slate-700 transition-all cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>DISCUSS PROPOSAL</span>
              </a>
            </div>
          </div>
        </section>

      </div>

      {/* APPROVAL MODAL (Hidden in Print) */}
      <AnimatePresence>
        {isApprovalModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 print:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsApprovalModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 z-10 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Proposal Authorization Request</h3>
                  <p className="text-xs text-slate-500">Proposal ID: {PROPOSAL_CONFIG.id}</p>
                </div>
                <button
                  onClick={() => setIsApprovalModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {isApprovalSubmitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">Approval Request Received</h4>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Thank you, {approvalForm.name}. NEXORA Digital Agency has received your proposal authorization. We will be in touch immediately to confirm launch steps!
                  </p>
                  <button
                    onClick={() => setIsApprovalModalOpen(false)}
                    className="btn btn-secondary w-full"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApprovalSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={approvalForm.name}
                      onChange={(e) => setApprovalForm({ ...approvalForm, name: e.target.value })}
                      placeholder="e.g. Executive Officer / Owner"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Title / Role *</label>
                    <input
                      type="text"
                      required
                      value={approvalForm.title}
                      onChange={(e) => setApprovalForm({ ...approvalForm, title: e.target.value })}
                      placeholder="e.g. Chief Executive Officer"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={approvalForm.email}
                      onChange={(e) => setApprovalForm({ ...approvalForm, email: e.target.value })}
                      placeholder="email@nisitcare.ca"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={approvalForm.agreed}
                        onChange={(e) => setApprovalForm({ ...approvalForm, agreed: e.target.checked })}
                        className="mt-1 w-4 h-4 rounded text-emerald-600 border-slate-300 focus:ring-emerald-500"
                      />
                      <span className="text-xs text-slate-600 leading-relaxed">
                        I confirm authorization to proceed with the NiSit Care Homes Digital Transformation based on the CAD ${PROPOSAL_CONFIG.pricing.launch.toLocaleString()} investment and Payment Option {selectedPaymentOption}.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingApproval || !approvalForm.name || !approvalForm.email || !approvalForm.agreed}
                    className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isSubmittingApproval ? 'Submitting Authorization...' : 'CONTINUE WITH APPROVAL'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  )
}

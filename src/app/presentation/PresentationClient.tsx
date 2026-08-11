'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Accessibility,
  Search,
  Smartphone,
  Users,
  Zap,
  Heart,
  Sparkles,
  DollarSign,
  ShieldCheck,
  Award,
  Layers,
  BarChart3,
  ExternalLink,
  ChevronRight,
  Calculator,
  Lock,
  Check
} from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

// ============================================================
// MARKET PRICING COMPARISON DATA (Calgary & Canadian Market)
// ============================================================

const MARKET_COMPARISON = [
  {
    category: 'Brand Strategy & Visual Identity System',
    calgaryAgency: '$6,500 CAD',
    nexoraIncluded: true,
    detail: 'Color tokens, typography scale, logo vectorization & asset optimization.',
  },
  {
    category: '14-Page Custom Web Engineering (Next.js 15 & React 19)',
    calgaryAgency: '$18,500 CAD',
    nexoraIncluded: true,
    detail: 'Zero templates. Custom React components, dynamic routes, SSG/SSR performance.',
  },
  {
    category: 'Bespoke Campaign Photography & Art Direction',
    calgaryAgency: '$5,500 CAD',
    nexoraIncluded: true,
    detail: '14 multi-demographic custom photos representing children, youth, adults & seniors.',
  },
  {
    category: '“Care In Motion” Interaction Design (GSAP & Framer)',
    calgaryAgency: '$7,000 CAD',
    nexoraIncluded: true,
    detail: 'ScrollTrigger pinned transitions, cross-fades, editorial typography & microinteractions.',
  },
  {
    category: 'Mobile Touch UX & Safe-Area Rebuild',
    calgaryAgency: '$5,000 CAD',
    nexoraIncluded: true,
    detail: 'Touch-first carousel, mobile navigation sheet, floating safe-area action bar.',
  },
  {
    category: 'Technical Local SEO Architecture & 9-Doc Master Audit',
    calgaryAgency: '$4,500 CAD',
    nexoraIncluded: true,
    detail: 'JSON-LD schemas, sitemap, robots, canonicals, 301 map & 6-mo Calgary roadmap.',
  },
  {
    category: 'WCAG 2.2 AA Accessibility Engineering',
    calgaryAgency: '$3,500 CAD',
    nexoraIncluded: true,
    detail: 'Contrast ratio compliance, keyboard navigation focus rings, reduced-motion fallback.',
  },
  {
    category: 'Multi-Step Server-Action Lead Engine (ContactWizard)',
    calgaryAgency: '$4,000 CAD',
    nexoraIncluded: true,
    detail: 'Interactive 4-step wizard, server validation, spam protection & Resend API integration.',
  },
]

const TOTAL_CALGARY_MARKET_MIN = 54500
const NEXORA_LAUNCH_PRICE = 16900
const TOTAL_SAVINGS = TOTAL_CALGARY_MARKET_MIN - NEXORA_LAUNCH_PRICE

interface SlideProps {
  children: React.ReactNode
  bg?: string
  className?: string
  id?: string
}

function Slide({ children, bg = 'bg-slate-900', className = '', id }: SlideProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      id={id}
      ref={ref}
      className={`min-h-screen flex flex-col justify-center py-20 lg:py-28 relative overflow-hidden ${bg} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  )
}

export default function PresentationClient() {
  const [activeTab, setActiveTab] = useState<'market' | 'savings' | 'roi'>('market')
  const [roiIntakesPerYear, setRoiIntakesPerYear] = useState<number>(2)

  // Average estimated lifetime annual revenue per family care intake in Alberta (PDD/FSCD/Private)
  const ESTIMATED_INTAKE_VALUE = 24000 
  const totalCalculatedRevenue = roiIntakesPerYear * ESTIMATED_INTAKE_VALUE
  const netRoiMultiplier = Math.round((totalCalculatedRevenue / NEXORA_LAUNCH_PRICE) * 10) / 10

  return (
    <div className="bg-slate-950 text-white font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">
      
      {/* NAVIGATION BAR */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="font-bold text-[11px] sm:text-xs uppercase tracking-wider text-slate-300 truncate">
              NEXORA EXECUTIVE PITCH
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <Link
              href="/"
              className="text-[11px] sm:text-xs font-semibold text-slate-300 hover:text-white transition-colors hidden sm:flex items-center gap-1"
            >
              Live Site <ExternalLink size={11} />
            </Link>
            <Link
              href="/proposal"
              className="px-3.5 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-[11px] sm:text-xs transition-all shadow-md whitespace-nowrap"
            >
              Proposal →
            </Link>
          </div>
        </div>
      </div>

      {/* 1. TITLE / COVER SLIDE */}
      <Slide bg="bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-extrabold uppercase tracking-widest mb-8">
            <Sparkles size={14} />
            <span>Executive Transformation Strategy</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08] mb-8 max-w-4xl">
            Why NiSit Deserves a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-orange-400">World-Class</span> Digital Presence.
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed mb-12">
            A comprehensive commercial deep-dive into NiSit Care Homes’ digital transformation, Canadian agency market rates, real cost savings, and lifetime lead value.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm max-w-3xl">
            <div>
              <p className="text-xs text-slate-400 font-medium">Prepared For</p>
              <p className="font-bold text-white text-sm">NiSit Care Homes Inc.</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Prepared By</p>
              <p className="font-bold text-white text-sm">NEXORA Digital</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Calgary Market Value</p>
              <p className="font-bold text-emerald-400 text-sm">$54,500 CAD</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">NEXORA Launch Investment</p>
              <p className="font-extrabold text-orange-400 text-sm">$16,900 CAD</p>
            </div>
          </div>
        </div>
      </Slide>

      {/* 2. THE CALGARY CARE MARKET REALITY */}
      <Slide bg="bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 w-full space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-3.5 py-1 rounded-full border border-emerald-800/60">
              01 / MARKET CONTEXT
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              In Calgary Care, Trust Is Decision #1.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              When a family seeks disability care for a child under FSCD, an adult under PDD, or home support for an aging parent, they don’t compare basic features. They look for <strong>unshakeable trust, safety, dignity, and warmth.</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center font-bold">
                ✕
              </div>
              <h3 className="text-lg font-bold text-white">The Generic Template Trap</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Standard $3k-$5k agency site templates use sterile stock images, rigid forms, and zero emotional resonance. Families bounce within 4 seconds.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-400 flex items-center justify-center">
                <Smartphone size={22} />
              </div>
              <h3 className="text-lg font-bold text-white">The Mobile Reality Gap</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Over 72% of Calgary families search for care on smartphones. Desktop-only designs feel cramped, frustrating single-thumb browsing.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-emerald-950/60 border border-emerald-600/40 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">The NEXORA Benchmark</h3>
              <p className="text-xs text-emerald-200 leading-relaxed">
                A custom 14-page platform with cinematic photography, human motion, touch-native UX, and instant consultation intake.
              </p>
            </div>
          </div>
        </div>
      </Slide>

      {/* 3. VISUAL ART DIRECTION & PHOTOGRAPHY SHOWCASE */}
      <Slide bg="bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 w-full space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-3.5 py-1 rounded-full border border-emerald-800/60">
                02 / CREATIVE ASSETS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Bespoke Photography Campaign
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                NiSit received a 14-image visual campaign tailored across every care demographic.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span>Explore All Images Live</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Children & Youth', image: '/images/children-youth-new.jpg', tag: 'FSCD Support' },
              { title: 'Adult Independence', image: '/images/adult-independence-new.jpg', tag: 'PDD Support' },
              { title: 'Senior Companionship', image: '/images/senior-care-new.jpg', tag: 'Private Pay' },
              { title: 'Community Access', image: '/images/community-access-new.jpg', tag: 'Social Outings' },
            ].map((card) => (
              <div key={card.title} className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 aspect-[4/3] sm:aspect-[3/4]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-4 flex flex-col justify-end">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 rounded-full w-max mb-1 border border-slate-700">
                    {card.tag}
                  </span>
                  <p className="font-bold text-white text-base">{card.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Slide>

      {/* 4. DEEP-DIVE CALGARY AGENCY PRICE COMPARISON */}
      <Slide bg="bg-slate-900" id="pricing-comparison">
        <div className="max-w-6xl mx-auto px-6 w-full space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-3.5 py-1 rounded-full border border-emerald-800/60">
              03 / MARKET COST ANALYSIS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Calgary & Canadian Market Agency Pricing
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              What leading digital agencies in Calgary and Canada quote for equivalent enterprise-grade web development, custom interaction design, and local SEO engineering.
            </p>
          </div>

          {/* Detailed Pricing Table */}
          <div className="bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
            <div className="grid grid-cols-12 bg-slate-900/90 p-4 border-b border-slate-800 text-xs font-extrabold uppercase tracking-wider text-slate-400">
              <div className="col-span-6 sm:col-span-7">Project Scope Deliverable</div>
              <div className="col-span-3 sm:col-span-3 text-right">Calgary Market Rate</div>
              <div className="col-span-3 sm:col-span-2 text-center">NEXORA Status</div>
            </div>

            <div className="divide-y divide-slate-800/60 text-xs sm:text-sm">
              {MARKET_COMPARISON.map((row) => (
                <div key={row.category} className="grid grid-cols-12 p-4 items-center hover:bg-slate-900/40 transition-colors">
                  <div className="col-span-6 sm:col-span-7 space-y-1">
                    <p className="font-bold text-white">{row.category}</p>
                    <p className="text-[11px] text-slate-400 hidden sm:block">{row.detail}</p>
                  </div>
                  <div className="col-span-3 sm:col-span-3 text-right font-mono font-bold text-slate-300">
                    {row.calgaryAgency}
                  </div>
                  <div className="col-span-3 sm:col-span-2 text-center">
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800/60">
                      <Check size={12} /> INCLUDED
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Comparison Footer */}
            <div className="bg-slate-900 p-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center sm:text-left">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Total Canadian Agency Value</p>
                <p className="text-2xl font-black text-slate-300 font-mono">${TOTAL_CALGARY_MARKET_MIN.toLocaleString()} CAD</p>
              </div>

              <div className="space-y-1 text-center sm:text-right">
                <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold">NEXORA Preferred Launch Offer</p>
                <p className="text-4xl font-black text-emerald-400 font-mono">${NEXORA_LAUNCH_PRICE.toLocaleString()} CAD</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                <p className="text-xs text-emerald-300 uppercase font-bold tracking-wider">Direct CEO Savings</p>
                <p className="text-2xl font-extrabold text-white font-mono">${TOTAL_SAVINGS.toLocaleString()} CAD</p>
                <p className="text-[10px] text-emerald-400 font-medium">67.5% Off Calgary Market Rate</p>
              </div>
            </div>
          </div>
        </div>
      </Slide>

      {/* 5. INTERACTIVE ROI & CARE CLIENT CALCULATOR */}
      <Slide bg="bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 w-full space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-3.5 py-1 rounded-full border border-emerald-800/60">
              04 / RETURN ON INVESTMENT
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Interactive ROI & Lead Value Modeling
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              In the Alberta care sector, a single client supported through PDD, FSCD, or private care represents long-term recurring revenue. Adjust the slider to see how fast the platform pays for itself.
            </p>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-slate-300">New Client Intakes Enabled Per Year:</span>
                  <span className="text-2xl text-emerald-400 font-mono font-black">{roiIntakesPerYear} Care Clients</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={roiIntakesPerYear}
                  onChange={(e) => setRoiIntakesPerYear(parseInt(e.target.value))}
                  className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>1 Client</span>
                  <span>5 Clients</span>
                  <span>10 Clients</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-400 leading-relaxed space-y-1">
                <p className="font-bold text-white">Alberta Care Market Metric Assumptions:</p>
                <p>• Estimated average annual care contract value: <strong>$24,000 CAD / year</strong></p>
                <p>• Initial investment: <strong>$16,900 CAD</strong> (One-time preferred launch price)</p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-emerald-950 to-slate-950 p-6 sm:p-8 rounded-2xl border border-emerald-500/30 text-center space-y-4">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-emerald-300 font-extrabold">Estimated Additional Annual Revenue</p>
                <p className="text-3xl sm:text-4xl font-black text-white font-mono">${totalCalculatedRevenue.toLocaleString()} CAD</p>
              </div>

              <div className="pt-4 border-t border-emerald-800/50 flex items-center justify-between text-xs">
                <span className="text-emerald-200 font-medium">Investment Payback Ratio:</span>
                <span className="font-black text-emerald-400 text-xl font-mono">{netRoiMultiplier}x Return</span>
              </div>
            </div>
          </div>
        </div>
      </Slide>

      {/* 6. CARE IN MOTION & TECHNICAL SHOWCASE */}
      <Slide bg="bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 w-full space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-3.5 py-1 rounded-full border border-emerald-800/60">
              05 / ENGINEERING EXCELLENCE
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Enterprise Technology Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Next.js 15 & React 19', desc: 'Server components with static prerendering for sub-second load speeds.', icon: Zap },
              { title: 'Care In Motion GSAP', desc: 'ScrollTrigger pinned narrative timelines without scroll trapping.', icon: Layers },
              { title: 'Touch-Native Mobile UX', desc: 'Horizontal snap carousels and safe-area inset floating CTA bars.', icon: Smartphone },
              { title: 'WCAG 2.2 AA Accessibility', desc: 'Full keyboard navigation, high contrast ratio, and screen reader support.', icon: Accessibility },
            ].map((tech) => (
              <div key={tech.title} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <tech.icon className="w-8 h-8 text-emerald-400" />
                <h3 className="font-bold text-white text-base">{tech.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Slide>

      {/* 7. FINAL COMMERCIAL AUTHORIZATION CTA */}
      <Slide bg="bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 w-full">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-4 py-1.5 rounded-full border border-emerald-800">
            READY TO LAUNCH
          </span>
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Authorize the NiSit Commercial Proposal
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Everything is complete, engineered, and ready for domain cutover. Review the final proposal to confirm commercial terms.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/proposal"
              className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base transition-all shadow-xl inline-flex items-center justify-center gap-2"
            >
              <span>VIEW COMMERCIAL PROPOSAL</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/"
              className="px-8 py-4 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-base border border-slate-700 transition-all inline-flex items-center justify-center gap-2"
            >
              <span>EXPLORE LIVE SITE</span>
            </Link>
          </div>
        </div>
      </Slide>

    </div>
  )
}

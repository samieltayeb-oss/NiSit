'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, CheckCircle2, TrendingUp, Accessibility, Search, Smartphone, Users, Zap, Heart, Sparkles, MoveRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

interface SlideProps {
  children: React.ReactNode
  bg?: string
  className?: string
  style?: React.CSSProperties
}

function Slide({ children, bg = 'bg-white', className = '', style }: SlideProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.section
      ref={ref}
      className={`min-h-[100svh] flex flex-col justify-center py-24 ${bg} ${className}`}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      {children}
    </motion.section>
  )
}

export default function PresentationClient() {
  return (
    <div className="overflow-x-hidden">
      {/* 1. Title */}
      <Slide bg="" className="min-h-screen" style={{ background: 'linear-gradient(160deg, #022a1e 0%, #065f46 60%, #ff8648 200%)' }}>
        <div className="container-site w-full py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-primary-400" />
              <span className="text-overline text-primary-400 tracking-wider uppercase text-sm font-bold">Executive Presentation</span>
            </div>
            <h1 className="text-[3.5rem] md:text-[5rem] leading-[1.1] text-white font-display font-bold mb-6">
              A digital experience
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8648] to-[#ffb182]">worthy of the care</span>
              <br />
              you provide.
            </h1>
            <p className="text-xl text-white/70 max-w-xl mb-12 font-body">
              This presentation walks through the strategic redesign, the new "Care In Motion" digital
              experience, and the immense value it delivers to Calgary families.
            </p>
          </motion.div>
        </div>
      </Slide>

      {/* 2. The Challenge */}
      <Slide bg="bg-[#fdf8f5]">
        <div className="container-content py-24 w-full px-6 max-w-4xl mx-auto">
          <p className="text-[#ff8648] font-bold uppercase tracking-wider text-sm mb-4">01 / The Challenge</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            The old experience wasn't
            <br />
            telling your authentic story.
          </h2>
          <p className="text-xl text-gray-700 mb-12 leading-relaxed">
            Families seeking disability support make decisions based on deep trust. A basic, static website
            failed to convey the warmth, expertise, and personalized care that Nisit truly offers. It felt like a directory, not a partner.
          </p>
        </div>
      </Slide>

      {/* 3. Before vs After */}
      <Slide bg="bg-white">
        <div className="container-content py-24 w-full px-6 max-w-5xl mx-auto">
          <p className="text-[#ff8648] font-bold uppercase tracking-wider text-sm mb-4">02 / The Transformation</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-12">
            From static forms to <span className="text-[#065f46]">guided journeys.</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-400 mb-4 line-through">Before</h3>
              <ul className="space-y-4 text-gray-500">
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-300" /> Generic templates</li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-300" /> Basic contact forms</li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-300" /> Cluttered information</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl bg-[#ecfdf5] border border-[#d1fae5] shadow-lg">
              <h3 className="text-2xl font-bold text-[#065f46] mb-4">After</h3>
              <ul className="space-y-4 text-gray-800 font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 className="text-[#ff8648]" size={20} /> Cinematic storytelling</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-[#ff8648]" size={20} /> Interactive 5-step consultation</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-[#ff8648]" size={20} /> Clear, empathetic pathways</li>
              </ul>
            </div>
          </div>
        </div>
      </Slide>

      {/* 4. Care In Motion */}
      <Slide bg="bg-[#042d1c]">
        <div className="container-content py-24 w-full px-6 max-w-4xl mx-auto text-center">
          <p className="text-[#ff8648] font-bold uppercase tracking-wider text-sm mb-4">03 / Design Philosophy</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Introducing <span className="italic text-[#ffb182]">Care In Motion</span>
          </h2>
          <p className="text-xl text-white/80 leading-relaxed mb-12">
            The new website breathes. With fluid animations, gentle scroll effects, and immersive layouts, 
            the digital experience feels human, calming, and reassuring—reflecting the very nature of Nisit's care.
          </p>
          <div className="flex justify-center">
             <div className="w-24 h-24 rounded-full bg-[#065f46] flex items-center justify-center animate-pulse shadow-[0_0_40px_rgba(6,95,70,0.5)]">
               <Heart className="text-[#ff8648] w-10 h-10" />
             </div>
          </div>
        </div>
      </Slide>

      {/* 5. First Impressions */}
      <Slide bg="bg-white">
        <div className="container-content py-24 w-full px-6 max-w-4xl mx-auto">
          <p className="text-[#065f46] font-bold uppercase tracking-wider text-sm mb-4">04 / First Impressions</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            A hero that speaks volumes.
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Visitors are immediately greeted by an interactive ecosystem showcasing interconnected support. 
            It immediately positions Nisit as a premium, modern, and highly capable care provider, capturing 
            attention within the first critical seconds.
          </p>
        </div>
      </Slide>

      {/* 6. Guiding the Journey */}
      <Slide bg="bg-[#fdf8f5]">
        <div className="container-content py-24 w-full px-6 max-w-5xl mx-auto">
          <p className="text-[#ff8648] font-bold uppercase tracking-wider text-sm mb-4">05 / The Consultation Wizard</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-12">
            Higher conversion through empathy.
          </h2>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Instead of a daunting wall of inputs, we guide families through a step-by-step, interactive 
                wizard. By asking one question at a time, we reduce friction and anxiety, leading to more 
                completed consultations and highly qualified leads.
              </p>
            </div>
            <div className="w-full md:w-1/2 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 transform rotate-2">
              <div className="flex justify-between items-center mb-6 border-b pb-4">
                 <span className="text-sm font-bold text-gray-400">Step 1 of 5</span>
                 <div className="w-2/3 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-1/5 h-full bg-[#ff8648]"></div>
                 </div>
              </div>
              <p className="font-bold text-xl mb-4">Who are we supporting today?</p>
              <div className="space-y-3">
                 <div className="p-4 border rounded-xl bg-gray-50 text-gray-500">My Child</div>
                 <div className="p-4 border rounded-xl bg-gray-50 text-gray-500">Myself / An Adult</div>
                 <div className="p-4 border rounded-xl bg-gray-50 text-gray-500">An Aging Parent</div>
              </div>
            </div>
          </div>
        </div>
      </Slide>

      {/* 7. Storytelling at Scale */}
      <Slide bg="bg-white">
        <div className="container-content py-24 w-full px-6 max-w-4xl mx-auto">
          <p className="text-[#065f46] font-bold uppercase tracking-wider text-sm mb-4">06 / Comprehensive Content</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Storytelling at scale.
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            Over a dozen meticulously crafted pages, each speaking directly to specific life stages and services. 
            From Children & Youth programs to Senior Care, families find the exact information they need, building 
            trust before they even pick up the phone.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {['Children', 'Adults', 'Seniors', 'Funding Guide'].map(item => (
                <div key={item} className="p-4 bg-gray-50 rounded-xl text-center font-bold text-gray-700 shadow-sm">
                   {item}
                </div>
             ))}
          </div>
        </div>
      </Slide>

      {/* 8. Accessibility */}
      <Slide bg="bg-[#ecfdf5]">
        <div className="container-content py-24 w-full px-6 max-w-4xl mx-auto text-center">
          <p className="text-[#065f46] font-bold uppercase tracking-wider text-sm mb-4">07 / Accessibility First</p>
          <div className="flex justify-center mb-6">
             <Accessibility className="w-16 h-16 text-[#065f46]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Designed for everyone.
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Compliant with global accessibility standards. Features include motion-reduction preferences, 
            high contrast reading, and seamless keyboard navigation. Because an inclusive care provider 
            must have an inclusive digital front door.
          </p>
        </div>
      </Slide>

      {/* 9. SEO */}
      <Slide bg="bg-white">
        <div className="container-content py-24 w-full px-6 max-w-4xl mx-auto">
          <p className="text-[#ff8648] font-bold uppercase tracking-wider text-sm mb-4">08 / Growth & Discovery</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Built to be found.
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Engineered with deep local SEO strategies tailored for Calgary. Utilizing structured data, semantic 
            content mapping, and lightning-fast load times, the site is designed to rank higher and attract 
            families actively searching for support.
          </p>
        </div>
      </Slide>

      {/* 10. The Result */}
      <Slide bg="" style={{ background: 'linear-gradient(160deg, #022a1e 0%, #065f46 100%)' }}>
        <div className="container-site w-full py-32">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#ff8648] font-bold uppercase tracking-wider text-sm mb-4">09 / The Result</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              A premium brand presence that converts.
            </h2>
            <p className="text-xl text-white/80 leading-relaxed mb-12">
              The new Nisit Care Homes platform is more than a website—it's a digital extension of your care team. 
              It builds trust, educates families, and gracefully guides them to reach out for the support they deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="inline-flex items-center justify-center gap-2 bg-[#ff8648] text-white px-8 py-4 rounded-full font-bold hover:bg-[#e6753c] transition-all">
                Explore the Live Site
                <ArrowRight size={18} />
              </Link>
            </div>
            <p className="text-xs text-white/30 mt-12">
              * This presentation is confidential and not indexed by search engines.
            </p>
          </div>
        </div>
      </Slide>
    </div>
  )
}

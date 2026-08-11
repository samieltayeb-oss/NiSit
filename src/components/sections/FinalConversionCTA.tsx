'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Phone, ArrowRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

// ============================================================
// SIGNATURE 08: FINAL CONVERSION EXPERIENCE
// Emotional Metaphor: Uncertainty -> Clarity
// ============================================================

export default function FinalConversionCTA() {
  const containerRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  // The photo reveals/brightens as we scroll down into it (Uncertainty -> Clarity)
  const imageOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0.4, 0.9])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.0])
  const overlayOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0.95, 0.65])
  
  // Parallax for text
  const contentY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Photography Reveal */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ scale: imageScale, opacity: imageOpacity }}
      >
        <Image
          src="/images/heroes/contact.jpg"
          alt="Begin your journey with Nisit"
          fill
          className="object-cover object-[70%_center]"
          sizes="100vw"
        />
      </motion.div>

      {/* Cinematic Gradient overlay shifting from dark forest to warmer transparency */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ 
          opacity: overlayOpacity,
          background: 'linear-gradient(to right, rgba(4,45,28,0.95) 0%, rgba(4,45,28,0.6) 100%)'
        }}
      />

      {/* Content Container */}
      <motion.div 
        className="container-site relative z-10 w-full flex flex-col justify-center py-20"
        style={{ y: contentY }}
      >
        <div className="max-w-4xl">
          <h2 className="text-[3.5rem] md:text-[5.5rem] leading-[1.05] text-white font-bold tracking-tight mb-12">
            <motion.div
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              YOUR JOURNEY
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              STARTS WITH A
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="gradient-text-primary mt-2"
            >
              CONVERSATION.
            </motion.div>
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-5 items-start"
          >
            <Link 
              href="/contact" 
              className="btn btn-primary btn-lg group hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-xl"
            >
              <span className="relative z-10 flex items-center gap-2">
                FIND THE RIGHT SUPPORT
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
            
            <Link
              href={SITE_CONFIG.contact.phoneHref}
              className="btn btn-outline-white btn-lg border-transparent hover:border-white/30 hover:bg-white/10 transition-all duration-300"
            >
              <Phone size={18} />
              {SITE_CONFIG.contact.phoneDisplay}
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

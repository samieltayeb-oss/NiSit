'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

const footerServices = [
  { label: 'Daily Care Support', href: '/services/daily-care' },
  { label: 'Life Skills Coaching', href: '/services/life-skills' },
  { label: 'Home & Meal Support', href: '/services/home-meal-support' },
  { label: 'Community Access', href: '/services/community-access' },
  { label: 'Work & Volunteer Readiness', href: '/services/work-volunteer' },
  { label: 'Residential & Outreach', href: '/services/residential-outreach' },
]

const footerWhoWeSupport = [
  { label: 'Children & Youth', href: '/children-youth' },
  { label: 'Adults with Disabilities', href: '/adult-support' },
  { label: 'Seniors', href: '/senior-care' },
  { label: 'PDD Funding', href: '/funding#pdd' },
  { label: 'FSCD Funding', href: '/funding#fscd' },
  { label: 'Private Pay', href: '/funding#private' },
]

const footerLinks = [
  { label: 'About Nisit', href: '/about' },
  { label: 'Funding Guide', href: '/funding' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const containerRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end']
  })

  // The footer content moves from -30% to 0% creating a reveal effect
  const y = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])
  // The oversized text moves at a different rate for parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ['50%', '0%'])

  return (
    <footer 
      ref={containerRef} 
      className="bg-secondary-900 text-text-on-dark relative overflow-hidden" 
      style={{ backgroundColor: '#022a1e' }}
    >
      <motion.div style={{ y }} className="w-full relative z-10">
        {/* Final CTA Band */}
        <div className="border-b border-white/10 relative z-20 bg-[#022a1e]">
        <div className="container-site py-16 lg:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-overline text-primary-400 mb-4">
              Ready to get started?
            </p>
            <h2
              className="text-headline text-white mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Compassionate support starts{' '}
              <span className="gradient-text-primary">with a conversation.</span>
            </h2>
            <p className="text-body-lg mb-10 text-white/70 max-w-2xl mx-auto">
              Tell us about the person you&apos;re looking for support for. We&apos;ll
              listen, and we&apos;ll find the right path forward together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Book a Free Consultation
              </Link>
              <Link
                href={SITE_CONFIG.contact.phoneHref}
                className="btn btn-outline-white btn-lg"
              >
                <Phone size={18} />
                {SITE_CONFIG.contact.phoneDisplay}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo.png"
                alt="Nisit Care Homes Inc."
                width={140}
                height={56}
                className="h-12 w-auto object-contain brightness-0 invert opacity-90"
              />
            </Link>
            <p
              className="text-white/60 text-sm leading-relaxed mb-6"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {SITE_CONFIG.tagline}
              <br />
              <br />
              A trusted disability and family support agency serving Calgary, Alberta.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-3 text-sm text-white/70 hover:text-primary-400 transition-colors group"
              >
                <Phone size={15} className="text-primary-400 flex-shrink-0" />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                  {SITE_CONFIG.contact.phoneDisplay}
                </span>
              </a>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="flex items-center gap-3 text-sm text-white/70 hover:text-primary-400 transition-colors"
              >
                <Mail size={15} className="text-primary-400 flex-shrink-0" />
                <span>{SITE_CONFIG.contact.emailPrimary}</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={15} className="text-primary-400 flex-shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.location.full}</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-sm font-bold text-white mb-5 text-overline"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {footerServices.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-primary-400 transition-colors duration-150 flex items-center gap-1 group"
                  >
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Who We Support */}
          <div>
            <h3
              className="text-sm font-bold text-white mb-5 text-overline"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Who We Support
            </h3>
            <ul className="space-y-2.5">
              {footerWhoWeSupport.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-primary-400 transition-colors duration-150 flex items-center gap-1 group"
                  >
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3
              className="text-sm font-bold text-white mb-5 text-overline"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-primary-400 transition-colors duration-150 flex items-center gap-1 group"
                  >
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Funding badges */}
            <div className="mt-8 space-y-2">
              <p className="text-xs text-white/40 mb-3" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 700 }}>
                Funding Accepted
              </p>
              {['PDD', 'FSCD', 'Private Pay'].map((badge) => (
                <span
                  key={badge}
                  className="inline-block mr-2 mb-2 px-3 py-1 rounded-full text-xs font-semibold border border-white/20 text-white/60"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-white/10 pb-[max(1.5rem,calc(1.5rem+env(safe-area-inset-bottom)))]">
        <div className="container-site py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-white/40">
            <p style={{ fontFamily: 'var(--font-display)' }}>
              © {currentYear} Nisit Care Homes Inc. All rights reserved. Calgary, Alberta.
            </p>
            <span className="hidden sm:inline text-white/20">|</span>
            <p style={{ fontFamily: 'var(--font-display)' }}>
              Built by{' '}
              <a
                href="https://nexorayyc.io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-primary-400 font-semibold transition-colors underline underline-offset-2"
              >
                NEXORA
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/accessibility" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Accessibility
            </Link>
            <Link href="/sitemap.xml" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
      </motion.div>

      {/* Oversized Subtle Background Text */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden z-0 flex items-end justify-center"
        style={{ y: bgY }}
        aria-hidden="true"
      >
        <span 
          className="text-[15vw] md:text-[18vw] font-bold leading-none tracking-tighter text-white opacity-[0.03] translate-y-1/4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          NISIT
        </span>
      </motion.div>
    </footer>
  )
}

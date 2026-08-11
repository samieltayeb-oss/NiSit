'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Phone, MessageSquare } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import { trackEvent } from '@/lib/analytics'

interface CTASectionProps {
  variant?: 'primary' | 'green' | 'warm'
  overline?: string
  headline: string
  subtext?: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  showPhone?: boolean
  className?: string
}

export default function CTASection({
  variant = 'green',
  overline,
  headline,
  subtext,
  primaryCta = { label: 'Find the Right Support', href: '/contact' },
  secondaryCta,
  showPhone = true,
  className = '',
}: CTASectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const backgrounds = {
    primary: 'bg-primary-500',
    green: 'bg-secondary-700',
    warm: 'bg-surface-warm border-t border-b border-border-light',
  }

  const textColors = {
    primary: 'text-white',
    green: 'text-white',
    warm: 'text-text-primary',
  }

  const subtextColors = {
    primary: 'text-white/75',
    green: 'text-white/75',
    warm: 'text-text-secondary',
  }

  const isDark = variant === 'primary' || variant === 'green'

  return (
    <section
      ref={ref}
      className={`section-padding ${backgrounds[variant]} ${className} overflow-hidden relative`}
    >
      {/* Decorative shape */}
      {isDark && (
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              variant === 'green'
                ? 'radial-gradient(ellipse at 80% 20%, rgba(255,134,72,0.12) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(255,255,255,0.05) 0%, transparent 50%)'
                : 'radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.08) 0%, transparent 60%)',
          }}
        />
      )}

      <div className="container-content relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        >
          {overline && (
            <p
              className={`text-overline mb-4 ${isDark ? 'text-primary-300' : 'text-primary-600'}`}
            >
              {overline}
            </p>
          )}

          <h2
            className={`text-display mb-6 ${textColors[variant]}`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {headline}
          </h2>

          {subtext && (
            <p className={`text-body-lg mb-10 ${subtextColors[variant]}`}>
              {subtext}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={primaryCta.href}
              onClick={() => trackEvent('find_support_click', { label: primaryCta.label, href: primaryCta.href })}
              className={`btn btn-lg ${isDark ? 'btn-primary' : 'btn-secondary'}`}
            >
              {primaryCta.label}
              <ArrowRight size={18} />
            </Link>

            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                onClick={() => trackEvent('find_support_click', { label: secondaryCta.label, href: secondaryCta.href })}
                className={`btn btn-lg ${isDark ? 'btn-outline-white' : 'btn-outline'}`}
              >
                {secondaryCta.label}
              </Link>
            )}

            {showPhone && !secondaryCta && (
              <Link
                href={SITE_CONFIG.contact.phoneHref}
                onClick={() => trackEvent('phone_click')}
                className={`btn btn-lg ${isDark ? 'btn-outline-white' : 'btn-outline'}`}
              >
                <Phone size={18} />
                {SITE_CONFIG.contact.phoneDisplay}
              </Link>
            )}
          </div>

          {showPhone && secondaryCta && (
            <p className={`mt-6 text-sm ${isDark ? 'text-white/50' : 'text-text-muted'}`}>
              Or call us directly:{' '}
              <Link
                href={SITE_CONFIG.contact.phoneHref}
                onClick={() => trackEvent('phone_click')}
                className={`font-semibold ${isDark ? 'text-white/80 hover:text-white' : 'text-secondary-700'} transition-colors`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </Link>
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}

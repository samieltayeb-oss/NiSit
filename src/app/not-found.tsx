'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Home, Search, Phone } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #f0f7f4 0%, #fdf8f5 100%)' }}
    >
      <div className="max-w-xl w-full text-center">
        {/* Animated 404 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          {/* Decorative orbits */}
          <div className="relative w-32 h-32 mx-auto mb-8" aria-hidden="true">
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-primary-300"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-3 rounded-full border-2 border-secondary-300"
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="text-4xl font-black text-secondary-700"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                404
              </span>
            </div>
          </div>

          <h1
            className="text-headline text-text-primary mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Looks like we&apos;ve taken a wrong turn.
          </h1>
          <p className="text-body-lg mb-10">
            Let&apos;s get you back to the support you&apos;re looking for.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/" className="btn btn-secondary btn-lg">
              <Home size={18} />
              Back to Home
            </Link>
            <Link href="/services" className="btn btn-outline btn-lg">
              <Search size={18} />
              Explore Services
            </Link>
            <Link href="/contact" className="btn btn-primary btn-lg">
              <Phone size={18} />
              Contact Nisit
            </Link>
          </div>

          <p className="text-sm text-text-muted">
            Or call us directly:{' '}
            <Link
              href={SITE_CONFIG.contact.phoneHref}
              className="font-semibold text-secondary-700 hover:underline"
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}

'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react'
import { SITE_CONFIG, NAV_ITEMS } from '@/lib/constants'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const menuVariants = {
  closed: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.35, ease: [0.32, 0, 0.67, 0] as [number, number, number, number] },
  },
  open: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] as [number, number, number, number] },
  },
}

const backdropVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
}

const itemVariants: Variants = {
  closed: { opacity: 0, x: 20 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05 + 0.15, duration: 0.3, ease: 'easeOut' },
  }),
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', handleKey)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  const allNavItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: '— Daily Care', href: '/services/daily-care', sub: true },
    { label: '— Life Skills', href: '/services/life-skills', sub: true },
    { label: '— Home & Meal Support', href: '/services/home-meal-support', sub: true },
    { label: '— Community Access', href: '/services/community-access', sub: true },
    { label: '— Work & Volunteer', href: '/services/work-volunteer', sub: true },
    { label: '— Residential & Outreach', href: '/services/residential-outreach', sub: true },
    { label: 'Children & Youth', href: '/children-youth' },
    { label: 'Adult Support', href: '/adult-support' },
    { label: 'Senior Care', href: '/senior-care' },
    { label: 'Funding (PDD / FSCD)', href: '/funding' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            variants={backdropVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            id="mobile-menu"
            key="panel"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-white z-50 lg:hidden flex flex-col shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-border-light">
              <p
                className="text-sm font-bold text-text-muted text-overline"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Navigation
              </p>
              <div className="w-8 h-1 rounded-full bg-primary-500" />
            </div>

            {/* Nav Links */}
            <nav
              className="flex-1 overflow-y-auto py-4 px-4"
              aria-label="Mobile navigation"
            >
              {allNavItems.map((item, i) => {
                const active = pathname === item.href
                const isSub = 'sub' in item && item.sub

                return (
                  <motion.div
                    key={item.href}
                    custom={i}
                    variants={itemVariants}
                    initial="closed"
                    animate="open"
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`
                        flex items-center justify-between px-4 py-3.5 rounded-xl mb-1
                        transition-colors duration-150
                        ${isSub ? 'ml-4' : ''}
                        ${active
                          ? 'bg-surface-sage text-secondary-700'
                          : 'text-text-primary hover:bg-surface-warm'
                        }
                      `}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span
                        className={`${isSub ? 'text-sm text-text-secondary' : 'font-semibold'}`}
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.label}
                      </span>
                      {!isSub && (
                        <ChevronRight size={16} className="text-text-muted" />
                      )}
                    </Link>
                  </motion.div>
                )
              })}
            </nav>

            {/* Footer CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="p-6 border-t border-border-light bg-surface-warm space-y-3"
            >
              <Link
                href="/contact"
                className="btn btn-primary w-full text-center"
                onClick={onClose}
              >
                Find the Right Support
              </Link>
              <Link
                href={SITE_CONFIG.contact.phoneHref}
                className="btn btn-outline w-full text-center"
                onClick={onClose}
              >
                <Phone size={15} />
                {SITE_CONFIG.contact.phoneDisplay}
              </Link>

              <div className="pt-2 space-y-2">
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <MapPin size={13} />
                  <span>{SITE_CONFIG.location.city}, {SITE_CONFIG.location.province}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <Mail size={13} />
                  <span>{SITE_CONFIG.contact.emailPrimary}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

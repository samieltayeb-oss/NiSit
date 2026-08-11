'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Phone, X, Menu } from 'lucide-react'
import { SITE_CONFIG, NAV_ITEMS } from '@/lib/constants'
import MobileMenu from './MobileMenu'
import MagneticButton from '@/components/ui/MagneticButton'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState<string | null>(null)
  const pathname = usePathname()
  const megaRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(null)
  }, [pathname])

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleMegaEnter = (label: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setMegaOpen(label)
  }

  const handleMegaLeave = () => {
    closeTimerRef.current = setTimeout(() => setMegaOpen(null), 150)
  }

  const isHome = pathname === '/'
  const useTransparent = isHome && !scrolled && !megaOpen && !mobileOpen

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all"
        style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
        initial={false}
        animate={{
          backgroundColor: useTransparent ? 'rgba(255,255,255,0)' : 'rgba(253,248,245,0.85)',
          boxShadow: useTransparent
            ? '0 0 0 rgba(0,0,0,0)'
            : '0 4px 24px -8px rgba(26,46,31,0.12)',
          borderBottom: useTransparent ? '1px solid rgba(255,255,255,0)' : '1px solid rgba(4,45,28,0.05)'
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className="container-site">
          <motion.div 
            className="flex items-center justify-between"
            animate={{ height: scrolled ? 72 : (typeof window !== 'undefined' && window.innerWidth >= 1024 ? 96 : 80) }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center flex-shrink-0 focus-visible:outline-none hover:opacity-90 transition-opacity duration-300"
              aria-label="Nisit Care Homes — Home"
            >
              <motion.div
                animate={{ scale: scrolled ? 0.9 : 1.0, transformOrigin: 'left center' }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <Image
                  src="/images/logo.png"
                  alt="Nisit Care Homes Inc."
                  width={234}
                  height={104}
                  className="h-16 lg:h-[104px] w-auto object-contain py-2"
                  priority
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + '/')
                const hasMega = 'mega' in item && item.mega

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasMega ? handleMegaEnter(item.label) : undefined}
                    onMouseLeave={() => hasMega ? handleMegaLeave() : undefined}
                  >
                    <Link
                      href={item.href}
                      className={`
                        flex items-center gap-1 px-4 py-2 rounded-full text-[15px] font-semibold tracking-wide
                        transition-all duration-200 whitespace-nowrap
                        ${useTransparent
                          ? active
                            ? 'text-white bg-white/20'
                            : 'text-white/90 hover:text-white hover:bg-white/15'
                          : active
                            ? 'text-secondary-700 bg-secondary-50'
                            : 'text-text-primary hover:text-secondary-700 hover:bg-surface-sage'
                        }
                      `}
                      style={{
                        color: useTransparent ? undefined : undefined,
                        fontFamily: 'var(--font-display)',
                      }}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span>{item.label}</span>
                      {hasMega && (
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${megaOpen === item.label ? 'rotate-180' : ''}`}
                        />
                      )}
                    </Link>

                    {/* Mega Menu */}
                    {hasMega && 'children' in item && (
                      <AnimatePresence>
                        {megaOpen === item.label && (
                          <motion.div
                            ref={megaRef}
                            initial={{ opacity: 0, y: 12, scale: 0.98, filter: 'blur(4px)' }}
                            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: 8, scale: 0.98, filter: 'blur(4px)' }}
                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[680px] bg-white rounded-2xl shadow-2xl border border-border-light overflow-hidden"
                            onMouseEnter={() => handleMegaEnter(item.label)}
                            onMouseLeave={handleMegaLeave}
                            style={{ boxShadow: '0 32px 64px -16px rgba(6,95,70,0.18), 0 12px 24px -4px rgba(0,0,0,0.08)' }}
                          >
                            <div className="p-6 grid grid-cols-2 gap-8">
                              {item.children.map((category) => (
                                <div key={category.category}>
                                  <p
                                    className="text-overline text-primary-600 mb-3"
                                    style={{ fontFamily: 'var(--font-display)' }}
                                  >
                                    {category.category}
                                  </p>
                                  <ul className="space-y-1">
                                    {category.items.map((subitem) => (
                                      <li key={subitem.href}>
                                        <Link
                                          href={subitem.href}
                                          className="block px-3 py-2.5 rounded-xl hover:bg-surface-sage transition-colors duration-150 group"
                                        >
                                          <span className="block text-sm font-semibold text-text-primary group-hover:text-secondary-700 transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                                            {subitem.label}
                                          </span>
                                          <span className="block text-xs text-text-muted mt-0.5 leading-snug">
                                            {subitem.description}
                                          </span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                            {/* Mega footer CTA */}
                            <div className="px-6 py-4 bg-surface-sage border-t border-border-light flex items-center justify-between">
                              <p className="text-sm text-text-secondary" style={{ fontFamily: 'var(--font-display)' }}>
                                Not sure where to start?
                              </p>
                              <Link href="/contact" className="btn btn-primary btn-sm">
                                Find the Right Support
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                )
              })}

              {/* CTA */}
              <div className="flex items-center gap-3 ml-4">
                <Link
                  href={SITE_CONFIG.contact.phoneHref}
                  className={`hidden xl:flex items-center gap-2 text-[15px] font-semibold px-3 py-1.5 rounded-full border transition-all duration-300 ${
                    useTransparent 
                      ? 'text-white/90 border-transparent hover:border-white/20 hover:bg-white/10' 
                      : 'text-text-secondary border-transparent hover:border-border-light hover:bg-surface-sage hover:text-secondary-700'
                  }`}
                  style={{ fontFamily: 'var(--font-display)' }}
                  aria-label={`Call Nisit: ${SITE_CONFIG.contact.phoneDisplay}`}
                >
                  <Phone size={14} />
                  {SITE_CONFIG.contact.phoneDisplay}
                </Link>
                <MagneticButton strength={15}>
                  <Link 
                    href="/contact" 
                    className="btn btn-primary btn-sm shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                  >
                    Find Support
                  </Link>
                </MagneticButton>
              </div>
            </nav>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2.5 rounded-xl transition-colors duration-200 ${
                useTransparent
                  ? 'text-white hover:bg-white/15'
                  : 'text-text-primary hover:bg-surface-sage'
              }`}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X size={22} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu size={22} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}

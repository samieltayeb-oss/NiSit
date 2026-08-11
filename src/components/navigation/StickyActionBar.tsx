'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Phone, ArrowRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

export default function StickyActionBar() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show action bar after scrolling past 400px (hero section threshold)
      if (window.scrollY > 400) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 bg-white/90 backdrop-blur-lg border-t border-black/5 shadow-[0_-8px_25px_rgba(0,0,0,0.08)] transition-all duration-300 transform translate-y-0"
      aria-label="Quick action bar"
    >
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <Link
          href={SITE_CONFIG.contact.phoneHref}
          className="flex-1 flex items-center justify-center gap-2 h-12 rounded-full border border-gray-200 bg-white text-gray-800 font-semibold text-sm shadow-sm active:scale-95 transition-all"
        >
          <Phone size={15} className="text-[#ff8648]" />
          <span>Call</span>
        </Link>

        <Link
          href="/contact"
          className="flex-[2] flex items-center justify-center gap-2 h-12 rounded-full bg-[#ff8648] text-white font-semibold text-sm shadow-md active:scale-95 transition-all hover:bg-[#e87235]"
        >
          <span>Find Support</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}

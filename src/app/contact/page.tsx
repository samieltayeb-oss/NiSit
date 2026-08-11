import type { Metadata } from 'next'
import Image from 'next/image'
import { META, SITE_CONFIG } from '@/lib/constants'
import ContactWizard from '@/components/forms/ContactWizard'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: META.contact.title,
  description: META.contact.description,
  alternates: { canonical: '/contact' }
}

export default function ContactPage() {
  return (
    <>
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/contact.jpg" 
            alt="Start a conversation." 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Start a conversation.</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Tell us about your situation. We&apos;ll listen without pressure, help you
              understand your options, and find the right path forward together.
            </p>
          </div>
        </div>
      </section>

      {/* Wizard + Contact Info */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
            {/* Wizard */}
            <div className="lg:col-span-2">
              <div
                className="bg-white rounded-3xl p-8 lg:p-10 border border-border-light"
                style={{ boxShadow: '0 8px 48px -12px rgba(6,95,70,0.12)' }}
              >
                <ContactWizard />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact card */}
              <div
                className="rounded-2xl p-6 border border-border-light bg-surface-sage"
              >
                <h2
                  className="text-title text-text-primary mb-5"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Prefer to reach us directly?
                </h2>
                <div className="space-y-4">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-muted" style={{ fontFamily: 'var(--font-display)' }}>Phone</p>
                      <p
                        className="font-bold text-text-primary group-hover:text-primary-600 transition-colors"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 bg-secondary-700 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-muted" style={{ fontFamily: 'var(--font-display)' }}>Email</p>
                      <p
                        className="font-bold text-text-primary group-hover:text-secondary-700 transition-colors text-sm"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {SITE_CONFIG.contact.emailPrimary}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-surface-warm border border-border-light rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} className="text-secondary-700" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-muted" style={{ fontFamily: 'var(--font-display)' }}>Location</p>
                      <p className="text-sm text-text-primary font-medium" style={{ fontFamily: 'var(--font-display)' }}>
                        {SITE_CONFIG.location.full}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* What to expect */}
              <div className="rounded-2xl p-6 bg-secondary-700 text-white">
                <h3
                  className="font-bold mb-3 text-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  What happens next?
                </h3>
                <ol className="space-y-3">
                  {[
                    'We review your enquiry carefully',
                    'A team member reaches out within one business day',
                    'We have a no-pressure conversation about your needs',
                    'Together we explore the right options',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                      <span
                        className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Privacy note */}
              <p className="text-xs text-text-muted leading-relaxed px-1">
                Your information is kept private. We do not request sensitive medical information
                through this form and we do not share your details with third parties.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

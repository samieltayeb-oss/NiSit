'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  ChevronRight,
  ChevronLeft,
  Check,
  User,
  Users,
  Heart,
  Baby,
  UserCheck,
  Home,
  Globe,
  Briefcase,
  Shield,
  HelpCircle,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import { trackEvent } from '@/lib/analytics'

// ============================================================
// FORM SCHEMA
// ============================================================

const contactSchema = z.object({
  supportFor: z.enum(['child', 'youth', 'adult', 'senior', 'myself', 'family-member'], {
    required_error: 'Please select who you need support for',
  }),
  supportTypes: z.array(z.string()).min(1, 'Please select at least one type of support'),
  funding: z.enum(['fscd', 'pdd', 'private', 'not-sure'], {
    required_error: 'Please select a funding option',
  }),
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  contactMethod: z.enum(['phone', 'email', 'either']),
  message: z.string().optional(),
  honeypot: z.string().optional(),
})

type ContactFormData = z.infer<typeof contactSchema>

// ============================================================
// STEP DATA
// ============================================================

const supportForOptions = [
  { value: 'child', label: 'A Child', sublabel: 'Under 18', icon: Baby },
  { value: 'youth', label: 'A Youth', sublabel: '13–17 years', icon: User },
  { value: 'adult', label: 'An Adult', sublabel: '18+ years', icon: UserCheck },
  { value: 'senior', label: 'A Senior', sublabel: 'Elderly care', icon: Users },
  { value: 'myself', label: 'Myself', sublabel: 'Self-referral', icon: Heart },
  { value: 'family-member', label: 'Family Member', sublabel: 'Someone I care for', icon: Home },
]

const supportTypeOptions = [
  { value: 'daily-care', label: 'Daily Care & Personal Support', icon: Heart },
  { value: 'life-skills', label: 'Life Skills Coaching', icon: UserCheck },
  { value: 'home-meal', label: 'Home & Meal Support', icon: Home },
  { value: 'community', label: 'Community Access', icon: Globe },
  { value: 'work-volunteer', label: 'Work & Volunteer Readiness', icon: Briefcase },
  { value: 'residential', label: 'Residential Support', icon: Shield },
  { value: 'not-sure', label: "I'm Not Sure Yet", icon: HelpCircle },
]

const fundingOptions = [
  {
    value: 'fscd',
    label: 'FSCD',
    sublabel: 'Family Support for Children with Disabilities',
    description: 'Alberta government funding for children under 18',
    color: '#ff8648',
  },
  {
    value: 'pdd',
    label: 'PDD',
    sublabel: 'Persons with Developmental Disabilities',
    description: 'Alberta government funding for adults 18+',
    color: '#065f46',
  },
  {
    value: 'private',
    label: 'Private Pay',
    sublabel: 'Privately arranged support',
    description: 'Pay directly for care without government funding',
    color: '#f59e0b',
  },
  {
    value: 'not-sure',
    label: "Not Sure",
    sublabel: "I'd like to learn more",
    description: "We'll help you figure out your options",
    color: '#6b8c78',
  },
]

// ============================================================
// STEP INDICATOR
// ============================================================

interface StepIndicatorProps {
  current: number
  total: number
}

function StepIndicator({ current, total }: StepIndicatorProps) {
  return (
    <div className="step-indicator mb-8" role="list" aria-label="Form progress">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center" role="listitem">
          <div
            className={`step-dot ${i < current ? 'completed' : i === current ? 'active' : 'pending'}`}
            aria-label={`Step ${i + 1} ${i < current ? '(completed)' : i === current ? '(current)' : '(upcoming)'}`}
          >
            {i < current ? <Check size={14} /> : i + 1}
          </div>
          {i < total - 1 && (
            <div className={`step-line ${i < current ? 'completed' : ''}`} />
          )}
        </div>
      ))}
    </div>
  )
}

// ============================================================
// SELECTION CARD
// ============================================================

interface SelectionCardProps {
  value: string
  label: string
  sublabel?: string
  icon: React.ComponentType<any>
  selected: boolean
  onClick: () => void
  color?: string
}

function SelectionCard({ value, label, sublabel, icon: Icon, selected, onClick, color }: SelectionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer text-center
        ${selected
          ? 'border-secondary-700 bg-surface-sage shadow-md'
          : 'border-border-light bg-white hover:border-border-medium hover:bg-surface-warm'
        }
      `}
      aria-pressed={selected}
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          selected ? 'bg-secondary-700' : 'bg-surface-sage'
        }`}
        style={{ background: selected ? undefined : (color ? `${color}15` : 'transparent') }}
      >
        <Icon
          size={22}
          className={selected ? 'text-white' : 'text-secondary-700'}
          style={{ color: selected ? undefined : (color || 'inherit') }}
        />
      </div>
      <div>
        <p
          className="text-sm font-bold text-text-primary"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {label}
        </p>
        {sublabel && (
          <p className="text-xs text-text-muted mt-0.5">{sublabel}</p>
        )}
      </div>
      {selected && (
        <div className="absolute top-2 right-2">
          <Check size={14} className="text-secondary-700" />
        </div>
      )}
    </button>
  )
}

// ============================================================
// SUCCESS SCREEN
// ============================================================

function SuccessScreen({ name }: { name: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      className="text-center py-8"
    >
      <div className="w-20 h-20 bg-secondary-700 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 size={40} className="text-white" />
      </div>
      <h2
        className="text-title text-text-primary mb-3"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Thank you, {name.split(' ')[0]}.
      </h2>
      <p className="text-body-lg mb-6">
        A member of the Nisit team will be in touch with you shortly.
        We look forward to the conversation.
      </p>
      <p className="text-sm text-text-muted mb-8">
        In the meantime, if you need to speak with us immediately, please call us at{' '}
        <Link
          href={SITE_CONFIG.contact.phoneHref}
          className="text-secondary-700 font-semibold hover:underline"
        >
          {SITE_CONFIG.contact.phoneDisplay}
        </Link>
        .
      </p>
      <Link href="/" className="btn btn-secondary">
        Return Home
      </Link>
    </motion.div>
  )
}

// ============================================================
// MAIN WIZARD
// ============================================================

export default function ContactWizard() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedSupportTypes, setSelectedSupportTypes] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      supportTypes: [],
      contactMethod: 'either',
      honeypot: '',
    },
  })

  const [submitError, setSubmitError] = useState<string | null>(null)

  const supportFor = watch('supportFor')
  const funding = watch('funding')
  const name = watch('name')

  const TOTAL_STEPS = 4

  const toggleSupportType = (value: string) => {
    const updated = selectedSupportTypes.includes(value)
      ? selectedSupportTypes.filter((v) => v !== value)
      : [...selectedSupportTypes, value]
    setSelectedSupportTypes(updated)
    setValue('supportTypes', updated, { shouldValidate: true })
  }

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)
    
    try {
      const { submitContact } = await import('@/app/actions/contact')
      const result = await submitContact(data)
      
      if (result.success) {
        trackEvent('contact_submit', {
          supportFor: data.supportFor,
          funding: data.funding,
        })
        setSubmitted(true)
      } else {
        setSubmitError(result.error || 'An error occurred. Please try again.')
      }
    } catch (error) {
      setSubmitError('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const canProceed = () => {
    if (step === 0) return !!supportFor
    if (step === 1) return selectedSupportTypes.length > 0
    if (step === 2) return !!funding
    return true
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({
      x: direction > 0 ? -40 : 40,
      opacity: 0,
    }),
  }

  const [direction, setDirection] = useState(1)

  const goNext = () => {
    if (canProceed()) {
      if (step === 0) {
        trackEvent('consultation_start', { supportFor: watch('supportFor') })
      }
      setDirection(1)
      setStep((s) => s + 1)
    }
  }

  const goPrev = () => {
    setDirection(-1)
    setStep((s) => s - 1)
  }

  if (submitted) {
    return <SuccessScreen name={name || 'Friend'} />
  }

  const stepLabels = ['Who needs support?', 'Type of support', 'Funding options', 'Your details']

  return (
    <div className="max-w-2xl mx-auto">
      {/* Step indicator */}
      <StepIndicator current={step} total={TOTAL_STEPS} />

      {/* Step label */}
      <p
        className="text-center text-sm font-semibold text-text-muted mb-8"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Step {step + 1} of {TOTAL_STEPS}: {stepLabels[step]}
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Honeypot field - invisible to humans */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <input
            type="text"
            tabIndex={-1}
            {...register('honeypot')}
          />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          {/* STEP 0: Who are you supporting? */}
          {step === 0 && (
            <motion.div
              key="step-0"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h3
                className="text-title text-text-primary mb-2 text-center"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Who are you looking for support for?
              </h3>
              <p className="text-center text-body text-text-secondary mb-8">
                This helps us understand which services may be most relevant.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {supportForOptions.map((opt) => (
                  <SelectionCard
                    key={opt.value}
                    {...opt}
                    selected={supportFor === opt.value}
                    onClick={() => setValue('supportFor', opt.value as ContactFormData['supportFor'], { shouldValidate: true })}
                  />
                ))}
              </div>
              {errors.supportFor && (
                <p className="text-error text-sm mt-4 text-center">{errors.supportFor.message}</p>
              )}
            </motion.div>
          )}

          {/* STEP 1: Type of support */}
          {step === 1 && (
            <motion.div
              key="step-1"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h3
                className="text-title text-text-primary mb-2 text-center"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                What type of support are you exploring?
              </h3>
              <p className="text-center text-body text-text-secondary mb-8">
                Select all that apply.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {supportTypeOptions.map((opt) => (
                  <SelectionCard
                    key={opt.value}
                    {...opt}
                    selected={selectedSupportTypes.includes(opt.value)}
                    onClick={() => toggleSupportType(opt.value)}
                  />
                ))}
              </div>
              {errors.supportTypes && (
                <p className="text-error text-sm mt-4 text-center">{errors.supportTypes.message}</p>
              )}
            </motion.div>
          )}

          {/* STEP 2: Funding */}
          {step === 2 && (
            <motion.div
              key="step-2"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h3
                className="text-title text-text-primary mb-2 text-center"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                How are you thinking about funding?
              </h3>
              <p className="text-center text-body text-text-secondary mb-8">
                Not sure? That&apos;s completely fine — we can help you explore your options.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fundingOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setValue('funding', opt.value as ContactFormData['funding'], { shouldValidate: true })}
                    className={`
                      relative p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer
                      ${funding === opt.value
                        ? 'border-secondary-700 bg-surface-sage shadow-md'
                        : 'border-border-light bg-white hover:border-border-medium hover:bg-surface-warm'
                      }
                    `}
                    aria-pressed={funding === opt.value}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span
                          className="text-lg font-bold"
                          style={{ fontFamily: 'var(--font-display)', color: opt.color }}
                        >
                          {opt.label}
                        </span>
                        <p
                          className="text-xs font-semibold text-text-secondary mt-0.5"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {opt.sublabel}
                        </p>
                      </div>
                      {funding === opt.value && (
                        <Check size={16} className="text-secondary-700 mt-0.5" />
                      )}
                    </div>
                    <p className="text-sm text-text-muted">{opt.description}</p>
                  </button>
                ))}
              </div>
              <p className="text-xs text-text-muted mt-4 text-center">
                This information helps us understand your situation better. Funding eligibility is determined by Alberta Supports.
              </p>
              {errors.funding && (
                <p className="text-error text-sm mt-2 text-center">{errors.funding.message}</p>
              )}
            </motion.div>
          )}

          {/* STEP 3: Contact info */}
          {step === 3 && (
            <motion.div
              key="step-3"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h3
                className="text-title text-text-primary mb-2 text-center"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                How can we reach you?
              </h3>
              <p className="text-center text-body text-text-secondary mb-8">
                We&apos;ll be in touch within one business day.
              </p>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="label">
                    Your Name <span className="text-error">*</span>
                  </label>
                  <input
                    id="name"
                    {...register('name')}
                    className={`input ${errors.name ? 'error' : ''}`}
                    placeholder="Full name"
                    autoComplete="name"
                  />
                  {errors.name && (
                    <p className="text-error text-sm mt-1.5">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="label">
                    Email Address <span className="text-error">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    className={`input ${errors.email ? 'error' : ''}`}
                    placeholder="your@email.com"
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p className="text-error text-sm mt-1.5">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="label">
                    Phone Number <span className="text-text-muted font-normal">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    className="input"
                    placeholder="(xxx) xxx-xxxx"
                    autoComplete="tel"
                  />
                </div>

                <fieldset>
                  <legend className="label">Preferred contact method</legend>
                  <div className="flex gap-3 mt-1.5">
                    {['phone', 'email', 'either'].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setValue('contactMethod', method as ContactFormData['contactMethod'])}
                        className={`
                          flex-1 py-3 px-4 rounded-xl border-2 text-sm font-semibold capitalize transition-all duration-150
                          ${watch('contactMethod') === method
                            ? 'border-secondary-700 bg-surface-sage text-secondary-700'
                            : 'border-border-light text-text-secondary hover:border-border-medium'
                          }
                        `}
                        style={{ fontFamily: 'var(--font-display)' }}
                        aria-pressed={watch('contactMethod') === method}
                      >
                        {method === 'either' ? 'Either' : method.charAt(0).toUpperCase() + method.slice(1)}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="message" className="label">
                    Anything else you&apos;d like us to know? <span className="text-text-muted font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    {...register('message')}
                    className="input resize-none"
                    rows={4}
                    placeholder="Share anything that would help us understand your situation..."
                  />
                </div>

                <p className="text-xs text-text-muted leading-relaxed">
                  Your information is kept private and will only be used to respond to your inquiry.
                  We do not share personal information with third parties.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 mt-10 pt-6 border-t border-border-light">
          <button
            type="button"
            onClick={goPrev}
            disabled={step === 0}
            className={`btn btn-ghost w-full sm:w-auto h-14 sm:h-12 justify-center flex items-center gap-2 ${step === 0 ? 'opacity-0 pointer-events-none hidden sm:flex' : ''}`}
          >
            <ChevronLeft size={18} />
            Back
          </button>

          {step < TOTAL_STEPS - 1 ? (
            <button
              type="button"
              onClick={goNext}
              disabled={!canProceed()}
              className="btn btn-secondary w-full sm:w-auto h-14 sm:h-12 justify-center"
            >
              Continue
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary w-full sm:w-auto h-14 sm:h-12 justify-center"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin">◌</span>
                  Sending...
                </>
              ) : (
                <>
                  Send My Enquiry
                  <ChevronRight size={18} />
                </>
              )}
            </button>
          )}
        </div>
        
        {submitError && (
          <div className="mt-4 p-4 bg-error/10 text-error rounded-xl text-sm text-center">
            {submitError}
          </div>
        )}
      </form>
    </div>
  )
}

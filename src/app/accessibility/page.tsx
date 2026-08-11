import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Accessibility | Nisit Care Homes Inc.',
  description: 'Nisit Care Homes Inc. is committed to making our website accessible to all users.',
}

export default function AccessibilityPage() {
  return (
    <div className="pt-28 section-padding bg-white">
      <div className="container-narrow">
        <h1
          className="text-display text-text-primary mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Accessibility
        </h1>
        <p className="text-body-lg mb-10">
          Because we serve people with disabilities and their families, accessibility is central to
          who we are — not an afterthought.
        </p>

        <div className="space-y-8">
          {[
            {
              title: 'Our Commitment',
              content: 'Nisit Care Homes Inc. is committed to ensuring our website is accessible to the widest possible audience, including individuals with visual, hearing, motor, and cognitive disabilities. We aim to meet WCAG 2.2 Level AA standards.',
            },
            {
              title: 'Features',
              content: 'Our website is designed with: keyboard navigation support, visible focus states throughout, appropriate heading hierarchy, ARIA labels where applicable, sufficient colour contrast ratios, text alternatives for non-text content, and reduced-motion support for users who prefer it.',
            },
            {
              title: 'Reduced Motion',
              content: 'Users who prefer reduced motion can enable the "prefers-reduced-motion" setting in their operating system. Our website respects this preference and disables animations accordingly.',
            },
            {
              title: 'Feedback',
              content: 'If you experience any accessibility barriers while using our website, please contact us at info@nisitcare.ca or call (825) 882-3404. We take accessibility feedback seriously and will work to address issues promptly.',
            },
          ].map((section) => (
            <div key={section.title}>
              <h2
                className="text-title text-text-primary mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {section.title}
              </h2>
              <p className="text-body text-text-secondary leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Nisit Care Homes Inc.',
  description: 'Privacy policy for Nisit Care Homes Inc. Learn how we handle your personal information.',
}

export default function PrivacyPage() {
  return (
    <div className="pt-28 section-padding bg-white">
      <div className="container-narrow">
        <h1
          className="text-display text-text-primary mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Privacy Policy
        </h1>
        <p className="text-body-lg mb-10">
          Nisit Care Homes Inc. is committed to protecting the privacy of individuals who interact with our website and services.
        </p>

        <div className="prose max-w-none space-y-8">
          {[
            {
              title: 'Information We Collect',
              content: 'When you submit a contact form on our website, we collect the information you voluntarily provide, including your name, email address, and phone number. We do not collect sensitive medical or diagnostic information through our website forms.',
            },
            {
              title: 'How We Use Your Information',
              content: 'Information collected through our contact form is used solely to respond to your inquiry and to follow up about care and support services. We do not use your information for marketing purposes without your consent.',
            },
            {
              title: 'Information Sharing',
              content: 'We do not sell, rent, or share your personal information with third parties for commercial purposes. Information may be shared internally within Nisit Care Homes Inc. only for the purpose of responding to your inquiry.',
            },
            {
              title: 'Data Security',
              content: 'We take reasonable measures to protect the personal information you share with us. However, no method of internet transmission is 100% secure.',
            },
            {
              title: 'Your Rights',
              content: 'You may request access to, or correction of, the personal information we hold about you by contacting us at info@nisitcare.ca.',
            },
            {
              title: 'Contact',
              content: 'For privacy-related questions, contact Nisit Care Homes Inc. at info@nisitcare.ca or (825) 882-3404.',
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

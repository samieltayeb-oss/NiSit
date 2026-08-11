import { META } from '@/lib/constants'; // Assuming this exists or falls back
import { FAQ_ITEMS } from '@/lib/constants'; // Assuming this exists
import Image from 'next/image';
import FAQAccordion from './FAQAccordion';
import CTASection from '@/components/sections/CTASection';

import { Metadata } from 'next';

export const metadata: Metadata = {
  ...META.faq,
  alternates: { canonical: '/faq' }
};

export default function FAQPage() {
  // Fallback in case FAQ_ITEMS doesn't exist yet
  const faqs = FAQ_ITEMS || [
    { question: 'What is FSCD?', answer: 'Family Support for Children with Disabilities...' },
    { question: 'What is PDD?', answer: 'Persons with Developmental Disabilities...' }
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/faq.jpg" 
            alt="FAQ" 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <span className="text-overline text-primary-300 mb-4 block tracking-wider uppercase">Common Questions</span>
            <h1 className="text-display text-white mb-6">Answers to your questions about Nisit</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Find out more about our services, funding options, and how we can support you and your family.
            </p>
          </div>
        </div>
      </section>

      {/* Accordion FAQ */}
      <section className="section-padding bg-gray-50">
        <div className="container-site">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding bg-white text-center">
        <div className="container-site max-w-2xl">
          <h2 className="text-headline mb-6">Still have questions? We're happy to chat.</h2>
          <p className="text-body-lg text-gray-600 mb-8">
            Reach out to our team directly for personalized answers.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="tel:8258823404" className="text-[#065f46] font-semibold text-lg hover:underline">
              825-882-3404
            </a>
            <span className="text-gray-300">|</span>
            <a href="mailto:info@nisitcare.com" className="text-[#065f46] font-semibold text-lg hover:underline">
              info@nisitcare.com
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection variant="green" headline="Still have questions? We're here to help." />
    </main>
  );
}


import Link from 'next/link';
import Image from 'next/image';
// @ts-ignore
import { FUNDING_OPTIONS, META } from '@/lib/constants';
import CTASection from '@/components/sections/CTASection';

export const metadata = {
  ...META?.funding,
  title: 'Funding Guide — Nisit Care Homes',
  description: 'Learn about disability support funding options in Alberta, including PDD, FSCD, and private pay options.',
  alternates: { canonical: '/funding' }
};

export default function FundingPage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/funding.jpg" 
            alt="Funding Guide" 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <span className="text-overline text-primary-300 mb-4 block tracking-wider uppercase">Understanding Your Options</span>
            <h1 className="text-display text-white mb-6">Finding the right path to support</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Alberta provides government-funded programs to help families access disability support services. 
              Here's what you need to know to navigate your options.
            </p>
          </div>
        </div>
      </section>

      {/* Funding Details */}
      <section className="section-padding bg-white">
        <div className="container-content max-w-4xl mx-auto space-y-12">
          
          {/* PDD Section */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-secondary-600"></div>
            <h2 className="text-3xl font-bold text-secondary-900 mb-2 font-[var(--font-display)]">Persons with Developmental Disabilities (PDD)</h2>
            <p className="text-lg text-secondary-600 font-medium mb-6">For adults 18 and older</p>
            
            <div className="space-y-6 text-gray-700">
              <p className="text-body-lg">
                The PDD program provides funding to help adults with developmental disabilities live as independently as possible in their community.
              </p>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">What it covers:</h3>
                <p>Funding can be used for community living supports, employment supports, community access supports, and specialized services.</p>
              </div>
              <div className="bg-[#f0f7f4] p-5 rounded-xl text-sm">
                <span className="font-bold text-secondary-800">Eligibility Note:</span> To be eligible for PDD, an individual must have a developmental disability that significantly limits their ability to function in daily life, and the disability must have occurred before age 18.
              </div>
            </div>
          </div>

          {/* FSCD Section */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-primary-500"></div>
            <h2 className="text-3xl font-bold text-secondary-900 mb-2 font-[var(--font-display)]">Family Support for Children with Disabilities (FSCD)</h2>
            <p className="text-lg text-primary-600 font-medium mb-6">For children under 18</p>
            
            <div className="space-y-6 text-gray-700">
              <p className="text-body-lg">
                The FSCD program works with families to provide support and services that help them raise their child with a disability at home.
              </p>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">What it covers:</h3>
                <p>Support may include respite care, counseling services, specialized medical and developmental supports, and more.</p>
              </div>
              <div className="bg-[#fdf8f5] p-5 rounded-xl text-sm">
                <span className="font-bold text-primary-700">Eligibility Note:</span> The child must have a severe disability or condition that significantly limits their ability to function in normal daily living.
              </div>
            </div>
          </div>

          {/* Private Pay Section */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>
            <h2 className="text-3xl font-bold text-secondary-900 mb-2 font-[var(--font-display)]">Private Pay</h2>
            <p className="text-lg text-amber-600 font-medium mb-6">Flexible, out-of-pocket support</p>
            
            <div className="space-y-6 text-gray-700">
              <p className="text-body-lg">
                Private pay is an option for families who may not qualify for government funding, are waiting for funding approval, or wish to supplement their existing funded services.
              </p>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">How it works:</h3>
                <p>
                  We offer customizable service packages tailored to your specific needs. Our team will work with you to develop a support plan and provide a clear, transparent fee structure.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Not sure which applies? */}
      <section className="bg-[#fdf8f5] py-16 text-center">
        <div className="container-content max-w-2xl mx-auto">
          <h2 className="text-headline font-bold text-secondary-900 mb-4 font-[var(--font-display)]">Not sure which applies?</h2>
          <p className="text-body-lg text-gray-700 mb-8">
            Navigating the funding landscape can be overwhelming. Our experienced team is here to help you 
            understand your options and guide you toward the right resources.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg inline-block">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section-padding bg-white pb-24">
        <div className="container-content max-w-3xl mx-auto">
          <div className="border border-gray-200 p-6 rounded-xl bg-gray-50 text-center">
            <p className="italic text-sm text-gray-600">
              This information is provided for general awareness only. Funding eligibility and service coverage decisions 
              are made by Alberta Supports. Nisit encourages families to contact Alberta Supports directly for official guidance.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection 
        variant="green" 
        headline="Not sure where to start? Talk to Nisit." 
        primaryCta={{ label: 'Book a Consultation', href: '/contact' }} 
      />
    </main>
  );
}


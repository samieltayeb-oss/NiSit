import { Metadata } from 'next';
import Image from 'next/image';
import { Home, Globe, Shield, Clock, HeartHandshake } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Residential & Outreach Support Calgary | 24/7 Care | Nisit Care Homes',
  description: 'Premium 24/7 residential care and flexible outreach support in Calgary.',
};

export default function ResidentialOutreachPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Residential & Outreach Support",
    "provider": {
      "@type": "Organization",
      "name": "Nisit Care Homes"
    },
    "areaServed": "Calgary, AB",
    "description": "Premium 24/7 residential care and flexible outreach support."
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/residential-outreach.jpg" 
            alt="Residential & Outreach Support" 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Residential & Outreach Support</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Comprehensive care solutions designed to meet individuals exactly where they are—whether that means 24/7 support in our structured homes or flexible assistance in the community.
            </p>
          </div>
        </div>
      </section>
      
      {/* Two Sub-sections */}
      <section className="section-padding container-site">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Residential */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col">
            <div className="bg-[#065f46] p-8 text-white">
              <Home className="w-12 h-12 mb-4 text-primary" />
              <h2 className="text-3xl font-bold mb-2">Residential Support</h2>
              <p className="text-[#065f46] bg-white inline-block px-3 py-1 rounded-full text-sm font-semibold">24/7 Structured Care</p>
            </div>
            <div className="p-8 flex-1">
              <p className="text-gray-700 mb-6 text-lg">
                Our residential support homes offer a safe, highly structured, and nurturing environment for individuals requiring round-the-clock care and supervision.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-gray-700">24/7 awake or asleep staffing based on individual safety requirements.</span>
                </li>
                <li className="flex gap-3">
                  <HeartHandshake className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-gray-700">Comprehensive management of daily living, medication administration, and behavioral support.</span>
                </li>
                <li className="flex gap-3">
                  <Home className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-gray-700">A true 'home' environment where housemates are carefully matched and individual rooms are personalized.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Outreach */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col">
            <div className="bg-[#ff8648] p-8 text-white">
              <Globe className="w-12 h-12 mb-4 text-[#022a1e]" />
              <h2 className="text-3xl font-bold mb-2">Outreach Support</h2>
              <p className="text-[#ff8648] bg-white inline-block px-3 py-1 rounded-full text-sm font-semibold">Flexible & Community-Based</p>
            </div>
            <div className="p-8 flex-1">
              <p className="text-gray-700 mb-6 text-lg">
                Outreach support is designed for individuals who live independently or with family, but require scheduled, targeted assistance to maintain their lifestyle.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-gray-700">Flexible hours, meeting the individual in their own home or in the community.</span>
                </li>
                <li className="flex gap-3">
                  <HeartHandshake className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-gray-700">Support with specific goals: attending appointments, paying bills, grocery shopping, or managing household tasks.</span>
                </li>
                <li className="flex gap-3">
                  <Globe className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-gray-700">Preventing crises by offering regular check-ins and consistent, reliable mentorship.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* For whom & FAQ */}
      <section className="section-padding bg-gray-50">
        <div className="container-content">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-headline mb-6 text-[#022a1e]">Who Qualifies</h2>
                <p className="text-gray-700 mb-4">Our residential and outreach services are available to:</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="font-medium text-gray-800">PDD-Funded Adults:</span> <span className="text-gray-600">Individuals with Persons with Developmental Disabilities (PDD) funding approval.</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="font-medium text-gray-800">Private Pay:</span> <span className="text-gray-600">Families or individuals opting to fund their care directly.</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="font-medium text-gray-800">Complex Needs:</span> <span className="text-gray-600">Individuals requiring specialized behavioral or medical support in a home setting.</span>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="text-headline mb-6 text-[#022a1e]">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">How are housemates selected for residential care?</h3>
                    <p className="text-gray-600">We take matching very seriously. We consider personality, lifestyle preferences, daily routines, and support needs to ensure a harmonious living environment for everyone in the home.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Can outreach hours change week to week?</h3>
                    <p className="text-gray-600">Yes, outreach support is highly flexible. While having a consistent schedule is often beneficial, we can adjust hours to accommodate special events, appointments, or changing support needs.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection headline="24/7 support for people who need it most." />
    </main>
  );
}

import Link from 'next/link';
import { SERVICES } from '@/lib/constants';
import CTASection from '@/components/sections/CTASection';

export const metadata = {
  title: 'Our Services — Nisit Care Homes',
  description: 'Explore the comprehensive disability support services offered by Nisit Care Homes, including life skills support, outreach, and community inclusion.',
  alternates: { canonical: '/services' }
};

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero */}
      <section className="bg-[#f0f7f4] section-padding text-center">
        <div className="container-content max-w-3xl mx-auto py-12">
          <span className="text-overline text-secondary-600 mb-4 block tracking-wider uppercase">How We Help</span>
          <h1 className="text-display font-bold text-secondary-900 mb-6 font-[var(--font-display)]">Support designed around your life</h1>
          <p className="text-body-lg text-gray-700">
            Our comprehensive services are built on three core pillars: empowering independence, 
            providing dedicated outreach, and fostering vibrant community inclusion. We tailor 
            every aspect of our support to meet your unique needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-content">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...SERVICES].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-l-primary-500 border-t border-r border-b border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all flex flex-col">
                <div className="text-primary-500 mb-4 h-8 w-8">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div className="text-sm font-bold text-gray-400 mb-2 font-[var(--font-display)]">0{index + 1}</div>
                <h3 className="text-title font-bold text-secondary-900 mb-2 font-[var(--font-display)]">{service.title}</h3>
                <p className="text-sm font-medium text-primary-600 mb-4">{service.tagline}</p>
                <p className="text-body text-gray-600 mb-6 flex-1">{service.description}</p>
                <Link href={service.href || '/services'} className="text-secondary-600 font-medium hover:text-secondary-800 mt-auto inline-flex items-center group">
                  Explore service <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How our support works */}
      <section className="bg-[#fdf8f5] section-padding">
        <div className="container-content">
          <div className="text-center mb-16">
            <h2 className="text-headline font-bold text-secondary-900 mb-4 font-[var(--font-display)]">How our support works</h2>
            <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">The foundational pillars that guide our person-centred approach.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="w-12 h-12 bg-secondary-100 text-secondary-700 rounded-lg flex items-center justify-center font-bold text-xl mb-6 font-[var(--font-display)]">1</div>
              <h3 className="text-title font-bold text-gray-900 mb-3 font-[var(--font-display)]">Empowering Independence & Life Skills Support</h3>
              <p className="text-body text-gray-700">
                We focus on building practical life skills that enhance personal autonomy. From daily living activities 
                to financial literacy and self-care, our team provides hands-on guidance to help individuals confidently 
                manage their everyday lives.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center font-bold text-xl mb-6 font-[var(--font-display)]">2</div>
              <h3 className="text-title font-bold text-gray-900 mb-3 font-[var(--font-display)]">Outreach Support Services</h3>
              <p className="text-body text-gray-700">
                Our outreach programs are designed to meet individuals where they are. Whether in the home or the 
                community, we offer flexible, responsive support that adapts to changing needs and ensures consistent 
                progress toward personal goals.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center font-bold text-xl mb-6 font-[var(--font-display)]">3</div>
              <h3 className="text-title font-bold text-gray-900 mb-3 font-[var(--font-display)]">Empowered Living & Community Inclusion</h3>
              <p className="text-body text-gray-700">
                True empowerment extends beyond the home. We actively facilitate meaningful connections within the 
                broader community, supporting individuals to participate in recreational, social, and vocational 
                opportunities that enrich their lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Funding Strip */}
      <section className="py-12 bg-secondary-900 text-white text-center">
        <div className="container-content">
          <p className="text-sm font-medium tracking-wide uppercase mb-6 opacity-80">Funding Options Accepted</p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-xl md:text-2xl font-bold font-[var(--font-display)]">
            <span>PDD</span>
            <span className="text-primary-500 font-light">|</span>
            <span>FSCD</span>
            <span className="text-primary-500 font-light">|</span>
            <span>Private Pay</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection 
        variant="primary" 
        headline="Looking for the right support service?" 
        primaryCta={{ label: 'Contact Us Today', href: '/contact' }} 
      />
    </main>
  );
}


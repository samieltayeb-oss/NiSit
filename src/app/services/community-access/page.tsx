import { Metadata } from 'next';
import Image from 'next/image';
import { Map, Calendar, Ticket, Compass, Car } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Community Access Support Calgary | Disability Support | Nisit Care Homes',
  description: 'Inclusive community access, recreational programs, and social outings in Calgary.',
};

export default function CommunityAccessPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Community Access",
    "provider": {
      "@type": "Organization",
      "name": "Nisit Care Homes"
    },
    "areaServed": "Calgary, AB",
    "description": "Inclusive community access, recreational programs, and social outings."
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
            src="/images/heroes/community-access.jpg" 
            alt="Community Access" 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Community Access</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Fostering genuine inclusion and meaningful participation in the Calgary community, going beyond just supervised outings to create true belonging.
            </p>
          </div>
        </div>
      </section>
      
      {/* Philosophy */}
      <section className="section-padding bg-sage/20 border-b border-sage/50">
         <div className="container-content text-center">
            <h2 className="text-headline mb-6 text-primary">Genuine Inclusion</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              We believe community access is about more than just being physically present in the community. It's about active engagement, building relationships, discovering passions, and feeling like a valued member of society. We support individuals in finding their place in Calgary.
            </p>
         </div>
      </section>

      {/* Activities */}
      <section className="section-padding container-site">
        <h2 className="text-headline mb-12 text-center">Ways We Engage</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Calendar, title: 'Recreational Programs', desc: 'Supporting participation in adapted or mainstream sports, fitness classes, and specialized day programs.' },
            { icon: Ticket, title: 'Cultural Events', desc: 'Attending festivals, museums, theater performances, and concerts across the city.' },
            { icon: Map, title: 'Social Activities', desc: 'Facilitating meetups, community group participation, and library visits to build social networks.' },
            { icon: Compass, title: 'Parks & Nature', desc: 'Exploring Calgary\'s extensive pathway system, parks, and outdoor spaces for physical and mental wellbeing.' },
            { icon: Car, title: 'Appointments & Errands', desc: 'Safe transportation and advocacy support during medical appointments and personal shopping.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-primary/50 transition-colors group">
              <item.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-title mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* For whom & FAQ */}
      <section className="section-padding bg-gray-50">
        <div className="container-content grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-headline mb-6">Who This Is For</h2>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Adults with developmental disabilities seeking active lifestyles.
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Individuals facing social isolation who want to build connections.
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Those who need structured support to navigate public spaces safely.
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  PDD-funded individuals looking to maximize their community inclusion hours.
                </li>
              </ul>
            </div>
          </div>
          <div>
            <h2 className="text-headline mb-6">Frequently Asked Questions</h2>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">Do you provide transportation?</h3>
              <p className="text-gray-600 mb-4">Yes, we provide safe transportation to and from all community activities. We also incorporate public transit training as part of the outing if increasing transit independence is one of your goals.</p>
              
              <h3 className="font-bold text-gray-900 mb-2">Who covers the cost of activities?</h3>
              <p className="text-gray-600">While the support staff's time is covered under our service agreement (often through PDD funding), the cost of admission tickets, meals out, or specific program fees is typically the responsibility of the individual, though we actively seek out free or subsidized community activities.</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection headline="Ready to connect with Calgary's community?" />
    </main>
  );
}

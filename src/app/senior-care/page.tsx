import Image from 'next/image';
import Link from 'next/link';
import { Heart, Users, Home, Map } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export const metadata = {
  title: 'Senior Care & Support Services Calgary | Nisit Care Homes',
  description: 'Compassionate, dignified senior care and support services in Calgary. Helping seniors maintain independence and quality of life.',
  alternates: { canonical: '/senior-care' }
};

export default function SeniorCarePage() {
  const services = [
    {
      title: 'Personal Care & Daily Support',
      description: 'Respectful assistance with hygiene, grooming, and mobility.',
      icon: Heart
    },
    {
      title: 'Companionship & Social Connection',
      description: 'Engaging conversations and activities to prevent isolation.',
      icon: Users
    },
    {
      title: 'Home & Meal Support',
      description: 'Light housekeeping and preparation of nutritious, comforting meals.',
      icon: Home
    },
    {
      title: 'Community Outings & Activities',
      description: 'Accompaniment to appointments, errands, and social events.',
      icon: Map
    }
  ];

  return (
    <main>
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/senior-care.jpg" 
            alt="Dignity, companionship, and comfort — every day." 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Dignity, companionship, and comfort — every day.</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Our senior care services are designed to provide warmth, safety, and a high quality of life for your loved ones in Calgary, ensuring they feel valued and supported in their daily routines.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-4">Our Senior Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="card bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6 text-[#ff8648]">
                  <service.icon size={24} />
                </div>
                <h3 className="text-title mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-orange-50 section-padding">
        <div className="container-site max-w-4xl text-center">
          <h2 className="text-headline mb-8 text-[#ff8648]">Our Care Philosophy</h2>
          <div className="text-body-lg text-gray-700">
            <p>
              We believe in culturally inclusive care that deeply respects each person's history, traditions, and personal preferences. Our goal is to create a warm, home-like environment where seniors can age with grace, dignity, and a profound sense of belonging.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section-padding bg-white">
        <div className="container-site max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-headline">Starting senior care</h2>
            <p className="text-gray-600 mt-4">A simple process to bring comfort to your loved ones.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 rounded-full bg-[#ff8648] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
              <h3 className="text-title mb-4">Reach Out</h3>
              <p className="text-gray-600">Contact us to share your loved one's needs.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 rounded-full bg-[#ff8648] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
              <h3 className="text-title mb-4">We Have a Conversation</h3>
              <p className="text-gray-600">We meet to discuss preferences, requirements, and care plans.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 rounded-full bg-[#ff8648] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
              <h3 className="text-title mb-4">Care Begins</h3>
              <p className="text-gray-600">Our compassionate team steps in to provide support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection 
        variant="primary" 
        headline="Caring support — at every stage of life." 
      />
    </main>
  );
}


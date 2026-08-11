import Image from 'next/image';
import Link from 'next/link';
import { Home, Target, Map, Briefcase, Building, HeartHandshake } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export const metadata = {
  title: 'Adult Disability Support Calgary | PDD Support | Nisit Care Homes',
  description: 'Independence-focused disability support for adults in Calgary through PDD funding and private pay. Person-centred support from Nisit Care Homes.',
  alternates: { canonical: '/adult-support' }
};

export default function AdultSupportPage() {
  const services = [
    {
      title: 'Daily Living Support',
      description: 'Assistance with personal care and daily routines in a respectful manner.',
      icon: Home
    },
    {
      title: 'Life Skills Coaching',
      description: 'Building skills for budgeting, cooking, and independent living.',
      icon: Target
    },
    {
      title: 'Community Access',
      description: 'Fostering connections through recreational and social community participation.',
      icon: Map
    },
    {
      title: 'Work & Volunteer Readiness',
      description: 'Support in finding and maintaining meaningful employment or volunteer roles.',
      icon: Briefcase
    },
    {
      title: 'Residential Support',
      description: 'Safe, supportive housing options that promote independence.',
      icon: Building
    },
    {
      title: 'Outreach Support',
      description: 'Flexible support for individuals living independently in the community.',
      icon: HeartHandshake
    }
  ];

  return (
    <main>
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/adult-support.jpg" 
            alt="Independence is more than a goal — it's a right." 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Independence is more than a goal — it's a right.</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              We offer empowering, person-centred disability support for adults in Calgary. Whether through PDD funding or private pay, our focus is on building independence, dignity, and a meaningful life.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section-padding bg-white">
        <div className="container-site max-w-4xl text-center">
          <h2 className="text-headline mb-8">Our approach</h2>
          <div className="text-body-lg text-gray-700 space-y-6">
            <p>
              At Nisit Care Homes, we believe that true support is person-centred. This means we listen to your goals, preferences, and aspirations, and tailor our services to help you achieve them. 
            </p>
            <p>
              Our dedicated staff works alongside you to build independence and uphold your dignity in everything you do. We see potential in everyone and are committed to creating pathways to a fulfilling life.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-50 section-padding">
        <div className="container-site">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-4">How we support adults</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="card bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-6 text-[#065f46]">
                  <service.icon size={24} />
                </div>
                <h3 className="text-title mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PDD Explainer */}
      <section className="bg-[#e9f2ee] section-padding">
        <div className="container-site max-w-4xl">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-green-100 text-center">
            <h2 className="text-headline mb-6 text-[#065f46]">What is PDD?</h2>
            <p className="text-body-lg mb-6">
              Persons with Developmental Disabilities (PDD) is an Alberta provincial program that helps eligible adults (18 and older) access the services they need to live independently and participate in their communities.
            </p>
            <p className="mb-8">
              For eligibility and application details, please contact <strong>Alberta Supports</strong>.
            </p>
            <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600 inline-block">
              <em>Please note: Nisit Care Homes delivers services to individuals with approved PDD funding and does not manage the application process.</em>
            </div>
          </div>
        </div>
      </section>

      {/* Community Access Image Section */}
      <section className="relative h-[400px] lg:h-[500px]">
        <Image 
          src="/images/community-access.jpg" 
          alt="Community Connection" 
          fill 
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center px-4">
            <h2 className="text-display text-white mb-4">Connection is Everything</h2>
            <p className="text-xl text-white max-w-2xl mx-auto">
              We focus on meaningful community inclusion, ensuring that every individual feels a sense of belonging.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection 
        variant="green" 
        headline="Build a life of independence — with the right support." 
      />
    </main>
  );
}


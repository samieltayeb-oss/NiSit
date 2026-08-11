import Image from 'next/image';
import Link from 'next/link';
import { Heart, Target, Map, Home } from 'lucide-react';
import CTASection from '@/components/sections/CTASection'; // Assuming this exists

export const metadata = {
  title: 'Children & Youth Disability Support Calgary | FSCD | Nisit Care Homes',
  description: 'Specialized support for children and youth with disabilities in Calgary. Compassionate care through FSCD and private pay options.',
  alternates: { canonical: '/children-youth' }
};

export default function ChildrenYouthPage() {
  const services = [
    {
      title: 'Daily Care & Personal Support',
      description: 'Compassionate assistance with daily living activities to ensure comfort and well-being.',
      icon: Heart
    },
    {
      title: 'Life Skills Development',
      description: 'Targeted support to help youth build independence and essential everyday skills.',
      icon: Target
    },
    {
      title: 'Community Access & Activities',
      description: 'Engaging social and recreational opportunities within the Calgary community.',
      icon: Map
    },
    {
      title: 'Home & Meal Support',
      description: 'Assistance with household routines and nutritious meal preparation.',
      icon: Home
    }
  ];

  return (
    <main>
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/children-youth.jpg" 
            alt="Every child deserves the chance to flourish." 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Every child deserves the chance to flourish.</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              We provide compassionate, individualized support for children and youth with disabilities in Calgary. 
              Through FSCD funding and private pay arrangements, we partner with families to create nurturing environments where children can thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Who this is for */}
      <section className="bg-[#e9f2ee] section-padding">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative h-[400px] lg:h-[500px] w-full">
              <Image 
                src="/images/children-youth.jpg" 
                alt="Families and children receiving support" 
                fill 
                className="object-cover rounded-3xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-headline mb-6 text-[#065f46]">Support for children and families</h2>
              <p className="text-body-lg mb-6">
                Navigating the FSCD system and finding the right support can be challenging. We are here to help families 
                create stable, supportive environments for their children.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-[#ff8648] mr-3 mt-1">●</span>
                  <span>Children with developmental disabilities needing compassionate care.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#ff8648] mr-3 mt-1">●</span>
                  <span>Children requiring daily living support to thrive at home.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#ff8648] mr-3 mt-1">●</span>
                  <span>Families needing reliable respite support to recharge.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#ff8648] mr-3 mt-1">●</span>
                  <span>Youth building independence skills as they transition toward adulthood.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-headline mb-6">What we provide</h2>
            <p className="text-body-lg text-gray-600">
              Our person-centred services are tailored to meet the unique needs of each child and family.
            </p>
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

      {/* FSCD Explainer */}
      <section className="bg-orange-50 section-padding">
        <div className="container-site max-w-4xl">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-orange-100 text-center">
            <h2 className="text-headline mb-6 text-[#ff8648]">What is FSCD?</h2>
            <p className="text-body-lg mb-6">
              The Family Support for Children with Disabilities (FSCD) program is an Alberta government initiative that provides funding to eligible families of children under 18 with disabilities.
            </p>
            <p className="mb-8">
              To find out if you qualify, contact <strong>Alberta Supports</strong>. 
            </p>
            <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600 inline-block">
              <em>Please note: Nisit Care Homes provides services directly to approved families and does not process FSCD applications.</em>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection 
        variant="primary" 
        headline="Let's find the right support for your child." 
      />
    </main>
  );
}


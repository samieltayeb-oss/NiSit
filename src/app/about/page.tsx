import Image from 'next/image';
import Link from 'next/link';
import CTASection from '@/components/sections/CTASection';

export const metadata = {
  title: 'About Nisit Care Homes — Person-Centred Disability Support in Calgary',
  description: 'Learn about Nisit Care Homes Inc., our mission, values, and person-centred approach to disability and family support in Calgary, Alberta.',
  alternates: { canonical: '/about' }
};

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/about.jpg" 
            alt="Care should feel personal." 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Care should feel personal.</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              At Nisit Care Homes, we believe that effective support begins with truly understanding the individual. 
              Our person-centred philosophy ensures that every care plan is tailored to the unique goals, 
              culture, and aspirations of the people we serve.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-[#fdf8f5] section-padding text-center">
        <div className="container-content max-w-4xl mx-auto">
          <blockquote className="text-3xl md:text-4xl italic font-medium text-secondary-800 mb-8 font-[var(--font-display)]">
            "We believe every person — regardless of ability — deserves to live with dignity, independence, and a genuine sense of belonging in their community."
          </blockquote>
          <p className="text-body-lg text-gray-700">
            Our mission is to provide compassionate, high-quality, and culturally inclusive support services 
            that empower individuals with disabilities and their families to thrive. We are dedicated to 
            fostering environments where everyone feels safe, respected, and valued.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-[#f0f7f4] section-padding">
        <div className="container-content">
          <div className="text-center mb-16">
            <h2 className="text-headline font-bold text-secondary-900 mb-4 font-[var(--font-display)]">Our Core Values</h2>
            <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">The principles that guide every interaction and decision at Nisit.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Person-Centred Support', desc: 'Putting the individual\'s choices and goals at the heart of their care.' },
              { title: 'Respect for Dignity', desc: 'Treating everyone with the utmost respect and honoring their autonomy.' },
              { title: 'Safety & Accountability', desc: 'Maintaining the highest standards of safety and transparency in our services.' },
              { title: 'Cultural Sensitivity & Inclusion', desc: 'Celebrating diversity and providing culturally appropriate care.' },
              { title: 'Collaboration', desc: 'Working together with families, professionals, and the community.' },
              { title: 'Trauma-Informed Practice', desc: 'Providing care that is sensitive to the impact of trauma on individuals.' }
            ].map((value, i) => (
              <div key={i} className="bg-[#f0f7f4] p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                  <div className="w-6 h-6 bg-primary-500 rounded-full opacity-50" />
                </div>
                <h3 className="text-title font-bold text-secondary-900 mb-3 font-[var(--font-display)]">{value.title}</h3>
                <p className="text-body text-gray-700">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Support */}
      <section className="section-padding bg-white">
        <div className="container-content">
          <div className="text-center mb-16">
            <h2 className="text-headline font-bold text-secondary-900 mb-4 font-[var(--font-display)]">Who We Support</h2>
            <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">Tailored support across the lifespan.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Children & Youth', desc: 'Specialized support for developmental milestones and family empowerment.', img: '/images/children-youth.jpg', link: '/services/children-youth', bg: 'bg-[#f0f7f4]' },
              { title: 'Adults', desc: 'Fostering independence, life skills, and community inclusion.', img: '/images/adult-independence.jpg', link: '/services/adults', bg: 'bg-[#fdf8f5]' },
              { title: 'Seniors', desc: 'Compassionate care ensuring dignity and comfort in later years.', img: '/images/senior-care.jpg', link: '/services/seniors', bg: 'bg-amber-50' }
            ].map((group, i) => (
              <div key={i} className={`card overflow-hidden ${group.bg} shadow-sm hover:shadow-md transition-shadow flex flex-col rounded-2xl`}>
                <div className="relative h-48 w-full">
                  <Image src={group.img} alt={group.title} fill className="object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-title font-bold text-gray-900 mb-2 font-[var(--font-display)]">{group.title}</h3>
                  <p className="text-body text-gray-700 mb-6 flex-1">{group.desc}</p>
                  <Link href={group.link} className="text-primary-600 font-medium hover:text-primary-700 mt-auto inline-flex items-center group">
                    Learn more <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Care Approach & Team */}
      <section className="bg-white section-padding">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-headline font-bold text-secondary-900 mb-6 font-[var(--font-display)]">Our Approach to Care</h2>
              <p className="text-title font-medium text-primary-600 mb-6 italic">
                "At Nisit, support plans are built with the individual — not for them."
              </p>
              <div className="space-y-4 text-body text-gray-700">
                <p>
                  We believe that the most effective support is collaborative. By partnering with individuals 
                  and their families, we ensure that our care strategies are deeply aligned with their personal 
                  goals, strengths, and preferences. Our person-centred approach means that you are always in 
                  the driver's seat of your support journey.
                </p>
                <p>
                  Furthermore, our commitment to cultural inclusion means we actively work to create environments 
                  where diverse backgrounds and traditions are honored. Our dedicated team receives ongoing 
                  training to provide culturally sensitive care that respects the unique identity of every 
                  person we serve.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg">
              <Image src="/images/about-team.jpg" alt="Nisit Care Team" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection 
        variant="primary" 
        headline="Ready to start a conversation?" 
        primaryCta={{ label: 'Book a Consultation', href: '/contact' }} 
      />
    </main>
  );
}


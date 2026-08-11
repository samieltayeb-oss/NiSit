import { Metadata } from 'next';
import Image from 'next/image';
import { BookOpen, Coffee, DollarSign, Clock, Users, Train } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Life Skills Coaching Calgary | Disability Support | Nisit Care Homes',
  description: 'Empowering life skills coaching for individuals with developmental disabilities in Calgary.',
};

export default function LifeSkillsPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Life Skills Coaching",
    "provider": {
      "@type": "Organization",
      "name": "Nisit Care Homes"
    },
    "areaServed": "Calgary, AB",
    "description": "Empowering life skills coaching for individuals with developmental disabilities."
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
            src="/images/heroes/life-skills.jpg" 
            alt="Life Skills Coaching" 
            fill 
            className="object-cover object-[20%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Life Skills Coaching</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Building confidence and independence through structured, goal-oriented coaching tailored to individual needs and aspirations.
            </p>
          </div>
        </div>
      </section>
      
      {/* Skills Grid */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <h2 className="text-headline text-center mb-12">Areas of Focus</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Coffee, title: 'Meal Preparation', desc: 'Planning, safe cooking techniques, and kitchen hygiene.' },
              { icon: DollarSign, title: 'Budgeting', desc: 'Money management, paying bills, and saving strategies.' },
              { icon: BookOpen, title: 'Personal Hygiene', desc: 'Establishing consistent, independent daily routines.' },
              { icon: Train, title: 'Public Transit', desc: 'Route planning, safety, and confident navigation of Calgary Transit.' },
              { icon: Clock, title: 'Scheduling', desc: 'Time management, using calendars, and keeping appointments.' },
              { icon: Users, title: 'Communication', desc: 'Social skills, self-advocacy, and building healthy relationships.' }
            ].map((item, i) => (
              <div key={i} className="card p-8 flex flex-col items-center text-center hover:shadow-lg transition-shadow border-b-4 border-[#065f46]">
                <div className="w-16 h-16 rounded-full bg-[#065f46]/10 flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-[#065f46]" />
                </div>
                <h3 className="text-title mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-[#065f46] text-white">
         <div className="container-content text-center">
            <h2 className="text-headline mb-6 text-white">Our Coaching Approach</h2>
            <p className="text-xl italic font-light max-w-4xl mx-auto">
              "We believe that independence is not doing everything alone, but having the skills to navigate life confidently. Our coaches act as mentors, breaking down complex tasks into manageable steps, celebrating small victories, and gently guiding individuals toward their personal goals."
            </p>
         </div>
      </section>

      {/* For whom */}
      <section className="section-padding container-content">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-headline mb-6">Who Benefits</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#065f46] mt-2 flex-shrink-0" />
                <p className="text-gray-700">Young adults transitioning into independent or semi-independent living.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#065f46] mt-2 flex-shrink-0" />
                <p className="text-gray-700">Individuals seeking to take more control over their daily routines.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#065f46] mt-2 flex-shrink-0" />
                <p className="text-gray-700">Adults looking to expand their community involvement safely.</p>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-headline mb-6">FAQ</h2>
            <div className="space-y-4">
              <div className="p-5 border border-gray-200 rounded-lg">
                <h3 className="font-bold text-[#065f46] mb-2">How do you measure progress?</h3>
                <p className="text-gray-600 text-sm">We establish collaborative, measurable goals at the start of our coaching relationship. We use positive reinforcement and gentle assessments, tracking milestones in our regular check-ins, and adjusting strategies to ensure the individual feels successful and supported.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection headline="Building independence, one skill at a time." />
    </main>
  );
}

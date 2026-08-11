import { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Activity, Bath, Shirt, Smile, Shield } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Daily Care Support Calgary | Personal Care Services | Nisit Care Homes',
  description: 'Compassionate daily care and personal support services in Calgary.',
};

export default function DailyCarePage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Daily Care Support",
    "provider": {
      "@type": "Organization",
      "name": "Nisit Care Homes"
    },
    "areaServed": "Calgary, AB",
    "description": "Compassionate daily care and personal support services for individuals with developmental disabilities."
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
            src="/images/heroes/daily-care.jpg" 
            alt="Daily Care Support" 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-display text-white mb-6">Daily Care Support</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Compassionate, respectful assistance with everyday activities to help individuals thrive in their daily lives.
            </p>
          </div>
        </div>
      </section>
      
      {/* Content */}
      <section className="section-padding container-content">
        <h2 className="text-headline mb-10 text-center">What Daily Care Includes</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Bath, title: 'Personal Hygiene', desc: 'Respectful support with bathing, grooming, and oral care.' },
            { icon: Shirt, title: 'Dressing', desc: 'Assistance selecting weather-appropriate clothing and dressing.' },
            { icon: Activity, title: 'Mobility', desc: 'Support with safe transfers and navigating the home.' },
            { icon: Heart, title: 'Medication', desc: 'Reminders and safe administration of prescribed medications.' },
            { icon: Smile, title: 'Companionship', desc: 'Meaningful interactions to support emotional well-being.' },
            { icon: Shield, title: 'Safety Monitoring', desc: 'Ensuring a secure environment at all times.' }
          ].map((item, i) => (
            <div key={i} className="card p-6 border-t-4 border-accent">
              <item.icon className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-title mb-2">{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* Philosophy */}
      <section className="bg-sage/30 section-padding">
         <div className="container-content">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border-l-4 border-primary">
               <h2 className="text-headline mb-6 text-primary">How Nisit Approaches Daily Care</h2>
               <p className="text-lg text-gray-700 leading-relaxed mb-6">
                 At Nisit Care Homes, we believe that personal care should never feel clinical or diminished. 
                 Our philosophy centers on maintaining dignity and fostering independence wherever possible. 
                 We don't just "do things for" our individuals; we support them in their daily routines at their own pace, 
                 respecting their preferences, cultural backgrounds, and personal space.
               </p>
            </div>
         </div>
      </section>

      {/* For whom */}
      <section className="section-padding container-content">
        <h2 className="text-headline mb-6">Who This Service Is For</h2>
        <ul className="list-disc pl-6 space-y-3 text-lg mb-12 text-gray-700">
          <li>Individuals with developmental disabilities requiring moderate to complex daily support.</li>
          <li>Seniors with complex needs who need specialized care at home.</li>
          <li>Those recovering from medical procedures needing transitional daily assistance.</li>
          <li>Individuals funded through PDD seeking reliable, compassionate daily caregivers.</li>
        </ul>

        <h2 className="text-headline mb-6 mt-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="text-title font-semibold mb-2">Can daily care be customized to our schedule?</h3>
            <p className="text-gray-600">Yes, our daily care plans are entirely tailored to your preferred routines. Whether you need morning support, evening assistance, or periodic check-ins throughout the day, we design a schedule that works for you.</p>
          </div>
        </div>
      </section>

      <CTASection headline="Every day, supported with care." />
    </main>
  );
}

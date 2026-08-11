import { Metadata } from 'next';
import Image from 'next/image';
import { Home, Utensils, ShoppingCart, Sparkles, CheckCircle2 } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Home & Meal Support Calgary | Disability Support | Nisit Care Homes',
  description: 'Domestic support, meal planning, and home organization in Calgary.',
};

export default function HomeMealSupportPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Home & Meal Support",
    "provider": {
      "@type": "Organization",
      "name": "Nisit Care Homes"
    },
    "areaServed": "Calgary, AB",
    "description": "Domestic support, meal planning, and home organization."
  };

  return (
    <main className="bg-[#fffdf8] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      
      {/* Master Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/heroes/home-meal.jpg" 
            alt="Home & Meal Support" 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-primary-300 font-semibold mb-4 text-overline">
              <Home size={20} /> Domestic Support
            </div>
            <h1 className="text-display text-white mb-6">Home & Meal Support</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Creating comfortable, organized, and nurturing home environments where individuals feel safe and well-cared for.
            </p>
          </div>
        </div>
      </section>

      
      {/* What we help with */}
      <section className="section-padding container-content">
        <h2 className="text-headline mb-10">What We Help With</h2>
        <div className="space-y-6">
          {[
            { title: 'Meal Planning & Preparation', desc: 'Crafting nutritious, appealing meals tailored to dietary needs and personal preferences. We can cook for you or cook with you as a skill-building activity.' },
            { title: 'Grocery Shopping Support', desc: 'Assistance with making lists, budgeting, navigating the grocery store, and putting items away safely.' },
            { title: 'Home Organization', desc: 'Decluttering and organizing living spaces to promote safety and reduce anxiety.' },
            { title: 'Laundry Services', desc: 'Washing, drying, folding, and putting away clothing and linens.' },
            { title: 'Light Housekeeping', desc: 'Maintaining cleanliness through regular dusting, vacuuming, and sanitizing of kitchens and bathrooms.' }
          ].map((item, i) => (
            <div key={i} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 font-bold text-xl">
                {i + 1}
              </div>
              <div>
                <h3 className="text-title mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-primary text-white text-center px-4">
         <div className="container-content">
            <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-xl font-light leading-relaxed">
              We believe a home should feel safe and comfortable. Our domestic support is delivered with the utmost respect for your personal space. We are guests in your home, and our goal is to enhance your living environment so you can focus on the activities you truly enjoy.
            </p>
         </div>
      </section>

      {/* For whom & FAQ */}
      <section className="section-padding container-content">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-headline mb-6">Who This Supports</h2>
            <p className="text-gray-700 mb-4">This service is ideal for:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Individuals living independently who need help managing household tasks.</li>
              <li>Families seeking respite from domestic responsibilities to focus on caregiving.</li>
              <li>Adults with mobility challenges who find household chores physically taxing.</li>
              <li>Those who benefit from structured routines in diet and home environment.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-headline mb-6">FAQ</h2>
            <div className="space-y-4">
              <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">Do you accommodate special diets?</h3>
                <p className="text-gray-600">Absolutely. We are experienced in accommodating specific dietary requirements, including diabetic, gluten-free, dairy-free, pureed, and culturally specific diets. We plan meals closely with you to ensure they are both safe and enjoyable.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection headline="Home should always feel like home." />
    </main>
  );
}

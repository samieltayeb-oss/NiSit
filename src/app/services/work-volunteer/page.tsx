import { Metadata } from 'next';
import Image from 'next/image';
import { Briefcase, FileText, Target, Mic, TrendingUp } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Work & Volunteer Readiness Calgary | Vocational Support | Nisit Care Homes',
  description: 'Vocational support, resume building, and interview preparation for individuals with disabilities.',
};

export default function WorkVolunteerPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Work & Volunteer Readiness",
    "provider": {
      "@type": "Organization",
      "name": "Nisit Care Homes"
    },
    "areaServed": "Calgary, AB",
    "description": "Vocational support, resume building, and interview preparation."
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
            src="/images/heroes/work-volunteer.jpg" 
            alt="Work & Volunteer Readiness" 
            fill 
            className="object-cover object-[80%_center]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 w-full">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-white font-semibold tracking-wider text-sm mb-6 uppercase">
              Vocational Support
            </span>
            <h1 className="text-display text-white mb-6">Work & Volunteer Readiness</h1>
            <p className="text-body-lg !text-white/90 mb-8">
              Empowering individuals to discover their strengths, build professional skills, and confidently pursue meaningful employment or volunteer opportunities.
            </p>
          </div>
        </div>
      </section>
      
      {/* What we support */}
      <section className="section-padding container-site">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-headline mb-8 text-slate-900 font-bold">Building the Foundation for Success</h2>
            <div className="space-y-6">
              {[
                { icon: Briefcase, title: 'Workplace Skills', desc: 'Understanding workplace etiquette, timekeeping, following instructions, and task completion.' },
                { icon: FileText, title: 'CV & Resume Readiness', desc: 'Highlighting strengths and experiences to create compelling resumes and cover letters.' },
                { icon: Target, title: 'Role Exploration', desc: 'Identifying interests and matching them with potential volunteer roles or employment sectors.' },
                { icon: Mic, title: 'Communication Practice', desc: 'Mock interviews, practicing self-advocacy, and learning how to communicate effectively with supervisors.' },
                { icon: TrendingUp, title: 'Confidence Building', desc: 'Fostering a growth mindset and overcoming anxieties related to new professional environments.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-100 p-8 md:p-12 rounded-3xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
             <h3 className="text-2xl font-bold text-slate-900 mb-6 relative z-10">Why Vocational Support Matters</h3>
             <p className="text-slate-700 text-lg leading-relaxed relative z-10 mb-6">
               Having a job or a dedicated volunteer role provides more than just income or activity. It offers a sense of purpose, identity, and profound connection to the community. 
             </p>
             <p className="text-slate-700 text-lg leading-relaxed relative z-10">
               Our role is to bridge the gap between potential and opportunity, ensuring our clients enter the workforce or volunteer sector prepared and confident.
             </p>
          </div>
        </div>
      </section>

      {/* For whom & FAQ */}
      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <h2 className="text-headline mb-6 text-slate-900 font-bold">Who This Helps</h2>
              <ul className="space-y-4">
                <li className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-primary">
                  <span className="font-semibold text-slate-800 block">Young Adults Transitioning</span>
                  <span className="text-slate-600 text-sm">Graduating individuals looking to take their first steps into the workforce or volunteer sector.</span>
                </li>
                <li className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-primary">
                  <span className="font-semibold text-slate-800 block">PDD-Supported Individuals</span>
                  <span className="text-slate-600 text-sm">Adults with developmental disabilities seeking meaningful daytime activities and vocational engagement.</span>
                </li>
                <li className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-primary">
                  <span className="font-semibold text-slate-800 block">Individuals Re-entering the Workforce</span>
                  <span className="text-slate-600 text-sm">Those who have taken a break and need support refreshing their skills and confidence.</span>
                </li>
              </ul>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-headline mb-6 text-slate-900 font-bold">FAQ</h2>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">Do you place individuals in jobs directly?</h3>
                <p className="text-slate-600 mb-6">While we are not an employment agency, we are a readiness program. We provide the extensive coaching needed to be successful. We can assist in job searching and applications, and we can advocate alongside the individual, but our focus is on building the client's internal capacity to secure and maintain a position.</p>
                
                <h3 className="font-bold text-slate-900 mb-2">Can support continue after they get a volunteer role?</h3>
                <p className="text-slate-600">Yes, we can provide transitional on-site support to help the individual settle into their new role, understand the specific workplace dynamics, and eventually fade our support as their independence grows.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection headline="Help finding meaningful work and volunteering opportunities." />
    </main>
  );
}

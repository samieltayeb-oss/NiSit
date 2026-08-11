'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Home, Users, Briefcase, Building, Sparkles, ArrowRight } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';

const constellationServices = [
  {
    id: 'daily-care',
    title: 'Daily Care',
    description: 'Personalized assistance with daily activities to promote dignity and well-being.',
    href: '/services/daily-care',
    icon: Heart,
    color: '#ff8648',
    position: { x: -320, y: -220 },
    bgImage: '/images/senior-care.jpg',
  },
  {
    id: 'life-skills',
    title: 'Life Skills',
    description: 'Programs focused on building life skills for greater independence.',
    href: '/services/life-skills',
    icon: Sparkles,
    color: '#065f46',
    position: { x: 320, y: -220 },
    bgImage: '/images/adult-independence.jpg',
  },
  {
    id: 'home-meal',
    title: 'Home & Meal',
    description: 'Support with household tasks, meal prep, and creating a comfortable home.',
    href: '/services/home-meal-support',
    icon: Home,
    color: '#ff8648',
    position: { x: -450, y: 0 },
    bgImage: '/images/hero-family.jpg',
  },
  {
    id: 'community-access',
    title: 'Community Access',
    description: 'Facilitating active participation in local community events and programs.',
    href: '/services/community-access',
    icon: Users,
    color: '#065f46',
    position: { x: 450, y: 0 },
    bgImage: '/images/community-access.jpg',
  },
  {
    id: 'work-volunteer',
    title: 'Work & Volunteer',
    description: 'Guidance and support in finding and maintaining employment or volunteer roles.',
    href: '/services/work-volunteer',
    icon: Briefcase,
    color: '#ff8648',
    position: { x: -320, y: 220 },
    bgImage: '/images/adult-independence.jpg', 
  },
  {
    id: 'residential',
    title: 'Residential',
    description: 'Safe and supportive living environments tailored to individual needs.',
    href: '/services/residential-outreach',
    icon: Building,
    color: '#065f46',
    position: { x: 320, y: 220 },
    bgImage: '/images/senior-care.jpg', 
  }
];

const generatePath = (x: number, y: number) => {
  return `M 0 0 C ${x * 0.5} 0, ${x * 0.5} ${y}, ${x} ${y}`;
};

export default function ServicesEcosystem() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Desktop Layout */}
        <div className="hidden lg:flex relative w-full h-[800px] items-center justify-center rounded-[3rem] overflow-hidden bg-gray-900 shadow-2xl">
          
          {/* Background Images */}
          {constellationServices.map((service) => (
            <motion.div
              key={`bg-${service.id}`}
              className="absolute inset-0 z-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: hoveredId === service.id ? 0.3 : 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <Image 
                src={service.bgImage}
                alt={service.title}
                fill
                className="object-cover"
                sizes="100vw"
                quality={80}
              />
              <div className="absolute inset-0 bg-gray-900/40 mix-blend-multiply" />
            </motion.div>
          ))}
          
          {/* Central Text */}
          <div className="absolute z-10 text-center pointer-events-none flex flex-col items-center justify-center">
            <motion.div
              animate={{ opacity: hoveredId ? 0.1 : 1, scale: hoveredId ? 0.95 : 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-wide max-w-lg mx-auto leading-tight drop-shadow-lg">
                HOW CAN WE <br />
                <span className="text-[#ff8648]">SUPPORT</span> YOU?
              </h2>
            </motion.div>
          </div>

          {/* SVG Paths */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="-600 -400 1200 800">
            {constellationServices.map(service => {
              const isHovered = hoveredId === service.id;
              const isDimmed = hoveredId !== null && !isHovered;

              return (
                <motion.path
                  key={`path-${service.id}`}
                  d={generatePath(service.position.x, service.position.y)}
                  fill="none"
                  stroke={isHovered ? service.color : 'rgba(255,255,255,0.15)'}
                  strokeWidth={isHovered ? 3 : 1}
                  strokeDasharray={isHovered ? "none" : "6 6"}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  animate={{ 
                    opacity: isDimmed ? 0.2 : 1,
                    strokeDasharray: isHovered ? "none" : "6 6",
                  }}
                  className="transition-colors duration-500"
                />
              );
            })}
          </svg>

          {/* Nodes */}
          <div className="absolute inset-0 z-20" style={{ transform: 'translate(50%, 50%)' }}>
            {constellationServices.map(service => {
              const isHovered = hoveredId === service.id;
              const isDimmed = hoveredId !== null && !isHovered;
              
              return (
                <motion.div
                  key={service.id}
                  className="absolute flex flex-col items-center justify-center"
                  style={{
                    left: service.position.x,
                    top: service.position.y,
                    x: '-50%',
                    y: '-50%',
                  }}
                  animate={{
                    opacity: isDimmed ? 0.3 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  onHoverStart={() => setHoveredId(service.id)}
                  onHoverEnd={() => setHoveredId(null)}
                >
                  <Link href={service.href} className="group relative flex flex-col items-center">
                    <MagneticButton strength={20}>
                      <motion.div 
                        className={`w-[88px] h-[88px] rounded-full flex items-center justify-center shadow-2xl transition-colors duration-300 ${isHovered ? 'bg-white' : 'bg-gray-800/60 backdrop-blur-md border border-gray-600'}`}
                        animate={{ scale: isHovered ? 1.08 : 1 }}
                      >
                        <service.icon className={`w-10 h-10 transition-colors duration-300 ${isHovered ? (service.color === '#ff8648' ? 'text-[#ff8648]' : 'text-[#065f46]') : 'text-gray-200'}`} />
                      </motion.div>
                    </MagneticButton>
                    
                    <div className="mt-5 text-center min-w-[220px]">
                      <h3 className="text-xl font-bold text-white font-display mb-2 drop-shadow-md">{service.title}</h3>
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, height: 0, y: -10 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -10 }}
                            className="overflow-hidden"
                          >
                            <p className="text-gray-200 text-sm max-w-[220px] mx-auto mb-3 drop-shadow-md">{service.description}</p>
                            <span className="text-[#ff8648] text-xs font-bold tracking-wider flex items-center justify-center gap-1">
                              EXPLORE SERVICE <ArrowRight className="w-3 h-3" />
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="text-center mb-8 px-4">
            <span className="text-[#ff8648] font-bold tracking-wider uppercase text-sm mb-2 block">
              How We Can Help
            </span>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-3">
              HOW CAN WE <span className="text-[#ff8648]">SUPPORT</span> YOU?
            </h2>
            <p className="text-gray-600 font-body text-sm max-w-xs mx-auto">
              Swipe to explore our personalized care services.
            </p>
          </div>

          {/* Horizontal Snap Scroll Carousel */}
          <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 px-5 pb-6 -mx-4 sm:-mx-6">
            {constellationServices.map((service, index) => (
              <div 
                key={service.id}
                className="w-[85vw] max-w-[320px] snap-center shrink-0 flex flex-col bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-xl"
              >
                {/* Card Image Header */}
                <div className="relative h-44 w-full overflow-hidden">
                  <Image 
                    src={service.bgImage}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  <span className="absolute top-4 left-4 text-xs font-bold text-white/90 uppercase tracking-widest bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    0{index + 1}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <h3 className="text-xl font-display font-bold text-white drop-shadow-md">
                      {service.title}
                    </h3>
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                      <service.icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-surface-warm">
                  <p className="text-gray-700 font-body text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <Link 
                    href={service.href}
                    className="inline-flex items-center justify-between w-full h-12 px-5 rounded-full bg-[#ff8648] text-white font-semibold text-sm shadow-md active:scale-95 transition-all"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-text-muted mt-2 font-medium">
            ← Swipe to view more services →
          </p>
        </div>
        
      </div>
    </section>
  );
}

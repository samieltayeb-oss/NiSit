'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LIFE_STAGES } from '@/lib/constants';
import MagneticButton from '@/components/ui/MagneticButton';

// Fallback data in case LIFE_STAGES doesn't have everything
const stages = [
  {
    id: 'children',
    title: 'Children & Youth',
    headline: 'Nurturing Growth and Potential',
    description: 'Specialized care for children and youth with complex needs, focusing on developmental milestones and community integration.',
    funding: ['FSCD', 'Private Pay'],
    href: '/services/children-youth',
    image: '/images/children-youth.jpg',
    bgClass: 'bg-[#fefce8]', // warm cream
  },
  {
    id: 'adults',
    title: 'Adults',
    headline: 'Empowering Independence',
    description: 'Comprehensive support programs designed to foster independence, skill development, and active community participation for adults.',
    funding: ['PDD', 'Private Pay'],
    href: '/services/adults',
    image: '/images/adult-independence.jpg',
    bgClass: 'bg-[#ecfdf5]', // sage green
  },
  {
    id: 'seniors',
    title: 'Seniors',
    headline: 'Dignity in Later Years',
    description: 'Compassionate care for aging individuals, ensuring comfort, safety, and a high quality of life in their senior years.',
    funding: ['Private Pay'],
    href: '/services/seniors',
    image: '/images/senior-care.jpg',
    bgClass: 'bg-[#fffbeb]', // warm
  },
];

const StageText = ({ stage, index, setActiveIndex }: { stage: any; index: number; setActiveIndex: (idx: number) => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  useEffect(() => {
    if (isInView) {
      setActiveIndex(index);
    }
  }, [isInView, index, setActiveIndex]);

  return (
    <div ref={ref} className="h-screen flex flex-col justify-center px-8 md:px-16">
      <div className="max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <span className="text-[var(--color-primary-500)] font-bold tracking-wider uppercase text-sm mb-4 block">
            {stage.title}
          </span>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            {stage.headline}
          </h3>
          <p className="text-lg text-gray-700 mb-8 font-body">
            {stage.description}
          </p>
          
          <div className="flex flex-wrap gap-3 mb-10">
            {stage.funding.map((fund: string, i: number) => (
              <motion.span 
                key={fund} 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className="px-4 py-2 rounded-full bg-white shadow-sm text-sm font-medium text-gray-800 border border-gray-100"
              >
                {fund}
              </motion.span>
            ))}
          </div>

          <MagneticButton strength={25}>
            <Link 
              href={stage.href || '#'}
              className="inline-flex items-center gap-2 bg-[var(--color-primary-500)] text-white px-8 py-4 rounded-full font-medium hover:bg-orange-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              Learn More
              <ArrowRight className="w-5 h-5" />
            </Link>
          </MagneticButton>
        </motion.div>
      </div>
    </div>
  );
};

export default function LifeStages() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Use LIFE_STAGES from constants if available and matches shape, otherwise use fallback
  const data = Array.isArray(LIFE_STAGES) && LIFE_STAGES.length > 0 ? LIFE_STAGES.map((item: any, i: number) => ({...stages[i], ...item})) : stages;

  return (
    <section className={`relative transition-colors duration-700 ${data[activeIndex].bgClass}`}>
      {/* Mobile Layout */}
      <div className="block lg:hidden">
        <div className="container mx-auto px-4 py-16 text-center">
          <span className="text-[var(--color-primary-500)] font-bold tracking-wider uppercase text-sm mb-4 block">
            Care For Every Stage of Life
          </span>
        </div>
        {data.map((stage: any) => (
          <div key={stage.id} className="mb-16 px-4">
            <div className="relative h-64 w-full rounded-3xl overflow-hidden mb-8">
              <Image 
                src={stage.image} 
                alt={stage.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="text-center">
              <span className="text-[var(--color-primary-500)] font-bold tracking-wider uppercase text-sm mb-2 block">
                {stage.title}
              </span>
              <h3 className="text-3xl font-display font-bold text-gray-900 mb-4">
                {stage.headline}
              </h3>
              <p className="text-gray-700 mb-6 font-body">
                {stage.description}
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {stage.funding.map((fund: string) => (
                  <span key={fund} className="px-3 py-1 rounded-full bg-white shadow-sm text-sm font-medium text-gray-800">
                    {fund}
                  </span>
                ))}
              </div>
              <Link 
                href={stage.href || '#'}
                className="inline-flex items-center gap-2 bg-[var(--color-primary-500)] text-white px-6 py-3 rounded-full font-medium"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block container mx-auto px-4 relative">
        <div className="absolute top-16 left-8 md:left-16 z-10">
          <span className="text-[var(--color-primary-500)] font-bold tracking-wider uppercase text-sm">
            Care For Every Stage of Life
          </span>
        </div>

        <div className="flex">
          {/* Left: Scrollable Text */}
          <div className="w-1/2 relative z-10 pb-[20vh]">
            {data.map((stage: any, index: number) => (
              <StageText 
                key={stage.id} 
                stage={stage} 
                index={index} 
                setActiveIndex={setActiveIndex} 
              />
            ))}
          </div>

          {/* Right: Sticky Image */}
          <div className="w-1/2 sticky top-0 h-screen flex items-center justify-center p-12">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={data[activeIndex].image}
                    alt={data[activeIndex].title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/5 rounded-3xl" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

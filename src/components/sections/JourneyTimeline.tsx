'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import MagneticButton from '@/components/ui/MagneticButton';

const steps = [
  {
    id: '01',
    title: 'TELL US WHAT YOU NEED',
    description: 'Reach out to our team. We listen first—understanding your unique situation, challenges, and goals without any pressure.',
    image: '/images/hero-family.jpg',
  },
  {
    id: '02',
    title: "LET'S TALK",
    description: 'We schedule a thoughtful conversation to discuss potential paths. We explore options, funding, and the best fit for your life.',
    image: '/images/senior-care.jpg',
  },
  {
    id: '03',
    title: 'BUILD THE RIGHT SUPPORT',
    description: 'Together, we design a personalized support plan. We match you with the right caregivers, programs, and community resources.',
    image: '/images/adult-independence.jpg',
  },
  {
    id: '04',
    title: 'MOVE FORWARD TOGETHER',
    description: 'Your journey begins. We stay by your side, adapting the support as your needs evolve and celebrating your milestones.',
    image: '/images/community-access.jpg',
  }
];

const NodeDot = () => (
  <motion.div 
    initial={{ scale: 0.8, backgroundColor: '#e5e7eb' }}
    whileInView={{ scale: [0.8, 1.5, 1], backgroundColor: '#c70a70' }}
    viewport={{ margin: "-50% 0px -50% 0px", once: true }}
    transition={{ duration: 0.6 }}
    className="w-6 h-6 rounded-full border-4 border-white shadow-md relative z-20"
  />
);

const TimelineNode = ({ step, align }: { step: any, align: 'left'|'right' }) => {
  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ margin: "-50% 0px -50% 0px", once: true }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.25 } }
      }}
      className={`flex flex-col gap-3 w-full ${align === 'right' ? 'md:items-end md:text-right' : 'md:items-start md:text-left'}`}
    >
      <motion.span 
        variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50 } } }}
        className="text-[#c70a70] font-bold text-xl tracking-widest font-display"
      >
        {step.id}
      </motion.span>
      <motion.h3 
        variants={{ hidden: { opacity: 0, x: align === 'right' ? 30 : -30 }, visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 50 } } }}
        className="text-3xl lg:text-4xl font-display font-bold text-gray-900 leading-tight"
      >
        {step.title}
      </motion.h3>
      <motion.p 
        variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
        className="text-gray-600 text-lg max-w-md font-body mt-2"
      >
        {step.description}
      </motion.p>
      <motion.div
        variants={{ hidden: { opacity: 0, scale: 0.9, filter: 'blur(10px)' }, visible: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.5 } } }}
        className="mt-6 rounded-3xl overflow-hidden shadow-2xl w-full max-w-[380px] aspect-[4/3] relative"
      >
        <Image src={step.image} alt={step.title} fill className="object-cover" />
      </motion.div>
    </motion.div>
  );
};

export default function JourneyTimeline() {
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: desktopProgress } = useScroll({
    target: desktopContainerRef,
    offset: ["start center", "end center"]
  });

  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileContainerRef,
    offset: ["start center", "end center"]
  });

  const desktopPathLength = useSpring(desktopProgress, { stiffness: 60, damping: 20 });
  const mobilePathLength = useSpring(mobileProgress, { stiffness: 60, damping: 20 });

  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-[#065f46] font-bold tracking-wider uppercase text-sm mb-4 block">
            Your Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Starting is simpler than you think
          </h2>
          <p className="text-xl text-gray-600 font-body">
            We guide you every step of the way to ensure you feel supported and heard.
          </p>
        </div>

        {/* Desktop Winding Timeline */}
        <div ref={desktopContainerRef} className="hidden lg:block relative w-full max-w-5xl mx-auto h-[1800px]">
          
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 1800">
            {/* Background Track */}
            <path 
              d="
                M 200 200 
                C 200 450, 800 450, 800 666 
                C 800 900, 200 900, 200 1133 
                C 200 1350, 800 1350, 800 1600
              "
              fill="none"
              stroke="#f3f4f6"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Animated Path */}
            <motion.path 
              d="
                M 200 200 
                C 200 450, 800 450, 800 666 
                C 800 900, 200 900, 200 1133 
                C 200 1350, 800 1350, 800 1600
              "
              fill="none"
              stroke="#c70a70"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ pathLength: desktopPathLength }}
            />
          </svg>

          {/* Nodes */}
          <div className="absolute top-[200px] left-[200px] w-[450px] -translate-y-1/2 translate-x-12">
            <TimelineNode step={steps[0]} align="left" />
          </div>

          <div className="absolute top-[666px] left-[800px] w-[450px] -translate-y-1/2 -translate-x-[100%] -ml-12">
            <TimelineNode step={steps[1]} align="right" />
          </div>

          <div className="absolute top-[1133px] left-[200px] w-[450px] -translate-y-1/2 translate-x-12">
            <TimelineNode step={steps[2]} align="left" />
          </div>

          <div className="absolute top-[1600px] left-[800px] w-[450px] -translate-y-1/2 -translate-x-[100%] -ml-12">
            <TimelineNode step={steps[3]} align="right" />
          </div>
          
          {/* Node Dots on the path */}
          {[200, 666, 1133, 1600].map((y, index) => {
            const x = index % 2 === 0 ? 200 : 800;
            return (
              <div key={index} className="absolute" style={{ top: y, left: x, transform: 'translate(-50%, -50%)' }}>
                 <NodeDot />
              </div>
            )
          })}
        </div>

        {/* Mobile Vertical Timeline */}
        <div ref={mobileContainerRef} className="lg:hidden relative w-full pt-10 pb-20 pl-6">
          {/* Vertical Lines */}
          <div className="absolute top-0 bottom-0 left-[23px] w-[4px] bg-gray-100 rounded-full" />
          <motion.div 
            className="absolute top-0 bottom-0 left-[23px] w-[4px] bg-[#c70a70] origin-top rounded-full"
            style={{ scaleY: mobilePathLength }}
          />

          <div className="flex flex-col gap-24 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="relative pl-10">
                <div className="absolute left-[3px] top-6 -translate-x-1/2">
                   <NodeDot />
                </div>
                <TimelineNode step={step} align="left" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-center">
          <MagneticButton strength={30}>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center px-10 py-5 bg-[#c70a70] text-white rounded-full font-bold hover:bg-[#a6085d] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-lg shadow-pink-900/20"
            >
              Start Your Journey Today
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

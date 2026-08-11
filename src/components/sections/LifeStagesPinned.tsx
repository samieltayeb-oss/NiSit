'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const stages = [
  {
    id: 'children',
    num: '01',
    title: 'CHILDREN & YOUTH',
    headline: 'Nurturing Growth and Potential',
    description: 'Specialized care for children and youth with complex needs, focusing on developmental milestones and community integration.',
    funding: ['FSCD', 'Private Pay'],
    href: '/services/children-youth',
    image: '/images/children-youth.jpg',
    bgColor: '#fdf8f5', // warm cream
  },
  {
    id: 'adults',
    num: '02',
    title: 'ADULTS',
    headline: 'Empowering Independence',
    description: 'Comprehensive support programs designed to foster independence, skill development, and active community participation for adults.',
    funding: ['PDD', 'Private Pay'],
    href: '/services/adults',
    image: '/images/adult-independence.jpg',
    bgColor: '#f0f7f4', // soft sage
  },
  {
    id: 'seniors',
    num: '03',
    title: 'SENIORS',
    headline: 'Dignity in Later Years',
    description: 'Compassionate care for aging individuals, ensuring comfort, safety, and a high quality of life in their senior years.',
    funding: ['Private Pay'],
    href: '/services/seniors',
    image: '/images/senior-care.jpg',
    bgColor: '#fdf8f5', // warm neutral
  },
];

export default function LifeStagesPinned() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
        }
      });

      // Transition 1: Children -> Adults
      tl.to(containerRef.current, { backgroundColor: stages[1].bgColor, duration: 1, ease: 'none' }, 0);
      tl.to('.progress-dot', { top: '50%', duration: 1, ease: 'none' }, 0);
      
      tl.to('.stage-text-0', { y: -50, autoAlpha: 0, duration: 0.5 }, 0);
      tl.fromTo('.stage-text-1', { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.5);

      // Explicitly animate autoAlpha to guarantee visibility toggles
      tl.to('.stage-img-0', { autoAlpha: 0, duration: 1, ease: 'none' }, 0);
      tl.to('.stage-img-1', { autoAlpha: 1, duration: 1, ease: 'none' }, 0);

      // Transition 2: Adults -> Seniors
      tl.to(containerRef.current, { backgroundColor: stages[2].bgColor, duration: 1, ease: 'none' }, 1);
      tl.to('.progress-dot', { top: '100%', duration: 1, ease: 'none' }, 1);
      
      tl.to('.stage-text-1', { y: -50, autoAlpha: 0, duration: 0.5 }, 1);
      tl.fromTo('.stage-text-2', { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 1.5);

      tl.to('.stage-img-1', { autoAlpha: 0, duration: 1, ease: 'none' }, 1);
      tl.to('.stage-img-2', { autoAlpha: 1, duration: 1, ease: 'none' }, 1);
    });

    // Mobile Animations
    mm.add("(max-width: 1023px)", () => {
      if (isReducedMotion) return;
      
      gsap.utils.toArray('.mobile-stage').forEach((stage: any) => {
        gsap.from(stage, {
          scrollTrigger: {
            trigger: stage,
            start: "top 85%",
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out"
        });
      });
    });

    return () => mm.revert();
  }, { scope: containerRef, dependencies: [] });

  return (
    <section 
      ref={containerRef} 
      className="relative w-full"
      style={{ backgroundColor: stages[0].bgColor }}
    >
      {/* Desktop Layout */}
      <div className="hidden lg:flex h-screen w-full items-center justify-between">
        
        {/* Progress Timeline */}
        <div className="w-24 xl:w-32 flex justify-center items-center h-full relative z-20">
          <div className="relative h-[60vh] w-[2px] bg-black/10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-black/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-black/20" />
            <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-black/20" />
            
            <div className="progress-dot absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#c70a70] shadow-[0_0_12px_rgba(199,10,112,0.6)] z-10" />
          </div>
        </div>

        {/* Text Content */}
        <div className="flex-1 relative h-full flex items-center pr-12 xl:pr-24">
          {stages.map((stage, i) => (
            <div 
              key={stage.id} 
              className={`stage-text-${i} absolute inset-0 flex flex-col justify-center pr-8`}
              style={{
                opacity: i === 0 ? 1 : 0,
                visibility: i === 0 ? 'visible' : 'hidden',
                transform: i === 0 ? 'translateY(0)' : 'translateY(50px)'
              }}
            >
              <div className="max-w-xl">
                <span className="text-[#ff8648] font-bold tracking-wider uppercase text-sm mb-4 block">
                  {stage.num} {stage.title}
                </span>
                <h3 className="text-4xl xl:text-5xl 2xl:text-6xl font-display font-bold text-gray-900 mb-6 leading-tight">
                  {stage.headline}
                </h3>
                <p className="text-lg xl:text-xl text-gray-700 mb-8 font-body leading-relaxed">
                  {stage.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-10">
                  {stage.funding.map((fund) => (
                    <span key={fund} className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm text-sm font-medium text-gray-800 border border-black/5">
                      {fund}
                    </span>
                  ))}
                </div>

                <Link 
                  href={stage.href}
                  className="inline-flex items-center gap-2 bg-[#ff8648] text-white px-8 py-4 rounded-full font-medium hover:bg-[#e6753c] transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Images */}
        <div className="w-[50vw] xl:w-[55vw] h-screen relative overflow-hidden flex-shrink-0">
          {stages.map((stage, i) => (
            <div 
              key={stage.id} 
              className={`stage-img-${i} absolute inset-0 w-full h-full`}
              style={{ 
                zIndex: i,
                opacity: i === 0 ? 1 : 0,
                visibility: i === 0 ? 'visible' : 'hidden'
              }}
            >
              <Image
                src={stage.image}
                alt={stage.title}
                fill
                className="object-cover"
                priority={i === 0}
              />
              {/* Subtle overlay for better text contrast if needed, but images are separate so just a nice tint */}
              <div className="absolute inset-0 bg-black/5" />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="block lg:hidden py-20 px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-[#ff8648] font-bold tracking-wider uppercase text-sm mb-4 block">
            Care For Every Stage of Life
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            A Journey of Support
          </h2>
        </div>
        
        <div className="space-y-12 max-w-lg mx-auto">
          {stages.map((stage) => (
            <div key={stage.id} className="mobile-stage bg-white rounded-[2rem] overflow-hidden shadow-xl border border-black/5">
              <div className="relative h-64 sm:h-72 w-full">
                <Image 
                  src={stage.image}
                  alt={stage.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10">
                <span className="text-[#ff8648] font-bold tracking-wider uppercase text-sm mb-3 block">
                  {stage.num} {stage.title}
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-4">
                  {stage.headline}
                </h3>
                <p className="text-gray-700 mb-6 font-body text-base sm:text-lg">
                  {stage.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {stage.funding.map((fund) => (
                    <span key={fund} className="px-3 py-1 rounded-full bg-gray-50 text-sm font-medium text-gray-700 border border-gray-100">
                      {fund}
                    </span>
                  ))}
                </div>
                <Link 
                  href={stage.href}
                  className="inline-flex items-center gap-2 text-[#ff8648] font-bold hover:text-[#e6753c] transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

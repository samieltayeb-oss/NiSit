'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowDown, Phone, Shield, Heart, Star, MapPin } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import MagneticButton from '@/components/ui/MagneticButton'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

// ============================================================
// CINEMATIC SLIDES
// ============================================================
const SLIDES = [
  { word: 'INDEPENDENCE', img: '/images/heroes/adult-support.jpg' },
  { word: 'CONNECTION', img: '/images/heroes/community-access.jpg' },
  { word: 'BELONGING', img: '/images/heroes/home-hero.jpg' },
  { word: 'DIGNITY', img: '/images/heroes/senior-care.jpg' },
]

// ============================================================
// TRUST BADGES 
// ============================================================
const trustBadges = [
  { icon: Shield, label: 'PDD Support' },
  { icon: Heart, label: 'FSCD Support' },
  { icon: Star, label: 'Private Pay' },
  { icon: MapPin, label: 'Calgary, Alberta' },
]

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  
  useGSAP(() => {
    // --------------------------------------------------------
    // SCROLL TRIGGER TRANSITION (Signature 02)
    // --------------------------------------------------------
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: '+=70%',
      pin: true,
      pinSpacing: false,
    });

    // Content subtle shrink/fade on scroll
    gsap.to('.hero-content-wrapper', {
      scale: 0.9,
      opacity: 0,
      y: -100,
      filter: 'blur(12px)',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=80%',
        scrub: 1.2,
      }
    });

    // Background gains depth on scroll
    gsap.to('.hero-bg-container', {
      scale: 1.2,
      opacity: 0.6,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=80%',
        scrub: 1.2,
      }
    });

    // --------------------------------------------------------
    // INITIAL LOAD CHOREOGRAPHY (Signature 01)
    // --------------------------------------------------------
    const tl = gsap.timeline();

    // Initial state setup
    gsap.set('.hero-slide', { opacity: 0, scale: 1.1 });
    gsap.set('.hero-slide-0', { opacity: 1 });
    gsap.set('.hero-word', { opacity: 0, y: 50, filter: 'blur(12px)', scale: 0.95, transformOrigin: 'left center' });

    // Background appears
    tl.fromTo('.hero-slide-0', 
      { scale: 1.1, opacity: 0, filter: 'blur(20px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 2.2, ease: 'power3.out' },
      0.0
    );
    
    tl.fromTo('.hero-overline', { opacity: 0, y: 30, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out' }, 0.6);
    tl.fromTo('.hero-title-1', { opacity: 0, yPercent: 100, rotateX: 15 }, { opacity: 1, yPercent: 0, rotateX: 0, duration: 1.2, ease: 'power4.out' }, 0.7);
    tl.fromTo('.hero-title-2', { opacity: 0, yPercent: 100, rotateX: 15 }, { opacity: 1, yPercent: 0, rotateX: 0, duration: 1.2, ease: 'power4.out' }, 0.85);
    tl.to('.hero-word-0', { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power4.out' }, 1.1);
    tl.fromTo('.hero-subheadline', { opacity: 0, y: 30, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out' }, 1.3);
    tl.fromTo('.hero-cta-1', { opacity: 0, y: 30, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out' }, 1.45);
    tl.fromTo('.hero-cta-2', { opacity: 0, y: 30, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out' }, 1.55);
    tl.fromTo('.hero-trust-badge', { opacity: 0, y: 20, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.5)' }, 1.7);
    tl.fromTo('.hero-scroll-indicator', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 2.0);

    // Continuous drift for first slide
    gsap.to('.hero-slide-0', { scale: 1.025, xPercent: -1, duration: 15, ease: 'none' });

    // Scroll indicator bounce
    gsap.to('.hero-scroll-icon', {
      y: 8,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });

    // --------------------------------------------------------
    // CYCLE LOOP
    // --------------------------------------------------------
    let currentIndex = 0;
    const totalSlides = SLIDES.length;

    const cycleNext = () => {
      const nextIndex = (currentIndex + 1) % totalSlides;

      // Reset next background
      gsap.set(`.hero-slide-${nextIndex}`, { scale: 1, xPercent: 0, opacity: 0, zIndex: 1 });
      gsap.set(`.hero-slide-${currentIndex}`, { zIndex: 0 });
      
      // Background crossfade
      gsap.to(`.hero-slide-${nextIndex}`, { opacity: 1, duration: 2.5, ease: 'easeInOut' });
      // Continuous drift for next
      gsap.to(`.hero-slide-${nextIndex}`, { scale: 1.025, xPercent: -1, duration: 15, ease: 'none' });
      
      // Word transition
      gsap.to(`.hero-word-${currentIndex}`, { opacity: 0, y: -40, filter: 'blur(8px)', duration: 0.8, ease: 'power2.in' });
      gsap.fromTo(`.hero-word-${nextIndex}`, 
        { opacity: 0, y: 40, filter: 'blur(8px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', delay: 0.4 }
      );

      currentIndex = nextIndex;
      gsap.delayedCall(15, cycleNext);
    };

    gsap.delayedCall(15, cycleNext);

  }, { scope: containerRef, dependencies: [] });

  // Pointer depth parallax
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPos = (clientX / innerWidth - 0.5) * 2;
      const yPos = (clientY / innerHeight - 0.5) * 2;

      gsap.to('.hero-bg-container', {
        x: xPos * 4,
        y: yPos * 4,
        duration: 0.8,
        ease: 'power2.out'
      });

      gsap.to('.hero-inner-content', {
        x: -xPos * 4,
        y: -yPos * 4,
        duration: 0.8,
        ease: 'power2.out'
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-0 min-h-[100svh] flex items-center overflow-hidden bg-primary-900"
      aria-label="Hero: Welcome to Nisit Care Homes"
    >
      {/* Cinematic Background */}
      <div className="hero-bg-container absolute -inset-4 z-0 bg-[#042d1c]">
        {SLIDES.map((slide, i) => (
          <div key={slide.word} className={`hero-slide hero-slide-${i} absolute inset-0`}>
            <Image
              src={slide.img}
              alt="Nisit Care Homes Campaign"
              fill
              className="object-cover object-[75%_top] md:object-[80%_center]"
              priority={i === 0}
              sizes="100vw"
              quality={90}
            />
          </div>
        ))}

        {/* Directional Gradient Overlay */}
        <div 
          className="absolute inset-0 hidden md:block z-10" 
          style={{
            background: 'linear-gradient(to right, rgba(4,45,28,0.95) 0%, rgba(4,45,28,0.85) 25%, rgba(4,45,28,0.4) 50%, rgba(4,45,28,0) 80%)'
          }}
        />
        
        {/* Mobile Gradient */}
        <div 
          className="absolute inset-0 md:hidden z-10" 
          style={{
            background: 'linear-gradient(to bottom, rgba(4,45,28,0) 0%, rgba(4,45,28,0.4) 40%, rgba(4,45,28,0.95) 75%, rgba(4,45,28,1) 100%)'
          }}
        />
      </div>

      {/* Content Container */}
      <div className="hero-content-wrapper relative z-20 container-site py-28 md:py-32 lg:py-40 h-full flex flex-col justify-end md:justify-center">
        <div className="hero-inner-content max-w-3xl mt-auto md:mt-0 pt-[30vh] md:pt-0">
          
          {/* Overline */}
          <div className="hero-overline flex items-center gap-3 mb-4 md:mb-6">
            <div className="h-px w-10 bg-primary-400" />
            <span
              className="text-overline text-primary-300"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {SITE_CONFIG.location.city}, {SITE_CONFIG.location.province}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-[3.25rem] leading-[1.1] md:text-hero text-white mb-6">
            <div className="overflow-hidden inline-block"><span className="hero-title-1 block">Care that</span></div>
            <br />
            <div className="overflow-hidden inline-block mb-2"><span className="hero-title-2 block">moves toward</span></div>
            <br className="hidden md:block" />
            
            {/* Elegant Masked Word Transition */}
            <div className="relative h-[1.1em] overflow-hidden inline-flex mt-1 align-bottom">
              {SLIDES.map((slide, i) => (
                <span
                  key={slide.word}
                  className={`hero-word hero-word-${i} gradient-text-primary absolute text-[0.92em] left-0`}
                  style={{ transformOrigin: 'left center' }}
                >
                  {slide.word}
                </span>
              ))}
              {/* Invisible spacer to maintain layout height */}
              <span className="invisible text-[0.92em]">{SLIDES[0].word}</span>
            </div>
          </h1>

          {/* Subheadline */}
          <p className="hero-subheadline text-lg md:text-body-lg !text-white/95 mb-10 max-w-xl leading-relaxed">
            Nisit Care Homes provides personalized disability and family support
            for children, adults, and seniors across Calgary — through PDD,
            FSCD, and private pay arrangements.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10 md:mb-14">
            <MagneticButton className="hero-cta-1">
              <Link 
                href="/contact" 
                className="btn btn-primary btn-lg shadow-lg hover:shadow-xl transition-all duration-300 text-center w-full"
              >
                Find the Right Support
              </Link>
            </MagneticButton>
            <MagneticButton className="hero-cta-2">
              <Link
                href={SITE_CONFIG.contact.phoneHref}
                className="btn btn-outline-white btn-lg border-transparent hover:border-white/30 hover:bg-white/10 transition-all duration-300 text-center justify-center w-full"
              >
                <Phone size={18} />
                {SITE_CONFIG.contact.phoneDisplay}
              </Link>
            </MagneticButton>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-2 md:gap-3">
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="hero-trust-badge flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/10 backdrop-blur-md"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                <badge.icon size={13} className="text-primary-300" />
                <span
                  className="text-xs md:text-sm text-white/90"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 500, letterSpacing: '0.02em' }}
                >
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="hero-scroll-indicator absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20"
        aria-hidden="true"
      >
        <div className="hero-scroll-icon flex flex-col items-center gap-2 text-white/40">
          <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll</span>
          <ArrowDown size={14} />
        </div>
      </div>
    </section>
  )
}

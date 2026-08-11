'use client';

import { motion } from 'framer-motion';
import { Shield, Heart, Users, MapPin, Star, Globe, Home, Clock } from 'lucide-react';
import React from 'react';

const trustItems = [
  { text: 'PDD Accepted', icon: Shield },
  { text: 'FSCD Accepted', icon: Star },
  { text: 'Private Pay', icon: Globe },
  { text: 'Calgary Based', icon: MapPin },
  { text: 'Person-Centred Support', icon: Heart },
  { text: 'Culturally Inclusive', icon: Users },
  { text: 'Community Focused', icon: Home },
  { text: '24/7 Residential Support', icon: Clock },
];

export function TrustStrip() {
  return (
    <section className="bg-white border-y border-[#e2ebe6] py-6 relative overflow-hidden flex items-center justify-center">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .hover\\:pause:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
            transform: translateX(0%);
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
      
      {/* Screen reader only list */}
      <ul className="sr-only">
        {trustItems.map((item, index) => (
          <li key={`sr-${index}`}>{item.text}</li>
        ))}
      </ul>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        className="w-full relative"
      >
        <div className="flex w-max animate-marquee hover:pause whitespace-nowrap" aria-hidden="true">
          {[...trustItems, ...trustItems].map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index} 
                className="flex items-center gap-3 px-8 text-secondary-800 font-medium"
              >
                <Icon className="w-5 h-5 text-primary-500" />
                <span className="text-sm md:text-base font-body">{item.text}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

export default TrustStrip

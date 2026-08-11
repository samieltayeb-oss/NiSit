'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { WHY_NISIT } from '@/lib/constants';
import { Heart, Users, Shield, Clock, Home, MapPin } from 'lucide-react';
import React from 'react';

const icons = [Heart, Users, Shield, Clock, Home, MapPin]; // Fallbacks

export function WhyNisit() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="bg-[#fdf8f5] py-20 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-500 font-bold uppercase tracking-wider text-sm mb-4">Why Families Choose Nisit</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary-900 mb-6 leading-tight">
            Support built around the person — not the other way around.
          </h2>
          <p className="text-lg text-secondary-600 font-body">
            We believe great care starts with listening. Every support plan at Nisit begins with understanding the unique person at its centre.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {WHY_NISIT.map((item: any, index: number) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white rounded-[20px] p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 border border-[#e2ebe6]"
              >
                <div className="w-14 h-14 bg-[#f0f7f4] rounded-2xl flex items-center justify-center mb-6">
                  {/* Inline SVG placeholder, using Lucide fallback if undefined */}
                  <Icon className="w-7 h-7 text-secondary-700" />
                </div>
                <h3 className="text-xl font-display font-bold text-secondary-900 mb-4">{item.title}</h3>
                <p className="text-secondary-600 font-body leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
        
        <div className="mt-16 text-center">
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-white rounded-full font-bold hover:bg-primary-600 transition-colors focus:ring-4 focus:ring-primary-300"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhyNisit

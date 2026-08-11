'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FUNDING_OPTIONS } from '@/lib/constants';
import React from 'react';

export function FundingExplainer() {
  return (
    <section className="bg-gradient-to-b from-[#fdf8f5] to-white py-20 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-500 font-bold uppercase tracking-wider text-sm mb-4">Understanding Your Options</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary-900 mb-6">
            Finding the right path to support
          </h2>
          <p className="text-lg text-secondary-600 font-body">
            Alberta families may be eligible for government-funded care programs. Understanding your options is the first step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* PDD Card - Green themed */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-[#e2ebe6] border-t-4 border-t-secondary-600 flex flex-col"
          >
            <div className="inline-block bg-[#f0f7f4] text-secondary-700 font-bold px-4 py-2 rounded-lg text-sm mb-4 w-fit">
              PDD
            </div>
            <h3 className="text-xl font-display font-bold text-secondary-900 mb-2">Persons with Developmental Disabilities</h3>
            <p className="text-secondary-600 font-body mb-6 flex-grow">
              Government funding for adults (18+) with developmental disabilities to help them participate fully in community life and be as independent as possible.
            </p>
            <div className="bg-gray-50 p-4 rounded-xl mt-auto">
              <p className="text-sm text-secondary-800 font-medium">Eligibility determined by Alberta Supports</p>
            </div>
          </motion.div>

          {/* FSCD Card - Orange themed */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-[#e2ebe6] border-t-4 border-t-primary-500 flex flex-col"
          >
            <div className="inline-block bg-orange-50 text-primary-600 font-bold px-4 py-2 rounded-lg text-sm mb-4 w-fit">
              FSCD
            </div>
            <h3 className="text-xl font-display font-bold text-secondary-900 mb-2">Family Support for Children with Disabilities</h3>
            <p className="text-secondary-600 font-body mb-6 flex-grow">
              Assistance for families with children (under 18) experiencing developmental disabilities, providing resources to help families raise their children at home.
            </p>
            <div className="bg-gray-50 p-4 rounded-xl mt-auto">
              <p className="text-sm text-secondary-800 font-medium">Eligibility determined by Alberta Supports</p>
            </div>
          </motion.div>

          {/* Private Pay Card - Amber/Warm themed */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-[#e2ebe6] border-t-4 border-t-amber-500 flex flex-col"
          >
            <div className="inline-block bg-amber-50 text-amber-700 font-bold px-4 py-2 rounded-lg text-sm mb-4 w-fit">
              Private Pay
            </div>
            <h3 className="text-xl font-display font-bold text-secondary-900 mb-2">Direct & Private Funding</h3>
            <p className="text-secondary-600 font-body mb-6 flex-grow">
              Flexible, immediate support options for families self-funding their care or those waiting for government program approval.
            </p>
            <div className="bg-gray-50 p-4 rounded-xl mt-auto">
              <p className="text-sm text-secondary-800 font-medium">Customizable to your specific needs</p>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 text-center max-w-2xl mx-auto">
          <p className="text-sm text-secondary-500 italic mb-8">
            This is general information only. Funding eligibility is determined by Alberta Supports. Contact us to explore your options — we're happy to help.
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-primary-500 text-primary-500 hover:bg-primary-50 rounded-full font-bold transition-colors focus:ring-4 focus:ring-primary-100"
          >
            Not sure where to start? Talk to Nisit
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FundingExplainer

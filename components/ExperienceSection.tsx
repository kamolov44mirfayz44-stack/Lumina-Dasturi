/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';
import GradientText from './GlitchText';
import { EXPERIENCE_FEATURES } from '../data/festival';

const ExperienceSection: React.FC = () => {
  return (
    <motion.section
      key="experience"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 min-h-[calc(100svh-88px)] pt-32 md:pt-36 pb-20 md:pb-28 bg-black/20 backdrop-blur-sm overflow-hidden flex items-center"
    >
      <div
        className="absolute top-1/2 right-[-20%] w-[50vw] h-[50vw] bg-[#4fb7b3]/20 rounded-full blur-[40px] pointer-events-none will-change-transform"
        style={{ transform: 'translateZ(0)' }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <p className="text-[#a8fbd3] font-mono uppercase tracking-[0.3em] text-xs md:text-sm mb-3">
              Festival muhiti
            </p>
            <h2 className="text-4xl md:text-7xl font-heading font-bold mb-6 md:mb-8 leading-tight">
              Haqiqatdan <br />{' '}
              <GradientText text="TASHQARI" className="text-4xl md:text-7xl" />
            </h2>
            <p className="text-lg md:text-xl text-gray-200 mb-8 md:mb-12 font-light leading-relaxed drop-shadow-md">
              Lumina — bu shunchaki festival emas, balki hissiyotlar
              ekspeditsiyasidir. Biz ilg‘or audio texnologiyalarni generativ
              san’at bilan birlashtirib, tirik va nafas oluvchi tovush
              ekotizimini yaratamiz.
            </p>

            <div className="space-y-6 md:space-y-8">
              {EXPERIENCE_FEATURES.map((feature, i) => (
                <div key={i} className="flex items-start gap-6">
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/5">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl font-bold mb-1 md:mb-2 font-heading">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-300">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 relative h-[400px] md:h-[640px] w-full order-1 lg:order-2">
            <div className="absolute inset-0 bg-gradient-to-br from-[#637ab9] to-[#4fb7b3] rounded-3xl rotate-3 opacity-30 blur-xl" />
            <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop"
                alt="Festival tomoshabinlari"
                className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
                <div className="text-5xl md:text-8xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/0 opacity-50">
                  04
                </div>
                <div className="text-lg md:text-xl font-bold tracking-widest uppercase mt-2 text-white">
                  Interaktiv Hududlar
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ExperienceSection;

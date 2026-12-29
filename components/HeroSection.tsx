/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import GradientText from './GlitchText';
import { Section } from '../types';

interface HeroSectionProps {
  onNavigate: (section: Section) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <motion.section
      key="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-4 pt-20"
    >
      <div className="z-10 text-center flex flex-col items-center w-full max-w-6xl pb-32 md:pb-36">
        {/* Sana / Manzil */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center gap-3 md:gap-6 text-xs md:text-base font-mono text-[#a8fbd3] tracking-[0.2em] md:tracking-[0.3em] uppercase mb-4 bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm"
        >
          <span>Tokio</span>
          <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#4fb7b3] rounded-full animate-pulse" />
          <span>24–26 Okt</span>
        </motion.div>

        {/* Asosiy sarlavha */}
        <div className="relative w-full flex justify-center items-center">
          <GradientText
            text="LUMINA"
            as="h1"
            className="text-[15vw] md:text-[14vw] leading-[0.9] font-black tracking-tighter text-center"
          />
          <motion.div
            className="absolute -z-20 w-[50vw] h-[50vw] bg-white/5 blur-[40px] rounded-full pointer-events-none will-change-transform"
            animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
            style={{ transform: 'translateZ(0)' }}
          />
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: 'circOut' }}
          className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-white/50 to-transparent mt-4 md:mt-8 mb-6 md:mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="text-base md:text-2xl font-light max-w-xl mx-auto text-white/90 leading-relaxed drop-shadow-lg px-4 mb-8 md:mb-10"
        >
          Unutilmas audiovizual sayohat
        </motion.p>

        {/* Bo'limlarga tez o'tish tugmalari */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => onNavigate(Section.LINEUP)}
            className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-[#a8fbd3] transition-colors cursor-pointer"
            data-hover="true"
          >
            Dasturni ko‘rish
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate(Section.EXPERIENCE)}
            className="inline-flex items-center gap-2 border border-white/60 text-white px-7 py-3.5 text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors cursor-pointer bg-black/20 backdrop-blur-sm"
            data-hover="true"
          >
            Tajriba
          </button>
          <button
            onClick={() => onNavigate(Section.TICKETS)}
            className="inline-flex items-center gap-2 border border-[#4fb7b3] text-[#a8fbd3] px-7 py-3.5 text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-[#4fb7b3] hover:text-black transition-colors cursor-pointer bg-black/20 backdrop-blur-sm"
            data-hover="true"
          >
            Chiptalar
          </button>
        </motion.div>
      </div>

      {/* HARAKATLANUVCHI QATOR */}
      <div className="absolute bottom-8 md:bottom-12 left-0 w-full py-4 md:py-6 bg-white text-black z-20 overflow-hidden border-y-4 border-black shadow-[0_0_40px_rgba(255,255,255,0.4)]">
        <motion.div
          className="flex w-fit will-change-transform"
          animate={{ x: '-50%' }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        >
          {[0, 1].map((key) => (
            <div key={key} className="flex whitespace-nowrap shrink-0">
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="text-3xl md:text-7xl font-heading font-black px-8 flex items-center gap-4"
                >
                  LUMINA 2025{' '}
                  <span className="text-black text-2xl md:text-4xl">●</span>{' '}
                  VIZUAL EYFORIYA{' '}
                  <span className="text-black text-2xl md:text-4xl">●</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HeroSection;

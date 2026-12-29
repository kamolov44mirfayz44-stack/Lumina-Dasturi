/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Artist } from '../types';

interface ArtistModalProps {
  artist: Artist | null;
  onClose: () => void;
  onNavigate: (direction: 'next' | 'prev') => void;
}

const ArtistModal: React.FC<ArtistModalProps> = ({
  artist,
  onClose,
  onNavigate,
}) => {
  return (
    <AnimatePresence>
      {artist && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md cursor-auto"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-[#1a1b3b] border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-[#4fb7b3]/10 group/modal"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors"
              data-hover="true"
              aria-label="Yopish"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('prev');
              }}
              className="absolute left-4 bottom-4 translate-y-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-20 p-3 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors border border-white/10 backdrop-blur-sm"
              data-hover="true"
              aria-label="Oldingi ijrochi"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('next');
              }}
              className="absolute right-4 bottom-4 translate-y-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-20 p-3 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors border border-white/10 backdrop-blur-sm md:right-8"
              data-hover="true"
              aria-label="Keyingi ijrochi"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={artist.id}
                  src={artist.image}
                  alt={artist.name}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b3b] via-transparent to-transparent md:bg-gradient-to-r" />
            </div>

            <div className="w-full md:w-1/2 p-8 pb-24 md:p-12 flex flex-col justify-center relative">
              <motion.div
                key={artist.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div className="flex items-center gap-3 text-[#4fb7b3] mb-4">
                  <Calendar className="w-4 h-4" />
                  <span className="font-mono text-sm tracking-widest uppercase">
                    {artist.day}
                  </span>
                </div>

                <h3 className="text-4xl md:text-6xl font-heading font-bold uppercase leading-none mb-2 text-white">
                  {artist.name}
                </h3>

                <p className="text-lg text-[#a8fbd3] font-medium tracking-widest uppercase mb-6">
                  {artist.genre}
                </p>

                <div className="h-px w-20 bg-white/20 mb-6" />

                <p className="text-gray-300 leading-relaxed text-lg font-light mb-8">
                  {artist.description}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ArtistModal;

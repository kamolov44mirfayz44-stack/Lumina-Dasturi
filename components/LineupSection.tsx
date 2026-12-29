/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ArtistCard from './ArtistCard';
import { DAY_FILTERS, LINEUP } from '../data/festival';
import { Artist } from '../types';

interface LineupSectionProps {
  onSelectArtist: (artist: Artist) => void;
}

const LineupSection: React.FC<LineupSectionProps> = ({ onSelectArtist }) => {
  const [activeDay, setActiveDay] = useState<string>('Hammasi');

  const filteredArtists =
    activeDay === 'Hammasi'
      ? LINEUP
      : LINEUP.filter((artist) => artist.day === activeDay);

  return (
    <motion.section
      key="lineup"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 min-h-[calc(100svh-88px)] pt-32 md:pt-36 pb-20 md:pb-28"
    >
      <div className="max-w-[1600px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12 md:mb-16 px-2">
          <div>
            <p className="text-[#a8fbd3] font-mono uppercase tracking-[0.3em] text-xs md:text-sm mb-3">
              Festival dasturi
            </p>
            <h2 className="text-5xl md:text-8xl font-heading font-bold uppercase leading-[0.9] drop-shadow-lg break-words">
              Tovush <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">
                To‘lqinlari
              </span>
            </h2>
          </div>

          {/* Kun bo'yicha saralash */}
          <div className="flex flex-wrap gap-2 md:gap-3">
            {DAY_FILTERS.map((day) => {
              const isActive = activeDay === day;
              return (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-4 md:px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#a8fbd3] text-black border-[#a8fbd3]'
                      : 'bg-black/30 text-white border-white/20 hover:border-white hover:bg-white/10'
                  }`}
                  data-hover="true"
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 bg-black/20 backdrop-blur-sm">
          {filteredArtists.map((artist) => (
            <ArtistCard
              key={artist.id}
              artist={artist}
              onClick={() => onSelectArtist(artist)}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default LineupSection;

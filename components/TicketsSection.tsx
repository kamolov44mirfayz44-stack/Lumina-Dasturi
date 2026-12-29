/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin, Ticket, Zap } from 'lucide-react';
import { TICKET_TIERS } from '../data/festival';

interface TicketsSectionProps {
  purchasingIndex: number | null;
  purchasedIndex: number | null;
  onPurchase: (index: number) => void;
}

const TicketsSection: React.FC<TicketsSectionProps> = ({
  purchasingIndex,
  purchasedIndex,
  onPurchase,
}) => {
  return (
    <motion.section
      key="tickets"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 min-h-[calc(100svh-88px)] pt-32 md:pt-36 pb-20 md:pb-28 px-4 md:px-6 bg-black/30 backdrop-blur-lg flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-5xl md:text-9xl font-heading font-bold opacity-20 text-white">
            KIRISH
          </h2>
          <p className="text-[#a8fbd3] font-mono uppercase tracking-widest -mt-3 md:-mt-8 relative z-10 text-sm md:text-base">
            O‘z chastotangizni band qiling
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TICKET_TIERS.map((ticket, i) => {
            const isPurchasing = purchasingIndex === i;
            const isPurchased = purchasedIndex === i;
            const isDisabled = purchasingIndex !== null || purchasedIndex !== null;

            return (
              <motion.div
                key={i}
                whileHover={isDisabled ? {} : { y: -20 }}
                className={`relative p-8 md:p-10 border border-white/10 backdrop-blur-md flex flex-col min-h-[450px] md:min-h-[550px] transition-colors duration-300 ${ticket.accent} ${isDisabled && !isPurchased ? 'opacity-50 grayscale' : ''} will-change-transform`}
                data-hover={!isDisabled}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-white">
                    {ticket.name}
                  </h3>
                  <div
                    className={`text-5xl md:text-6xl font-bold mb-8 md:mb-10 tracking-tighter ${
                      ticket.color === 'white'
                        ? 'text-white'
                        : ticket.color === 'teal'
                          ? 'text-[#4fb7b3]'
                          : 'text-[#637ab9]'
                    }`}
                  >
                    {ticket.price}
                  </div>
                  <ul className="space-y-4 md:space-y-6 text-sm text-gray-200">
                    <li className="flex items-center gap-3">
                      <Ticket className="w-5 h-5 text-gray-400" /> Umumiy kirish
                    </li>
                    <li className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-gray-400" /> Barcha sahnalar
                    </li>
                    {i > 0 && (
                      <li className="flex items-center gap-3 text-white">
                        <Zap className="w-5 h-5 text-[#a8fbd3]" /> Tezkor kirish
                      </li>
                    )}
                    {i > 1 && (
                      <li className="flex items-center gap-3 text-white">
                        <Globe className="w-5 h-5 text-[#4fb7b3]" /> Sahna orti zonasi
                      </li>
                    )}
                  </ul>
                </div>

                <button
                  onClick={() => onPurchase(i)}
                  disabled={isDisabled}
                  className={`w-full py-4 text-sm font-bold uppercase tracking-[0.2em] border border-white/20 transition-all duration-300 mt-8 group overflow-hidden relative 
                    ${
                      isPurchased
                        ? 'bg-[#a8fbd3] text-black border-[#a8fbd3] cursor-default'
                        : isPurchasing
                          ? 'bg-white/20 text-white cursor-wait'
                          : isDisabled
                            ? 'cursor-not-allowed opacity-50'
                            : 'text-white cursor-pointer hover:bg-white hover:text-black'
                    }`}
                >
                  <span className="relative z-10">
                    {isPurchasing
                      ? 'Rasmiylashtirilmoqda...'
                      : isPurchased
                        ? 'Xarid qilindi'
                        : 'Xarid qilish'}
                  </span>
                  {!isDisabled && !isPurchased && !isPurchasing && (
                    <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out -z-0" />
                  )}
                </button>

                {isPurchased && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-center mt-3 text-white/40 font-mono"
                  >
                    Demo sayt: haqiqiy xarid amalga oshirilmadi
                  </motion.p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default TicketsSection;

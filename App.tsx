/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import CustomCursor from './components/CustomCursor';
import HeroSection from './components/HeroSection';
import LineupSection from './components/LineupSection';
import ExperienceSection from './components/ExperienceSection';
import TicketsSection from './components/TicketsSection';
import ArtistModal from './components/ArtistModal';
import { LINEUP, NAV_ITEMS } from './data/festival';
import { Artist, Section } from './types';

const getSectionFromHash = (): Section => {
  const hash = window.location.hash.replace('#', '') as Section;
  return Object.values(Section).includes(hash) ? hash : Section.HERO;
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(() =>
    getSectionFromHash(),
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [purchasingIndex, setPurchasingIndex] = useState<number | null>(null);
  const [purchasedIndex, setPurchasedIndex] = useState<number | null>(null);

  const navigateToSection = useCallback((section: Section) => {
    setMobileMenuOpen(false);
    setActiveSection(section);
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, '', `#${section}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Brauzer tarixi (orqaga / oldinga) bilan sinxronlashtirish
  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(getSectionFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const navigateArtist = useCallback(
    (direction: 'next' | 'prev') => {
      if (!selectedArtist) return;
      const currentIndex = LINEUP.findIndex((a) => a.id === selectedArtist.id);
      const nextIndex =
        direction === 'next'
          ? (currentIndex + 1) % LINEUP.length
          : (currentIndex - 1 + LINEUP.length) % LINEUP.length;
      setSelectedArtist(LINEUP[nextIndex]);
    },
    [selectedArtist],
  );

  // Ijrochi oynasi uchun klaviatura boshqaruvi
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedArtist) return;
      if (e.key === 'ArrowLeft') navigateArtist('prev');
      if (e.key === 'ArrowRight') navigateArtist('next');
      if (e.key === 'Escape') setSelectedArtist(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArtist, navigateArtist]);

  const handlePurchase = (index: number) => {
    setPurchasingIndex(index);
    setTimeout(() => {
      setPurchasingIndex(null);
      setPurchasedIndex(index);
    }, 3500);
  };

  return (
    <div className="relative min-h-screen flex flex-col text-white selection:bg-[#4fb7b3] selection:text-black cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />

      {/* Navigatsiya */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-8 py-6 bg-[#1f2048]/60 backdrop-blur-md border-b border-white/10">
        <button
          onClick={() => navigateToSection(Section.HERO)}
          className="font-heading text-xl md:text-2xl font-bold tracking-tighter text-white cursor-pointer z-50 bg-transparent border-none hover:text-[#a8fbd3] transition-colors"
          data-hover="true"
        >
          LUMINA
        </button>

        {/* Desktop menyu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-bold tracking-widest uppercase">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateToSection(item.id)}
                className={`relative py-2 transition-colors cursor-pointer bg-transparent border-none ${
                  isActive ? 'text-[#a8fbd3]' : 'text-white hover:text-[#a8fbd3]'
                }`}
                data-hover="true"
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#a8fbd3]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => navigateToSection(Section.TICKETS)}
          className={`hidden md:inline-block border px-8 py-3 text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
            activeSection === Section.TICKETS
              ? 'bg-white text-black border-white'
              : 'border-white text-white bg-transparent hover:bg-white hover:text-black'
          }`}
          data-hover="true"
        >
          Chipta olish
        </button>

        {/* Mobil menyu tugmasi */}
        <button
          className="md:hidden text-white z-50 relative w-10 h-10 flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menyu"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobil menyu oynasi */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#31326f]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateToSection(item.id)}
                  className={`text-3xl font-heading font-bold transition-colors uppercase bg-transparent border-none ${
                    isActive
                      ? 'text-[#a8fbd3] underline underline-offset-8'
                      : 'text-white hover:text-[#a8fbd3]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => navigateToSection(Section.TICKETS)}
              className="mt-6 border border-white px-10 py-4 text-sm font-bold tracking-widest uppercase bg-white text-black"
            >
              Chipta olish
            </button>

            <div className="absolute bottom-10 flex gap-6">
              <a
                href="https://x.com/GoogleAIStudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
              >
                Twitter
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Asosiy alohida bo'limlar */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeSection === Section.HERO && (
            <HeroSection key="hero" onNavigate={navigateToSection} />
          )}
          {activeSection === Section.LINEUP && (
            <LineupSection key="lineup" onSelectArtist={setSelectedArtist} />
          )}
          {activeSection === Section.EXPERIENCE && (
            <ExperienceSection key="experience" />
          )}
          {activeSection === Section.TICKETS && (
            <TicketsSection
              key="tickets"
              purchasingIndex={purchasingIndex}
              purchasedIndex={purchasedIndex}
              onPurchase={handlePurchase}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Pastki qism (barcha bo'limlarda ko'rinadi) */}
      {activeSection !== Section.HERO && (
        <footer className="relative z-10 border-t border-white/10 py-10 md:py-12 bg-black/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="font-heading text-2xl md:text-3xl font-bold tracking-tighter mb-2 text-white">
                LUMINA
              </div>
              <div className="flex gap-2 text-xs font-mono text-gray-400">
                <span>@chanelluuh tomonidan yaratilgan</span>
              </div>
            </div>

            <div className="flex gap-6 md:gap-8 flex-wrap items-center">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateToSection(item.id)}
                  className={`font-bold uppercase text-xs tracking-widest transition-colors cursor-pointer bg-transparent border-none ${
                    activeSection === item.id
                      ? 'text-[#a8fbd3]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  data-hover="true"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="https://x.com/GoogleAIStudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white font-bold uppercase text-xs tracking-widest transition-colors cursor-pointer"
                data-hover="true"
              >
                Twitter
              </a>
            </div>
          </div>
        </footer>
      )}

      {/* Ijrochi tafsilotlari oynasi */}
      <ArtistModal
        artist={selectedArtist}
        onClose={() => setSelectedArtist(null)}
        onNavigate={navigateArtist}
      />
    </div>
  );
};

export default App;
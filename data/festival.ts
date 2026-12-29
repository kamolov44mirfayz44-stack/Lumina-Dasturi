/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Globe, Zap, Music } from 'lucide-react';
import { Artist, Section } from '../types';

export const NAV_ITEMS: { id: Section; label: string }[] = [
  { id: Section.HERO, label: 'Bosh sahifa' },
  { id: Section.LINEUP, label: 'Dastur' },
  { id: Section.EXPERIENCE, label: 'Tajriba' },
  { id: Section.TICKETS, label: 'Chiptalar' },
];

export const LINEUP: Artist[] = [
  {
    id: '1',
    name: 'Neon Void',
    genre: 'Kiberpank Sint',
    day: 'JUM 24',
    image:
      'https://images.pexels.com/photos/1649691/pexels-photo-1649691.jpeg?_gl=1*i3xa2i*_ga*MjE0NTQyMDk5Mi4xNzYzMDYyMDM3*_ga_8JE65Q40S6*czE3NjMxNTk5MjAkbzYkZzEkdDE3NjMxNjE2MjkkajUxJGwwJGgw',
    description:
      'Tovush tubsizligining me’morlari: raqamli va tabiiy ong chegaralarini o‘rganuvchi kuchli sintezator ohanglarini to‘quvchi jamoa.',
  },
  {
    id: '2',
    name: 'Data Mosh',
    genre: 'Glitch Xop',
    day: 'JUM 24',
    image:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop',
    description:
      'Ritmni parchalab, uni yuqori aniqlikdagi xaos shaklida qayta yaratadi. Glitch to‘qimalar, uzuq-yuluq ritmlar va sof audio entropiyani kuting.',
  },
  {
    id: '3',
    name: 'Ether Real',
    genre: 'Efir Texno',
    day: 'SHAN 25',
    image:
      'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1000&auto=format&fit=crop',
    description:
      'Sof yorug‘lik olamidan kelgan texno. Industrial bas poydevori ustida suzuvchi gipnotik halqalar va efir vokallar.',
  },
  {
    id: '4',
    name: 'Hyper Loop',
    genre: 'Dram va Bas',
    day: 'SHAN 25',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop',
    description:
      'Shahar neon pulsining tempiga moslab yurak urishini tezlashtiruvchi yuqori tezlikdagi dram va bas.',
  },
  {
    id: '5',
    name: 'Digital Soul',
    genre: 'Dip Xaus',
    day: 'YAK 26',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop',
    description:
      'Mashina ichidagi ruhni topuvchi chuqur va jarangdor xaus musiqasi — qalbga yaqin sempllar va futuristik ovoz dizayni uyg‘unligi.',
  },
  {
    id: '6',
    name: 'Void Walker',
    genre: 'Qorong‘i Ambient',
    day: 'YAK 26',
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1000&auto=format&fit=crop',
    description:
      'Dunyo oxiri uchun ambient tovush manzaralari. Qorong‘i materiya va sukunat bo‘ylab teran sayohat.',
  },
];

export const EXPERIENCE_FEATURES = [
  {
    icon: Globe,
    title: 'Yulduzlar Mavzesi',
    desc: '15 metrli yorug‘lik inshootlari orasida sayr qiling.',
  },
  {
    icon: Zap,
    title: 'Neyro-Audio Tizim',
    desc: 'Yurak urishingizga moslashuvchi tebranma pollar.',
  },
  {
    icon: Music,
    title: 'Cheksiz Sahna',
    desc: 'Tomoshabinlarga javob qaytaruvchi sun’iy intellekt vizuallari.',
  },
];

export const TICKET_TIERS = [
  { name: 'Kunlik chipta', price: '$149', color: 'white', accent: 'bg-white/5' },
  {
    name: 'Dam olish kunlari',
    price: '$349',
    color: 'teal',
    accent: 'bg-[#4fb7b3]/10 border-[#4fb7b3]/50',
  },
  {
    name: 'Astral VIP',
    price: '$899',
    color: 'periwinkle',
    accent: 'bg-[#637ab9]/10 border-[#637ab9]/50',
  },
];

export const DAY_FILTERS = ['Hammasi', 'JUM 24', 'SHAN 25', 'YAK 26'];

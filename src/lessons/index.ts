import type { Lesson, Module } from '../types/types';
import { m0_1_lesson } from './m0-1-what-is-sharia';
import { m0_2_lesson } from './m0-2-usul-al-fiqh';
import { m0_3_lesson } from './m0-3-maqasid';
import { m1_1_lesson } from './m1-1-riba';
import { m1_2_lesson } from './m1-2-gharar';
import { m1_3_lesson } from './m1-3-maysir';
import { m1_4_lesson } from './m1-4-contract-validity-gate';
import { m2_1_lesson } from './m2-1-loan-vs-murabaha-vs-mudarabah';
import { m2_2_lesson } from './m2-2-mudarabah-musharakah';
import { m2_3_lesson } from './m2-3-ijara';
import { m2_4_lesson } from './m2-4-salam';
import { m2_5_lesson } from './m2-5-istisna';
import { m3_1_lesson } from './m3-1-zakat';
import { m3_2_lesson } from './m3-2-waqf';
import { m3_3_lesson } from './m3-3-mirath';
import { m3_4_lesson } from './m3-4-bayt-al-mal';
import { m4_1_lesson } from './m4-1-sukuk-vs-bond';
import { m4_2_lesson } from './m4-2-takaful';
import { m4_3_lesson } from './m4-3-islamic-bank-structure';
import { m5_1_lesson } from './m5-1-umar-ii-and-the-treasury';
import { m5_2_lesson } from './m5-2-golden-age-trade-routes';
import { m5_3_lesson } from './m5-3-the-muhtasib';
import { m6_1_lesson } from './m6-1-seven-domain-board';
import { m6_2_lesson } from './m6-2-country-lens';

export const modules: Module[] = [
  {
    id: 0,
    title: 'Foundations',
    blurb: 'What Sharia means, how jurists derive rulings, and the five higher objectives.',
    lessonIds: ['m0-1-what-is-sharia', 'm0-2-usul-al-fiqh', 'm0-3-maqasid'],
  },
  {
    id: 1,
    title: 'Principles of money',
    blurb: 'Core boundaries in economic transactions: riba, gharar, maysir, and validity checks.',
    lessonIds: ['m1-1-riba', 'm1-2-gharar', 'm1-3-maysir', 'm1-4-contract-validity-gate'],
  },
  {
    id: 2,
    title: 'Contracts',
    blurb: 'How real-economy financing, partnerships, leases, and forward contracts allocate risk.',
    lessonIds: [
      'm2-1-loan-vs-murabaha-vs-mudarabah',
      'm2-2-mudarabah-musharakah',
      'm2-3-ijara',
      'm2-4-salam',
      'm2-5-istisna',
    ],
  },
  {
    id: 3,
    title: 'Redistribution',
    blurb: 'Wealth circulation through zakat, perpetual waqf endowments, inheritance shares, and treasury.',
    lessonIds: ['m3-1-zakat', 'm3-2-waqf', 'm3-3-mirath', 'm3-4-bayt-al-mal'],
  },
  {
    id: 4,
    title: 'Modern finance',
    blurb: 'Contemporary institutional forms: sukuk, cooperative takaful, and Sharia governance.',
    lessonIds: ['m4-1-sukuk-vs-bond', 'm4-2-takaful', 'm4-3-islamic-bank-structure'],
  },
  {
    id: 5,
    title: 'History',
    blurb: 'Historical institutions: Umar II fiscal reforms, Golden Age credit instruments, and the muhtasib.',
    lessonIds: ['m5-1-umar-ii-and-the-treasury', 'm5-2-golden-age-trade-routes', 'm5-3-the-muhtasib'],
  },
  {
    id: 6,
    title: 'State comparison',
    blurb: 'Comparing classical Sharia jurisprudence with modern civil and common law state systems.',
    lessonIds: ['m6-1-seven-domain-board', 'm6-2-country-lens'],
  },
];

export const lessons: Record<string, Lesson> = {
  [m0_1_lesson.id]: m0_1_lesson,
  [m0_2_lesson.id]: m0_2_lesson,
  [m0_3_lesson.id]: m0_3_lesson,
  [m1_1_lesson.id]: m1_1_lesson,
  [m1_2_lesson.id]: m1_2_lesson,
  [m1_3_lesson.id]: m1_3_lesson,
  [m1_4_lesson.id]: m1_4_lesson,
  [m2_1_lesson.id]: m2_1_lesson,
  [m2_2_lesson.id]: m2_2_lesson,
  [m2_3_lesson.id]: m2_3_lesson,
  [m2_4_lesson.id]: m2_4_lesson,
  [m2_5_lesson.id]: m2_5_lesson,
  [m3_1_lesson.id]: m3_1_lesson,
  [m3_2_lesson.id]: m3_2_lesson,
  [m3_3_lesson.id]: m3_3_lesson,
  [m3_4_lesson.id]: m3_4_lesson,
  [m4_1_lesson.id]: m4_1_lesson,
  [m4_2_lesson.id]: m4_2_lesson,
  [m4_3_lesson.id]: m4_3_lesson,
  [m5_1_lesson.id]: m5_1_lesson,
  [m5_2_lesson.id]: m5_2_lesson,
  [m5_3_lesson.id]: m5_3_lesson,
  [m6_1_lesson.id]: m6_1_lesson,
  [m6_2_lesson.id]: m6_2_lesson,
};

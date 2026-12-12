import type { LongQuestion, McqQuestion, ShortQuestion } from '../../types/bseb';

/**
 * Compact tuple representations keep bundle size minimal while preserving
 * 100% authentic bilingual (English + formal BSEB Hindi) NCERT Biology content.
 */
export type RawMcq = readonly [
  chapter: number,
  qEn: string,
  qHi: string,
  options: readonly [
    readonly [string, string],
    readonly [string, string],
    readonly [string, string],
    readonly [string, string],
  ],
  correctIndex: 0 | 1 | 2 | 3,
  expEn: string,
  expHi: string,
  topicEn: string,
  topicHi: string,
];

export type RawShort = readonly [
  chapter: number,
  qEn: string,
  qHi: string,
  pt1En: string,
  pt1Hi: string,
  pt2En: string,
  pt2Hi: string,
  topicEn: string,
  topicHi: string,
];

export type RawLong = readonly [
  chapter: number,
  qEn: string,
  qHi: string,
  points: readonly (readonly [string, string])[],
  diagEn: string,
  diagHi: string,
  topicEn: string,
  topicHi: string,
];

export interface UnitQuestionBank {
  unitNumber: number;
  mcqs: readonly RawMcq[];
  shorts: readonly RawShort[];
  longs: readonly RawLong[];
}

export function hydrateMcq(
  raw: RawMcq,
  id: number,
  optionOrder?: readonly [number, number, number, number]
): McqQuestion {
  const order: readonly [number, number, number, number] = optionOrder ?? [0, 1, 2, 3];
  const optAt = (origIdx: number) => ({
    en: raw[3][origIdx][0],
    hi: raw[3][origIdx][1],
  });
  const mappedCorrect = order.indexOf(raw[4]);
  const safeCorrect = (mappedCorrect >= 0 && mappedCorrect <= 3 ? mappedCorrect : 0) as 0 | 1 | 2 | 3;
  return {
    id,
    question: { en: raw[1], hi: raw[2] },
    options: [optAt(order[0]), optAt(order[1]), optAt(order[2]), optAt(order[3])],
    correctIndex: safeCorrect,
    explanation: { en: raw[5], hi: raw[6] },
    topicRef: { en: raw[7], hi: raw[8] },
  };
}

export function hydrateShort(raw: RawShort, id: number): ShortQuestion {
  return {
    id,
    question: { en: raw[1], hi: raw[2] },
    markingPoints: [
      { en: raw[3], hi: raw[4] },
      { en: raw[5], hi: raw[6] },
    ],
    topicRef: { en: raw[7], hi: raw[8] },
  };
}

export function hydrateLong(raw: RawLong, id: number): LongQuestion {
  return {
    id,
    question: { en: raw[1], hi: raw[2] },
    markingPoints: raw[3].map(([en, hi]) => ({ en, hi })),
    diagramNote: { en: raw[4], hi: raw[5] },
    topicRef: { en: raw[6], hi: raw[7] },
  };
}

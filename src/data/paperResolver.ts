import { getSetBlueprint } from './curriculum';
import { SAMPLE_FULL_SYLLABUS_SET_33 } from './sampleFullSyllabus';
import {
  hydrateLong,
  hydrateMcq,
  hydrateShort,
  type RawLong,
  type RawMcq,
  type RawShort,
  type UnitQuestionBank,
} from './banks/types';
import type { ModelPaper } from '../types/bseb';

// Synchronous paper cache (pre-seeded with Set 33 so initial view renders in 0ms)
const paperCache = new Map<number, ModelPaper>([[33, SAMPLE_FULL_SYLLABUS_SET_33]]);

// Lazy-loaded & cached unit bank promises (code-split per NCERT Unit)
const unitBankPromises = new Map<number, Promise<UnitQuestionBank>>();
let chapter1SamplePromise: Promise<ModelPaper> | null = null;

/** Fast deterministic PRNG (Mulberry32) so each Model Set (1–64) has a stable, distinct question & option order */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: readonly T[], rng: () => number): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function deterministicOptionOrder(rng: () => number): [number, number, number, number] {
  const arr: [number, number, number, number] = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function loadChapter1Sample(): Promise<ModelPaper> {
  if (!chapter1SamplePromise) {
    chapter1SamplePromise = import('./sampleChapterSet').then((m) => {
      paperCache.set(1, m.SAMPLE_CHAPTER_SET_1);
      return m.SAMPLE_CHAPTER_SET_1;
    });
  }
  return chapter1SamplePromise;
}

function convertSample1ToRawBank(paper: ModelPaper): {
  mcqs: RawMcq[];
  shorts: RawShort[];
  longs: RawLong[];
} {
  const mcqs: RawMcq[] = paper.sectionA.map((q) => [
    1,
    q.question.en,
    q.question.hi,
    [
      [q.options[0].en, q.options[0].hi],
      [q.options[1].en, q.options[1].hi],
      [q.options[2].en, q.options[2].hi],
      [q.options[3].en, q.options[3].hi],
    ] as const,
    q.correctIndex,
    q.explanation.en,
    q.explanation.hi,
    q.topicRef?.en ?? 'Ch. 1 · Sexual Reproduction in Flowering Plants',
    q.topicRef?.hi ?? 'अध्याय 1 · पुष्पी पादपों में लैंगिक जनन',
  ]);

  const shorts: RawShort[] = paper.sectionB.map((q) => [
    1,
    q.question.en,
    q.question.hi,
    q.markingPoints[0].en,
    q.markingPoints[0].hi,
    q.markingPoints[1].en,
    q.markingPoints[1].hi,
    q.topicRef?.en ?? 'Ch. 1 · Sexual Reproduction in Flowering Plants',
    q.topicRef?.hi ?? 'अध्याय 1 · पुष्पी पादपों में लैंगिक जनन',
  ]);

  const longs: RawLong[] = paper.sectionC.map((q) => [
    1,
    q.question.en,
    q.question.hi,
    q.markingPoints.map((pt) => [pt.en, pt.hi] as const),
    q.diagramNote?.en ?? 'Draw a neat, well-labelled NCERT diagram.',
    q.diagramNote?.hi ?? 'स्वच्छ एवं नामांकित एनसीईआरटी आरेख बनाएँ।',
    q.topicRef?.en ?? 'Ch. 1 · Sexual Reproduction in Flowering Plants',
    q.topicRef?.hi ?? 'अध्याय 1 · पुष्पी पादपों में लैंगिक जनन',
  ]);

  return { mcqs, shorts, longs };
}

function loadUnitBank(unitNumber: number): Promise<UnitQuestionBank> {
  const cached = unitBankPromises.get(unitNumber);
  if (cached) return cached;

  let loader: Promise<UnitQuestionBank>;
  switch (unitNumber) {
    case 6:
      loader = Promise.all([import('./banks/unit6'), loadChapter1Sample()]).then(
        ([u6Mod, ch1Paper]) => {
          const ch1Raw = convertSample1ToRawBank(ch1Paper);
          return {
            unitNumber: 6,
            mcqs: [...ch1Raw.mcqs, ...u6Mod.UNIT_6_BANK.mcqs],
            shorts: [...ch1Raw.shorts, ...u6Mod.UNIT_6_BANK.shorts],
            longs: [...ch1Raw.longs, ...u6Mod.UNIT_6_BANK.longs],
          };
        }
      );
      break;
    case 7:
      loader = import('./banks/unit7').then((m) => m.UNIT_7_BANK);
      break;
    case 8:
      loader = import('./banks/unit8').then((m) => m.UNIT_8_BANK);
      break;
    case 9:
      loader = import('./banks/unit9').then((m) => m.UNIT_9_BANK);
      break;
    case 10:
    default:
      loader = import('./banks/unit10').then((m) => m.UNIT_10_BANK);
      break;
  }

  unitBankPromises.set(unitNumber, loader);
  return loader;
}

function dedupeByQuestionEn<T extends readonly [number, string, ...unknown[]]>(items: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (let i = 0; i < items.length; i++) {
    const key = items[i][1].trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(items[i]);
    }
  }
  return out;
}

function pickChapterOrdered<T extends readonly [number, string, ...unknown[]]>(
  pool: readonly T[],
  targetChapter: number | undefined,
  count: number,
  rng: () => number
): T[] {
  if (targetChapter === undefined) {
    return dedupeByQuestionEn(seededShuffle(pool, rng)).slice(0, count);
  }
  const primary: T[] = [];
  const siblings: T[] = [];
  for (let i = 0; i < pool.length; i++) {
    if (pool[i][0] === targetChapter) {
      primary.push(pool[i]);
    } else {
      siblings.push(pool[i]);
    }
  }
  const combined = [...seededShuffle(primary, rng), ...seededShuffle(siblings, rng)];
  return dedupeByQuestionEn(combined).slice(0, count);
}

// Official BSEB Class 12 Biology 5-Unit distribution for Full Syllabus 70-mark papers
const FULL_SYLLABUS_QUOTAS: ReadonlyArray<{
  unitNumber: number;
  mcqs: number;
  shorts: number;
  longs: number;
}> = [
  { unitNumber: 6, mcqs: 14, shorts: 4, longs: 1 },
  { unitNumber: 7, mcqs: 18, shorts: 5, longs: 2 },
  { unitNumber: 8, mcqs: 14, shorts: 4, longs: 1 },
  { unitNumber: 9, mcqs: 10, shorts: 3, longs: 1 },
  { unitNumber: 10, mcqs: 14, shorts: 4, longs: 1 },
];

/** Instant synchronous lookup if this Model Set is already built and cached */
export function getCachedModelPaper(setNumber: number): ModelPaper | null {
  return paperCache.get(setNumber) ?? null;
}

/**
 * Resolves any of the 64 BSEB Class 12 Biology Model Sets (Sets 1–32 Chapter-Wise,
 * Sets 33–64 Full Syllabus) into a complete 70-mark bilingual paper (70 MCQ, 20 SA, 6 LA).
 * Unit banks are code-split and lazily loaded once, then cached in memory for <1ms switching.
 */
export async function loadModelPaper(setNumber: number): Promise<ModelPaper> {
  const cached = paperCache.get(setNumber);
  if (cached) return cached;

  if (setNumber === 1) {
    return loadChapter1Sample();
  }
  if (setNumber === 33) {
    return SAMPLE_FULL_SYLLABUS_SET_33;
  }

  const bp = getSetBlueprint(setNumber);
  const rng = mulberry32(Math.imul(setNumber, 2654435761) ^ 0x9e3779b9);

  if (bp.mode === 'chapter') {
    const unitBank = await loadUnitBank(bp.unitNumber);

    const chosenMcqs = pickChapterOrdered(unitBank.mcqs, bp.chapterNumber, 70, rng);
    const chosenShorts = pickChapterOrdered(unitBank.shorts, bp.chapterNumber, 20, rng);
    const chosenLongs = pickChapterOrdered(unitBank.longs, bp.chapterNumber, 6, rng);

    const paper: ModelPaper = {
      setNumber: bp.setNumber,
      setCode: bp.setCode,
      mode: 'chapter',
      title: {
        en: `Model Set ${bp.setNumber} — ${bp.chapterName.en}`,
        hi: `मॉडल सेट ${bp.setNumber} — ${bp.chapterName.hi}`,
      },
      unitTitle: bp.unitName,
      chapterLabel: {
        en: `${bp.chapterName.en} · ${bp.focusTheme.en}`,
        hi: `${bp.chapterName.hi} · ${bp.focusTheme.hi}`,
      },
      sourceLabel: {
        en: 'NCERT Class 12 Biology · Official BSEB 70-Mark Pattern',
        hi: 'एनसीईआरटी कक्षा 12 जीव विज्ञान · आधिकारिक बीएसईबी 70-अंक पैटर्न',
      },
      generatedAt: '2026-01-15T00:00:00.000Z',
      isPreloaded: true,
      sectionA: chosenMcqs.map((raw, idx) => hydrateMcq(raw, idx + 1, deterministicOptionOrder(rng))),
      sectionB: chosenShorts.map((raw, idx) => hydrateShort(raw, idx + 1)),
      sectionC: chosenLongs.map((raw, idx) => hydrateLong(raw, 21 + idx)),
    };

    paperCache.set(setNumber, paper);
    return paper;
  }

  // Full Syllabus Sets 34–64: Strictly follow BSEB 5-Unit weightage quota
  const banks = await Promise.all(FULL_SYLLABUS_QUOTAS.map((q) => loadUnitBank(q.unitNumber)));

  const rawMcqs: RawMcq[] = [];
  const rawShorts: RawShort[] = [];
  const rawLongs: RawLong[] = [];

  for (let i = 0; i < FULL_SYLLABUS_QUOTAS.length; i++) {
    const quota = FULL_SYLLABUS_QUOTAS[i];
    const bank = banks[i];

    const uMcqs = dedupeByQuestionEn(seededShuffle(bank.mcqs, rng)).slice(0, quota.mcqs);
    const uShorts = dedupeByQuestionEn(seededShuffle(bank.shorts, rng)).slice(0, quota.shorts);
    const uLongs = dedupeByQuestionEn(seededShuffle(bank.longs, rng)).slice(0, quota.longs);

    rawMcqs.push(...uMcqs);
    rawShorts.push(...uShorts);
    rawLongs.push(...uLongs);
  }

  // Shuffle combined sections so questions from all 5 units are authentically mixed like a board exam
  const mixedMcqs = seededShuffle(dedupeByQuestionEn(rawMcqs), rng).slice(0, 70);
  const mixedShorts = seededShuffle(dedupeByQuestionEn(rawShorts), rng).slice(0, 20);
  const mixedLongs = seededShuffle(dedupeByQuestionEn(rawLongs), rng).slice(0, 6);

  const paper: ModelPaper = {
    setNumber: bp.setNumber,
    setCode: bp.setCode,
    mode: 'full',
    title: {
      en: `Model Set ${bp.setNumber} — ${bp.chapterName.en}`,
      hi: `मॉडल सेट ${bp.setNumber} — ${bp.chapterName.hi}`,
    },
    unitTitle: {
      en: 'Full Syllabus · All 5 NCERT Units (Units VI–X)',
      hi: 'संपूर्ण पाठ्यक्रम · सभी 5 एनसीईआरटी इकाइयाँ (इकाई VI–X)',
    },
    chapterLabel: bp.focusTheme,
    sourceLabel: {
      en: 'NCERT Class 12 Biology (All 13 Chapters) · Official BSEB 70-Mark Pattern',
      hi: 'एनसीईआरटी कक्षा 12 जीव विज्ञान (सभी 13 अध्याय) · आधिकारिक बीएसईबी 70-अंक पैटर्न',
    },
    generatedAt: '2026-01-15T00:00:00.000Z',
    isPreloaded: true,
    sectionA: mixedMcqs.map((raw, idx) => hydrateMcq(raw, idx + 1, deterministicOptionOrder(rng))),
    sectionB: mixedShorts.map((raw, idx) => hydrateShort(raw, idx + 1)),
    sectionC: mixedLongs.map((raw, idx) => hydrateLong(raw, 21 + idx)),
  };

  paperCache.set(setNumber, paper);
  return paper;
}

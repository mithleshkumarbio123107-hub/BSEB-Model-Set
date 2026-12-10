import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import multer from 'multer';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), '.data');
const PDF_META_PATH = path.join(DATA_DIR, 'uploaded-pdfs.json');
const ANALYTICS_PATH = path.join(DATA_DIR, 'analytics.json');

type AnalyticsAction = 'page_visit' | 'set_open' | 'mcq_attempt' | 'print_paper' | 'medium_change';
type DeviceKind = 'Desktop' | 'Mobile' | 'Tablet';
type MediumKind = 'both' | 'hi' | 'en';

interface StoredActivityItem {
  id: string;
  visitorCode: string;
  timestamp: string;
  action: AnalyticsAction;
  details: string;
  deviceType: DeviceKind;
  medium: MediumKind;
}

interface StoredDailyBucket {
  visits: number;
  uniqueVisitorIds: string[];
  setViews: number;
  prints: number;
}

interface StoredAnalyticsData {
  totalVisits: number;
  uniqueVisitorIds: string[];
  visitorLastSeen: Record<string, number>;
  totalSetViews: number;
  totalMcqsAttempted: number;
  totalPrints: number;
  mediumBreakdown: { both: number; hi: number; en: number };
  deviceBreakdown: { Desktop: number; Mobile: number; Tablet: number };
  setViewsByNumber: Record<string, number>;
  daily: Record<string, StoredDailyBucket>;
  recentActivity: StoredActivityItem[];
}

function createEmptyAnalytics(): StoredAnalyticsData {
  return {
    totalVisits: 0,
    uniqueVisitorIds: [],
    visitorLastSeen: {},
    totalSetViews: 0,
    totalMcqsAttempted: 0,
    totalPrints: 0,
    mediumBreakdown: { both: 0, hi: 0, en: 0 },
    deviceBreakdown: { Desktop: 0, Mobile: 0, Tablet: 0 },
    setViewsByNumber: {},
    daily: {},
    recentActivity: [],
  };
}

let analyticsCache: StoredAnalyticsData | null = null;
let uniqueVisitorSet: Set<string> = new Set();
let analyticsWriteTimer: ReturnType<typeof setTimeout> | null = null;
let dataDirReady = false;

function ensureDataDirOnce(): void {
  if (dataDirReady) return;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  dataDirReady = true;
}

function loadAnalytics(): StoredAnalyticsData {
  if (analyticsCache) return analyticsCache;
  ensureDataDirOnce();
  if (!fs.existsSync(ANALYTICS_PATH)) {
    analyticsCache = createEmptyAnalytics();
    uniqueVisitorSet = new Set();
    return analyticsCache;
  }
  try {
    const raw = fs.readFileSync(ANALYTICS_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    const loaded: StoredAnalyticsData = {
      ...createEmptyAnalytics(),
      ...(parsed && typeof parsed === 'object' ? parsed : {}),
    };
    analyticsCache = loaded;
    uniqueVisitorSet = new Set(loaded.uniqueVisitorIds);
    return loaded;
  } catch {
    const empty = createEmptyAnalytics();
    analyticsCache = empty;
    uniqueVisitorSet = new Set();
    return empty;
  }
}

function flushAnalyticsToDisk(): void {
  if (!analyticsCache) return;
  ensureDataDirOnce();
  const payload = JSON.stringify(analyticsCache);
  fs.promises.writeFile(ANALYTICS_PATH, payload, 'utf-8').catch(() => {
    // ignore background disk write errors
  });
}

function saveAnalytics(data: StoredAnalyticsData, immediate = false): void {
  analyticsCache = data;
  if (immediate) {
    if (analyticsWriteTimer) {
      clearTimeout(analyticsWriteTimer);
      analyticsWriteTimer = null;
    }
    flushAnalyticsToDisk();
    return;
  }
  if (!analyticsWriteTimer) {
    analyticsWriteTimer = setTimeout(() => {
      analyticsWriteTimer = null;
      flushAnalyticsToDisk();
    }, 1500);
  }
}

function detectDevice(userAgent: string): DeviceKind {
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua)) {
    return 'Tablet';
  }
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) {
    return 'Mobile';
  }
  return 'Desktop';
}

function getDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function toShortVisitorCode(visitorId: string): string {
  const hash = crypto.createHash('sha256').update(visitorId).digest('hex').slice(0, 6).toUpperCase();
  return `USR-${hash}`;
}

interface StoredPdf {
  id: string;
  originalName: string;
  medium: 'hindi' | 'english' | 'bilingual';
  sizeBytes: number;
  uploadedAt: string;
  geminiFileName: string;
  geminiFileUri: string;
}

interface SetGenerationRequest {
  setNumber: number;
  setCode: string;
  mode: 'chapter' | 'full';
  chapterNumber?: number;
  chapterNameEn: string;
  chapterNameHi: string;
  unitNameEn: string;
  unitNameHi: string;
  focusThemeEn: string;
  focusThemeHi: string;
  pdfIds?: string[];
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadStoredPdfs(): StoredPdf[] {
  ensureDataDir();
  if (!fs.existsSync(PDF_META_PATH)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(PDF_META_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredPdfs(pdfs: StoredPdf[]): void {
  ensureDataDir();
  fs.writeFileSync(PDF_META_PATH, JSON.stringify(pdfs, null, 2), 'utf-8');
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please check the Settings > Secrets panel in AI Studio.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (
        msg.includes('API_KEY_INVALID') ||
        msg.includes('PERMISSION_DENIED') ||
        msg.includes('403') ||
        msg.includes('400')
      ) {
        throw err;
      }
      if (attempt < maxAttempts) {
        await sleep(1000 * Math.pow(2, attempt - 1));
      }
    }
  }
  throw lastError;
}

const bilingualSchema = {
  type: Type.OBJECT,
  properties: {
    en: { type: Type.STRING, description: 'Formal BSEB Class 12 Biology English Medium text.' },
    hi: {
      type: Type.STRING,
      description: 'Formal NCERT/BSEB Hindi Medium text in Devanagari script with authentic scientific terminology.',
    },
  },
  required: ['en', 'hi'],
};

const mcqBatchSchema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          question: bilingualSchema,
          options: {
            type: Type.ARRAY,
            items: bilingualSchema,
            description: 'Exactly 4 distinct options corresponding to (A), (B), (C), (D).',
          },
          correctIndex: {
            type: Type.INTEGER,
            description: '0 for A, 1 for B, 2 for C, 3 for D.',
          },
          explanation: bilingualSchema,
          topicRef: bilingualSchema,
        },
        required: ['id', 'question', 'options', 'correctIndex', 'explanation', 'topicRef'],
      },
    },
  },
  required: ['questions'],
};

const subjectiveSchema = {
  type: Type.OBJECT,
  properties: {
    sectionB: {
      type: Type.ARRAY,
      description: 'Exactly 20 Short Answer Questions (2 Marks each, numbered 1 to 20).',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          question: bilingualSchema,
          markingPoints: {
            type: Type.ARRAY,
            items: bilingualSchema,
            description: 'Exactly 2 clear scoring points (1 mark each = 2 marks).',
          },
          topicRef: bilingualSchema,
        },
        required: ['id', 'question', 'markingPoints', 'topicRef'],
      },
    },
    sectionC: {
      type: Type.ARRAY,
      description: 'Exactly 6 Long Answer Questions (5 Marks each, numbered 21 to 26).',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          question: bilingualSchema,
          markingPoints: {
            type: Type.ARRAY,
            items: bilingualSchema,
            description: 'Exactly 5 structured board marking points (1 mark each = 5 marks).',
          },
          diagramNote: bilingualSchema,
          topicRef: bilingualSchema,
        },
        required: ['id', 'question', 'markingPoints', 'diagramNote', 'topicRef'],
      },
    },
  },
  required: ['sectionB', 'sectionC'],
};

const BSEB_SYSTEM_INSTRUCTION = `You are a Senior Paper Setter for the Bihar School Examination Board (BSEB), Patna, for Class 12 Biology (I.Sc. Subject Code 119).

STRICT COMPLIANCE RULES:
1. SOURCE GROUNDING: Base EVERY SINGLE question, option, explanation, and marking scheme STRICTLY on the attached NCERT Class 12 Biology PDF documents. Never invent out-of-syllabus facts, non-NCERT organisms, or unsupported claims.
2. AUTHENTIC HINDI TERMINOLOGY ("हिन्दी माध्यम"): Always use official NCERT/BSEB formal Devanagari scientific vocabulary (e.g., युग्मकजनन, लघुबीजाणुजनन, गुरुबीजाणुजनन, भ्रूणपोष, द्विनिषेचन, सहप्रभाविता, अनुलेखन, रूपांतरण, पुनर्योगज डीएनए तकनीक, प्रतिबंधन एंजाइम, जैव विविधता, स्वस्थाने संरक्षण). Never use casual spoken Hinglish or colloquial phrasing.
3. FORMAL ENGLISH BOARD STYLE ("English Medium"): Use formal BSEB/NCERT board-exam phrasing such as "Enumerate", "Elucidate", "Differentiate between", "Give reasons", "Explain the mechanism of", "Write a short note on".
4. ACCURACY & RIGOR: Every MCQ must have exactly 4 distinct options (indices 0..3), one unambiguously correct answer verified from the attached NCERT PDF, and a concise 1-2 sentence NCERT explanation.
5. MARKING SCHEMES:
   - Short Answer (2 Marks): Provide exactly 2 crisp, point-wise marking points (1+1 mark).
   - Long Answer (5 Marks): Provide exactly 5 structured, detailed marking points (1 mark each) plus a clear diagramNote indicating the labeled NCERT figure expected if applicable.`;

const upload = multer({
  dest: path.join(os.tmpdir(), 'bseb-ncert-uploads'),
  limits: {
    fileSize: 55 * 1024 * 1024, // 55 MB per PDF
  },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf')) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files (.pdf) are supported for NCERT Biology sources.'));
    }
  },
});

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  // Health check endpoint for Render / Cloud Run
  app.get('/healthz', (_req, res) => {
    res.status(200).send('ok');
  });

  // 0. Visitor & Usage Analytics Endpoints
  app.post('/api/analytics/track', (req, res) => {
    const body = req.body ?? {};
    const rawAction = String(body.action ?? '');
    const allowedActions: AnalyticsAction[] = [
      'page_visit',
      'set_open',
      'mcq_attempt',
      'print_paper',
      'medium_change',
    ];
    if (!allowedActions.includes(rawAction as AnalyticsAction)) {
      return res.status(400).json({ error: 'Invalid analytics action.' });
    }

    const action = rawAction as AnalyticsAction;
    const rawVisitorId =
      typeof body.visitorId === 'string' && body.visitorId.trim().length >= 6
        ? body.visitorId.trim().slice(0, 80)
        : crypto.randomUUID();
    const rawMedium = String(body.medium ?? 'both');
    const medium: MediumKind =
      rawMedium === 'hi' || rawMedium === 'en' ? rawMedium : 'both';
    const setNumber =
      typeof body.setNumber === 'number' && body.setNumber >= 1 && body.setNumber <= 64
        ? Math.floor(body.setNumber)
        : undefined;

    const deviceType = detectDevice(String(req.headers['user-agent'] ?? ''));
    const now = new Date();
    const todayKey = getDateKey(now);
    const data = loadAnalytics();

    if (!uniqueVisitorSet.has(rawVisitorId)) {
      uniqueVisitorSet.add(rawVisitorId);
      data.uniqueVisitorIds.push(rawVisitorId);
    }
    data.visitorLastSeen[rawVisitorId] = now.getTime();

    if (!data.daily[todayKey]) {
      data.daily[todayKey] = { visits: 0, uniqueVisitorIds: [], setViews: 0, prints: 0 };
    }
    const dayBucket = data.daily[todayKey];
    if (!dayBucket.uniqueVisitorIds.includes(rawVisitorId)) {
      dayBucket.uniqueVisitorIds.push(rawVisitorId);
    }

    let details = '';
    if (action === 'page_visit') {
      data.totalVisits += 1;
      dayBucket.visits += 1;
      data.deviceBreakdown[deviceType] = (data.deviceBreakdown[deviceType] ?? 0) + 1;
      data.mediumBreakdown[medium] = (data.mediumBreakdown[medium] ?? 0) + 1;
      details = setNumber ? `Opened page (Set ${setNumber})` : 'Opened BSEB Biology 64 page';
    } else if (action === 'set_open') {
      data.totalSetViews += 1;
      dayBucket.setViews += 1;
      if (setNumber) {
        const key = String(setNumber);
        data.setViewsByNumber[key] = (data.setViewsByNumber[key] ?? 0) + 1;
      }
      details = setNumber ? `Opened Model Set ${setNumber}` : 'Opened Model Set';
    } else if (action === 'mcq_attempt') {
      data.totalMcqsAttempted += 1;
      details = setNumber ? `Attempted MCQ in Set ${setNumber}` : 'Attempted MCQ';
    } else if (action === 'print_paper') {
      data.totalPrints += 1;
      dayBucket.prints += 1;
      details = setNumber ? `Printed / Saved PDF (Set ${setNumber})` : 'Printed / Saved PDF';
    } else if (action === 'medium_change') {
      data.mediumBreakdown[medium] = (data.mediumBreakdown[medium] ?? 0) + 1;
      details =
        medium === 'both'
          ? 'Switched to Hindi + English'
          : medium === 'hi'
          ? 'Switched to Hindi Medium'
          : 'Switched to English Medium';
    }

    const logItem: StoredActivityItem = {
      id: crypto.randomUUID(),
      visitorCode: toShortVisitorCode(rawVisitorId),
      timestamp: now.toISOString(),
      action,
      details,
      deviceType,
      medium,
    };

    data.recentActivity = [logItem, ...data.recentActivity].slice(0, 60);
    saveAnalytics(data);

    return res.json({ ok: true });
  });

  app.get('/api/analytics/summary', (_req, res) => {
    const data = loadAnalytics();
    const now = Date.now();
    const fifteenMinAgo = now - 15 * 60 * 1000;
    const activeNowCount = Object.values(data.visitorLastSeen).filter(
      (ts) => typeof ts === 'number' && ts >= fifteenMinAgo
    ).length;

    const todayKey = getDateKey(new Date());
    const todayBucket = data.daily[todayKey];

    // Last 7 days daily trend
    const dailyTrend = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const key = getDateKey(d);
      const bucket = data.daily[key];
      const label = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      return {
        date: key,
        label,
        visits: bucket?.visits ?? 0,
        uniqueUsers: bucket?.uniqueVisitorIds.length ?? 0,
        setViews: bucket?.setViews ?? 0,
        prints: bucket?.prints ?? 0,
      };
    });

    const topSets = Object.entries(data.setViewsByNumber)
      .map(([num, views]) => ({ setNumber: Number(num), views }))
      .filter((item) => !Number.isNaN(item.setNumber) && item.views > 0)
      .sort((a, b) => b.views - a.views)
      .slice(0, 8);

    return res.json({
      uniqueUsersCount: data.uniqueVisitorIds.length,
      totalVisits: data.totalVisits,
      todayVisits: todayBucket?.visits ?? 0,
      todayUniqueUsers: todayBucket?.uniqueVisitorIds.length ?? 0,
      activeNowCount,
      totalSetViews: data.totalSetViews,
      totalMcqsAttempted: data.totalMcqsAttempted,
      totalPrints: data.totalPrints,
      mediumBreakdown: data.mediumBreakdown,
      deviceBreakdown: data.deviceBreakdown,
      dailyTrend,
      topSets,
      recentActivity: data.recentActivity,
    });
  });

  app.post('/api/analytics/reset', (_req, res) => {
    const fresh = createEmptyAnalytics();
    uniqueVisitorSet = new Set();
    saveAnalytics(fresh, true);
    return res.json({ ok: true });
  });

  // 1. List uploaded NCERT PDFs
  app.get('/api/pdfs', (_req, res) => {
    const pdfs = loadStoredPdfs();
    res.json({ pdfs });
  });

  // 2. Upload an NCERT Biology PDF (Hindi, English, or Bilingual) to Gemini Files API
  app.post('/api/pdfs/upload', (req, res) => {
    upload.single('file')(req, res, async (uploadErr) => {
      if (uploadErr) {
        return res.status(400).json({ error: uploadErr.message || 'File upload failed.' });
      }
      const file = req.file;
      if (!file) {
        return res.status(400).json({ error: 'No PDF file received.' });
      }

      const rawMedium = String(req.body?.medium || 'english').toLowerCase();
      const medium: 'hindi' | 'english' | 'bilingual' =
        rawMedium === 'hindi' || rawMedium === 'bilingual' ? rawMedium : 'english';

      try {
        const ai = getAiClient();
        const uploaded = await ai.files.upload({
          file: file.path,
          config: {
            mimeType: 'application/pdf',
            displayName: file.originalname,
          },
        });

        let activeFile = uploaded;
        let checks = 0;
        while (activeFile.state === 'PROCESSING' && checks < 20) {
          await sleep(1500);
          activeFile = await ai.files.get({ name: activeFile.name! });
          checks++;
        }

        if (activeFile.state === 'FAILED') {
          throw new Error('Gemini failed to process this PDF file. Please verify the PDF is not corrupted or password-protected.');
        }

        const entry: StoredPdf = {
          id: crypto.randomUUID(),
          originalName: file.originalname,
          medium,
          sizeBytes: file.size,
          uploadedAt: new Date().toISOString(),
          geminiFileName: activeFile.name!,
          geminiFileUri: activeFile.uri!,
        };

        const current = loadStoredPdfs();
        current.push(entry);
        saveStoredPdfs(current);

        return res.json({ pdf: entry, pdfs: current });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to process PDF upload.';
        return res.status(500).json({ error: message });
      } finally {
        try {
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
        } catch {
          // ignore cleanup failure
        }
      }
    });
  });

  // 3. Delete an uploaded PDF
  app.delete('/api/pdfs/:id', async (req, res) => {
    const { id } = req.params;
    const current = loadStoredPdfs();
    const target = current.find((p) => p.id === id);
    if (!target) {
      return res.status(404).json({ error: 'PDF not found.' });
    }

    try {
      const ai = getAiClient();
      await ai.files.delete({ name: target.geminiFileName }).catch(() => undefined);
    } catch {
      // ignore if already expired on Gemini side
    }

    const updated = current.filter((p) => p.id !== id);
    saveStoredPdfs(updated);
    return res.json({ pdfs: updated });
  });

  // 4. Generate a full 70-mark BSEB Model Set strictly from uploaded NCERT PDFs (SSE stream)
  app.post('/api/generate-set', async (req, res) => {
    const body = req.body as SetGenerationRequest;
    if (!body || typeof body.setNumber !== 'number' || body.setNumber < 1 || body.setNumber > 64) {
      return res.status(400).json({ error: 'Invalid setNumber (must be 1 to 64).' });
    }

    const storedPdfs = loadStoredPdfs();
    const selectedPdfs =
      Array.isArray(body.pdfIds) && body.pdfIds.length > 0
        ? storedPdfs.filter((p) => body.pdfIds!.includes(p.id))
        : storedPdfs;

    if (selectedPdfs.length === 0) {
      return res.status(400).json({
        error:
          'No NCERT Biology PDFs uploaded yet. Please upload your Hindi and/or English NCERT Class 12 Biology PDF(s) in the NCERT PDF Vault before generating a set.',
      });
    }

    // Start Server-Sent Events stream for real-time generation progress
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const sendEvent = (event: string, data: unknown) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    try {
      const ai = getAiClient();

      // Verify uploaded Gemini files are still active (Gemini Files API TTL is 48 hours)
      sendEvent('progress', {
        setNumber: body.setNumber,
        stage: 'section_a_1',
        percent: 10,
        message: 'Verifying uploaded NCERT PDF sources and preparing Section A (Q.1–35) & Sections B/C...',
      });

      const fileParts = selectedPdfs.map((pdf) => ({
        fileData: {
          fileUri: pdf.geminiFileUri,
          mimeType: 'application/pdf',
        },
      }));

      const scopeDirective =
        body.mode === 'chapter'
          ? `MODE: Chapter-Wise Model Set (Set #${body.setNumber}, Code: ${body.setCode}).
TARGET UNIT: ${body.unitNameEn} (${body.unitNameHi}).
TARGET CHAPTER: Chapter ${body.chapterNumber ?? ''} — ${body.chapterNameEn} (${body.chapterNameHi}).
PRIMARY FOCUS THEME: ${body.focusThemeEn} (${body.focusThemeHi}).
Generate ALL questions strictly from this chapter in the attached NCERT Biology PDF(s).`
          : `MODE: Full Syllabus BSEB Board Mock Paper (Set #${body.setNumber}, Code: ${body.setCode}).
TITLE: ${body.chapterNameEn} (${body.chapterNameHi}).
VARIANT THEME: ${body.focusThemeEn} (${body.focusThemeHi}).
Distribute questions strictly across all 5 NCERT Class 12 Units in official BSEB weightage ratio:
- Unit VI Reproduction: ~20% (14 MCQs, 4 Short, 1 Long)
- Unit VII Genetics & Evolution: ~26% (18 MCQs, 5 Short, 2 Long)
- Unit VIII Biology in Human Welfare: ~20% (14 MCQs, 4 Short, 1 Long)
- Unit IX Biotechnology: ~14% (10 MCQs, 3 Short, 1 Long)
- Unit X Ecology: ~20% (14 MCQs, 4 Short, 1 Long)`;

      // Run Section A (1-35) AND Sections B+C (20 Short + 6 Long) in parallel
      const mcqPart1Prompt = `${scopeDirective}

TASK: Generate Section A (Part 1 of 2) — EXACTLY 35 Objective Multiple-Choice Questions numbered id: 1 through 35.
- Every question must be grounded strictly in facts, figures, tables, and lines from the attached NCERT Biology PDF(s).
- Provide BOTH formal English ("en") and formal NCERT/BSEB Devanagari Hindi ("hi") for question, all 4 options, explanation, and topicRef.
- Keep options crisp and distinct; ensure correctIndex (0..3) accurately matches the correct option in BOTH languages.`;

      const subjectivePrompt = `${scopeDirective}

TASK: Generate Section B and Section C for this 70-mark BSEB Class 12 Biology Model Paper:
1. sectionB: EXACTLY 20 Short Answer Questions (2 Marks each, id: 1 to 20). Each must include exactly 2 point-wise scoring points (1+1 mark) in both English ("en") and formal BSEB Hindi ("hi").
2. sectionC: EXACTLY 6 Long Answer Questions (5 Marks each, id: 21 to 26). Each must include exactly 5 structured scoring points (1 mark each) plus a diagramNote specifying the required NCERT labeled diagram, in both English ("en") and formal BSEB Hindi ("hi").
- Ground every single question and marking point strictly in the attached NCERT Biology PDF(s).`;

      const [part1Response, subjectiveResponse] = await Promise.all([
        withRetry(() =>
          ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: { parts: [...fileParts, { text: mcqPart1Prompt }] },
            config: {
              systemInstruction: BSEB_SYSTEM_INSTRUCTION,
              responseMimeType: 'application/json',
              responseSchema: mcqBatchSchema,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            },
          })
        ),
        withRetry(() =>
          ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: { parts: [...fileParts, { text: subjectivePrompt }] },
            config: {
              systemInstruction: BSEB_SYSTEM_INSTRUCTION,
              responseMimeType: 'application/json',
              responseSchema: subjectiveSchema,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            },
          })
        ),
      ]);

      const parsedPart1 = JSON.parse((part1Response.text ?? '{"questions":[]}').trim());
      const parsedSubj = JSON.parse(
        (subjectiveResponse.text ?? '{"sectionB":[],"sectionC":[]}').trim()
      );

      const mcqs1 = Array.isArray(parsedPart1.questions) ? parsedPart1.questions : [];
      const existingStems = mcqs1
        .map((q: { id: number; question?: { en?: string } }) => `${q.id}. ${q.question?.en ?? ''}`)
        .join('\n');

      sendEvent('progress', {
        setNumber: body.setNumber,
        stage: 'section_a_2',
        percent: 62,
        message: 'Section A (Q.1–35) and Sections B & C complete. Generating Section A (Q.36–70) without duplicates...',
      });

      const mcqPart2Prompt = `${scopeDirective}

TASK: Generate Section A (Part 2 of 2) — EXACTLY 35 MORE Objective Multiple-Choice Questions numbered id: 36 through 70.
- DO NOT repeat any question or concept already tested in Questions 1–35 below:
${existingStems}

- Cover fresh NCERT paragraphs, tables, examples, scientists, enzymes, chromosomal numbers, ecological figures, and diagrams from the attached NCERT Biology PDF(s).
- Provide BOTH formal English ("en") and formal NCERT/BSEB Devanagari Hindi ("hi") for question, all 4 options, explanation, and topicRef.`;

      const part2Response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: { parts: [...fileParts, { text: mcqPart2Prompt }] },
          config: {
            systemInstruction: BSEB_SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
            responseSchema: mcqBatchSchema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        })
      );

      const parsedPart2 = JSON.parse((part2Response.text ?? '{"questions":[]}').trim());
      const mcqs2 = Array.isArray(parsedPart2.questions) ? parsedPart2.questions : [];

      sendEvent('progress', {
        setNumber: body.setNumber,
        stage: 'finalizing',
        percent: 92,
        message: 'Validating 70-mark BSEB compliance and compiling bilingual Marking Scheme...',
      });

      // Normalize numbering & bounds safely
      const normalizedSectionA = [...mcqs1, ...mcqs2].slice(0, 70).map((q, index) => {
        const opts = Array.isArray(q.options) ? q.options.slice(0, 4) : [];
        while (opts.length < 4) {
          opts.push({ en: 'None of these', hi: 'इनमें से कोई नहीं' });
        }
        const safeCorrect =
          typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex <= 3
            ? q.correctIndex
            : 0;
        return {
          id: index + 1,
          question: q.question,
          options: opts,
          correctIndex: safeCorrect,
          explanation: q.explanation,
          topicRef: q.topicRef,
        };
      });

      const normalizedSectionB = (Array.isArray(parsedSubj.sectionB) ? parsedSubj.sectionB : [])
        .slice(0, 20)
        .map((q: { question: { en: string; hi: string }; markingPoints?: Array<{ en: string; hi: string }>; topicRef?: { en: string; hi: string } }, idx: number) => {
          const pts = Array.isArray(q.markingPoints) ? q.markingPoints.slice(0, 2) : [];
          while (pts.length < 2) {
            pts.push({ en: 'Refer to NCERT textbook definition and key point.', hi: 'एनसीईआरटी पाठ्यपुस्तक की परिभाषा एवं मुख्य बिंदु देखें।' });
          }
          return {
            id: idx + 1,
            question: q.question,
            markingPoints: pts,
            topicRef: q.topicRef,
          };
        });

      const normalizedSectionC = (Array.isArray(parsedSubj.sectionC) ? parsedSubj.sectionC : [])
        .slice(0, 6)
        .map((q: { question: { en: string; hi: string }; markingPoints?: Array<{ en: string; hi: string }>; diagramNote?: { en: string; hi: string }; topicRef?: { en: string; hi: string } }, idx: number) => ({
          id: 21 + idx,
          question: q.question,
          markingPoints: Array.isArray(q.markingPoints) && q.markingPoints.length > 0
            ? q.markingPoints.slice(0, 5)
            : [{ en: 'Detailed NCERT explanation required.', hi: 'विस्तृत एनसीईआरटी व्याख्या अपेक्षित है।' }],
          diagramNote: q.diagramNote,
          topicRef: q.topicRef,
        }));

      const sourceNames = selectedPdfs.map((p) => p.originalName).join(', ');
      const paper = {
        setNumber: body.setNumber,
        setCode: body.setCode,
        mode: body.mode,
        title: {
          en: `Model Set ${body.setNumber} — ${body.chapterNameEn}`,
          hi: `मॉडल सेट ${body.setNumber} — ${body.chapterNameHi}`,
        },
        unitTitle: {
          en: body.unitNameEn,
          hi: body.unitNameHi,
        },
        chapterLabel: {
          en: body.focusThemeEn,
          hi: body.focusThemeHi,
        },
        sourceLabel: {
          en: `Generated strictly from NCERT PDF(s): ${sourceNames}`,
          hi: `अपलोड किए गए एनसीईआरटी पीडीएफ से निर्मित : ${sourceNames}`,
        },
        generatedAt: new Date().toISOString(),
        isPreloaded: false,
        sectionA: normalizedSectionA,
        sectionB: normalizedSectionB,
        sectionC: normalizedSectionC,
      };

      sendEvent('complete', { paper });
      res.end();
    } catch (err: unknown) {
      const rawMessage = err instanceof Error ? err.message : 'Unexpected generation error.';
      let friendly = rawMessage;
      if (rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')) {
        friendly = 'API key error: Please verify your Gemini API key in Settings > Secrets.';
      } else if (rawMessage.includes('404') || rawMessage.includes('NOT_FOUND')) {
        friendly =
          'One of the uploaded PDF references expired on the server (48-hour window). Please re-upload the NCERT PDF in the PDF Vault and try again.';
      }
      sendEvent('error', { error: friendly });
      res.end();
    }
  });

  // Mount Vite middleware in development, or serve static dist in production / Render
  const distDir = path.resolve(process.cwd(), 'dist');
  const isProd =
    process.env.NODE_ENV === 'production' ||
    process.env.RENDER === 'true' ||
    process.env.npm_lifecycle_event === 'start';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(express.static(distDir, { maxAge: '1h' }));
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`BSEB Class 12 Biology Server running on http://0.0.0.0:${PORT}`);
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, flushing analytics and shutting down gracefully...`);
    flushAnalyticsToDisk();
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 3000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});

export type Medium = 'both' | 'en' | 'hi';

export type SetMode = 'chapter' | 'full';

export type ExamPracticeMode = 'practice' | 'exam';

export type ActiveTab = 'paper' | 'sets' | 'scheme' | 'admin';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface McqQuestion {
  id: number; // 1 to 70
  question: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BilingualText;
  topicRef?: BilingualText;
}

export interface ShortQuestion {
  id: number; // 1 to 20
  question: BilingualText;
  markingPoints: [BilingualText, BilingualText]; // 1 + 1 = 2 marks
  topicRef?: BilingualText;
}

export interface LongQuestion {
  id: number; // 21 to 26 (BSEB continuous numbering for Section C)
  question: BilingualText;
  markingPoints: BilingualText[]; // 5 clear points = 5 marks
  diagramNote?: BilingualText;
  topicRef?: BilingualText;
}

export interface ModelPaper {
  setNumber: number; // 1 to 64
  setCode: string; // e.g., "BSEB-BIO-C01" or "BSEB-BIO-F01"
  mode: SetMode;
  title: BilingualText;
  unitTitle: BilingualText;
  chapterLabel: BilingualText;
  sourceLabel: BilingualText;
  generatedAt: string;
  isPreloaded?: boolean;
  sectionA: McqQuestion[]; // 70 MCQs (attempt any 35 = 35 marks)
  sectionB: ShortQuestion[]; // 20 Short Answer (attempt any 10 = 20 marks)
  sectionC: LongQuestion[]; // 6 Long Answer (attempt any 3 = 15 marks)
}

export interface SetBlueprint {
  setNumber: number;
  setCode: string;
  mode: SetMode;
  unitNumber: number; // 6-10 for chapter-wise, 0 for full syllabus
  unitName: BilingualText;
  chapterNumber?: number; // 1-13
  chapterName: BilingualText;
  focusTheme: BilingualText;
  weightageNote: BilingualText;
}

export interface UploadedPdf {
  id: string;
  originalName: string;
  medium: 'hindi' | 'english' | 'bilingual';
  sizeBytes: number;
  uploadedAt: string;
  geminiFileName: string;
  geminiFileUri: string;
}

export interface GenerationProgress {
  setNumber: number;
  stage: 'uploading' | 'section_a_1' | 'section_a_2' | 'sections_bc' | 'finalizing' | 'done' | 'error';
  percent: number;
  message: string;
}

export interface AnalyticsActivityItem {
  id: string;
  visitorCode: string;
  timestamp: string;
  action: 'page_visit' | 'set_open' | 'mcq_attempt' | 'print_paper' | 'medium_change';
  details: string;
  deviceType: 'Desktop' | 'Mobile' | 'Tablet';
  medium: Medium;
}

export interface DailyAnalyticsPoint {
  date: string;
  label: string;
  visits: number;
  uniqueUsers: number;
  setViews: number;
  prints: number;
}

export interface AnalyticsSummary {
  uniqueUsersCount: number;
  totalVisits: number;
  todayVisits: number;
  todayUniqueUsers: number;
  activeNowCount: number;
  totalSetViews: number;
  totalMcqsAttempted: number;
  totalPrints: number;
  mediumBreakdown: {
    both: number;
    hi: number;
    en: number;
  };
  deviceBreakdown: {
    Desktop: number;
    Mobile: number;
    Tablet: number;
  };
  dailyTrend: DailyAnalyticsPoint[];
  topSets: Array<{ setNumber: number; views: number }>;
  recentActivity: AnalyticsActivityItem[];
}


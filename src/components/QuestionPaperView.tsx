import { memo, useCallback, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Loader2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Upload,
  XCircle,
} from 'lucide-react';
import type {
  ExamPracticeMode,
  GenerationProgress,
  LongQuestion,
  McqQuestion,
  Medium,
  ModelPaper,
  SetBlueprint,
  ShortQuestion,
} from '../types/bseb';

interface QuestionPaperViewProps {
  medium: Medium;
  blueprint: SetBlueprint;
  paper: ModelPaper | null;
  practiceMode: ExamPracticeMode;
  selectedAnswers: Record<number, number>;
  examSubmitted: boolean;
  onSelectMcqOption: (mcqId: number, optionIndex: number) => void;
  onSubmitExam: () => void;
  onResetAttempts: () => void;
  showAllAnswers: boolean;
  includeKeyInPrint: boolean;
  onToggleIncludeKeyInPrint: () => void;
  pdfCount: number;
  generating: GenerationProgress | null;
  generationError: string | null;
  onGenerateCurrentSet: () => void;
  onOpenPdfVault: () => void;
  onJumpToSet: (setNumber: number) => void;
  isDeveloper: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface McqCardProps {
  q: McqQuestion;
  userChoice: number | undefined;
  isHi: boolean;
  isBoth: boolean;
  revealMcqFeedback: boolean;
  showAllAnswers: boolean;
  onSelectMcqOption: (mcqId: number, optionIndex: number) => void;
}

const McqCard = memo(function McqCard({
  q,
  userChoice,
  isHi,
  isBoth,
  revealMcqFeedback,
  showAllAnswers,
  onSelectMcqOption,
}: McqCardProps) {
  const isAnswered = userChoice !== undefined;
  const isCorrect = isAnswered && userChoice === q.correctIndex;
  const showExplanation = (isAnswered && revealMcqFeedback) || showAllAnswers;

  return (
    <div className="cv-question print-question-block pb-4 border-b border-slate-100 last:border-b-0">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#0F172A]">
          <span className="font-mono-tabular font-bold text-slate-700 shrink-0">{q.id}.</span>
          <div className="space-y-1">
            <div className="font-medium text-[#0F172A]">
              {isHi ? q.question.hi : q.question.en}
            </div>
            {isBoth && (
              <div className="font-hindi text-[14px] text-slate-700 leading-[1.65]">
                {q.question.hi}
              </div>
            )}
          </div>
        </div>
        {q.topicRef && (
          <span className="no-print hidden sm:inline text-[11px] text-slate-400 whitespace-nowrap shrink-0 mt-0.5">
            {isHi ? q.topicRef.hi : q.topicRef.en}
          </span>
        )}
      </div>

      {/* Interactive 2x2 Options Grid */}
      <div className="mt-3 pl-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {q.options.map((opt, idx) => {
          const isThisSelected = userChoice === idx;
          const isThisCorrect = q.correctIndex === idx;
          const sameInBoth =
            isBoth && opt.en.trim().toLowerCase() === opt.hi.trim().toLowerCase();

          let btnStyle =
            'bg-[#F8FAFC] border-slate-200 text-slate-800 hover:border-slate-400 hover:bg-slate-50';

          if (revealMcqFeedback && (isAnswered || showAllAnswers)) {
            if (isThisCorrect) {
              btnStyle = 'bg-[#ECFDF5] border-[#059669] text-[#065F46] font-semibold';
            } else if (isThisSelected && !isThisCorrect) {
              btnStyle = 'bg-red-50 border-red-400 text-red-900 font-medium';
            } else {
              btnStyle = 'bg-white border-slate-200 text-slate-500';
            }
          } else if (isThisSelected) {
            btnStyle = 'bg-[#0F172A] border-[#0F172A] text-white font-semibold';
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectMcqOption(q.id, idx)}
              className={`text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors flex items-start justify-between gap-2 cursor-pointer ${btnStyle}`}
            >
              <span className="flex items-start gap-2">
                <span className="font-mono-tabular font-bold shrink-0">
                  ({OPTION_LETTERS[idx]})
                </span>
                <span className="block">
                  <span>{isHi ? opt.hi : opt.en}</span>
                  {isBoth && !sameInBoth && (
                    <span
                      className={`block font-hindi text-xs mt-0.5 ${
                        isThisSelected && !revealMcqFeedback ? 'text-slate-200' : 'opacity-85'
                      }`}
                    >
                      {opt.hi}
                    </span>
                  )}
                </span>
              </span>
              {revealMcqFeedback && (isAnswered || showAllAnswers) && isThisCorrect && (
                <CheckCircle2 className="no-print w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
              )}
              {revealMcqFeedback && isThisSelected && !isThisCorrect && (
                <XCircle className="no-print w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Instant Check / Official NCERT Explanation */}
      {showExplanation && (
        <div className="print-answer-box mt-2.5 ml-6 p-3 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700 space-y-1">
          <div className="flex flex-wrap items-center gap-2 font-semibold">
            {isAnswered && (
              <span className={isCorrect ? 'text-[#059669]' : 'text-red-700'}>
                {isCorrect
                  ? isBoth
                    ? '✓ Correct / सही उत्तर'
                    : isHi
                    ? '✓ सही उत्तर'
                    : '✓ Correct'
                  : isBoth
                  ? '✗ Incorrect / गलत उत्तर'
                  : isHi
                  ? '✗ गलत उत्तर'
                  : '✗ Incorrect'}
              </span>
            )}
            <span className="text-[#0F172A]">
              {isBoth
                ? `Official Answer / आधिकारिक उत्तर : (${OPTION_LETTERS[q.correctIndex]})`
                : isHi
                ? `आधिकारिक उत्तर : (${OPTION_LETTERS[q.correctIndex]})`
                : `Official Answer: (${OPTION_LETTERS[q.correctIndex]})`}
            </span>
          </div>
          <p className="text-slate-700">{isHi ? q.explanation.hi : q.explanation.en}</p>
          {isBoth && <p className="font-hindi text-slate-600 pt-0.5">{q.explanation.hi}</p>}
        </div>
      )}
    </div>
  );
});

interface ShortQuestionCardProps {
  q: ShortQuestion;
  isExpanded: boolean;
  isHi: boolean;
  isBoth: boolean;
  onToggle: (id: number) => void;
}

const ShortQuestionCard = memo(function ShortQuestionCard({
  q,
  isExpanded,
  isHi,
  isBoth,
  onToggle,
}: ShortQuestionCardProps) {
  return (
    <div className="cv-question print-question-block pb-4 border-b border-slate-100 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#0F172A]">
          <span className="font-mono-tabular font-bold text-slate-700 shrink-0">{q.id}.</span>
          <div className="space-y-1">
            <div className="font-medium text-[#0F172A]">
              {isHi ? q.question.hi : q.question.en}
            </div>
            {isBoth && (
              <div className="font-hindi text-[14px] text-slate-700 leading-[1.65]">
                {q.question.hi}
              </div>
            )}
          </div>
        </div>
        <span className="font-mono-tabular text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0">
          [2]
        </span>
      </div>

      <div className="no-print mt-2 pl-6 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onToggle(q.id)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] hover:text-[#047857] cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>
            {isExpanded
              ? isBoth
                ? 'Hide Answer / उत्तर छिपाएँ'
                : isHi
                ? 'अंक योजना छिपाएँ'
                : 'Hide Marking Scheme'
              : isBoth
              ? 'Show Answer & Marking Scheme / उत्तर देखें'
              : isHi
              ? 'आधिकारिक उत्तर व अंक योजना देखें'
              : 'Show Official Answer & Marking Scheme'}
          </span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {q.topicRef && (
          <span className="text-[11px] text-slate-400">
            {isHi ? q.topicRef.hi : q.topicRef.en}
          </span>
        )}
      </div>

      {isExpanded && (
        <div className="print-answer-box mt-2.5 ml-6 p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2">
          <div className="text-xs font-bold text-[#0F172A]">
            {isBoth
              ? 'Official BSEB Marking Scheme / आधिकारिक अंक योजना (1 + 1 = 2 Marks):'
              : isHi
              ? 'आधिकारिक बीएसईबी अंक योजना (1 + 1 = 2 अंक) :'
              : 'Official BSEB Marking Scheme (1 + 1 = 2 Marks):'}
          </div>
          <ul className="space-y-2 list-disc pl-4">
            {q.markingPoints.map((pt, idx) => (
              <li key={idx}>
                <span>{isHi ? pt.hi : pt.en}</span>{' '}
                <span className="font-mono-tabular text-[11px] font-semibold text-[#059669]">
                  [1]
                </span>
                {isBoth && (
                  <div className="font-hindi text-slate-600 mt-0.5 text-xs sm:text-[13px]">
                    {pt.hi}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
});

interface LongQuestionCardProps {
  q: LongQuestion;
  isExpanded: boolean;
  isHi: boolean;
  isBoth: boolean;
  onToggle: (id: number) => void;
}

const LongQuestionCard = memo(function LongQuestionCard({
  q,
  isExpanded,
  isHi,
  isBoth,
  onToggle,
}: LongQuestionCardProps) {
  return (
    <div className="cv-question print-question-block pb-5 border-b border-slate-100 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#0F172A]">
          <span className="font-mono-tabular font-bold text-slate-700 shrink-0">{q.id}.</span>
          <div className="space-y-1">
            <div className="font-medium text-[#0F172A]">
              {isHi ? q.question.hi : q.question.en}
            </div>
            {isBoth && (
              <div className="font-hindi text-[14px] text-slate-700 leading-[1.65]">
                {q.question.hi}
              </div>
            )}
          </div>
        </div>
        <span className="font-mono-tabular text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0">
          [5]
        </span>
      </div>

      <div className="no-print mt-2.5 pl-6 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onToggle(q.id)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] hover:text-[#047857] cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>
            {isExpanded
              ? isBoth
                ? 'Hide 5-Mark Scheme / उत्तर छिपाएँ'
                : isHi
                ? '5-अंक उत्तर छिपाएँ'
                : 'Hide 5-Mark Marking Scheme'
              : isBoth
              ? 'Show 5-Mark Marking Scheme / 5-अंक उत्तर देखें'
              : isHi
              ? 'आधिकारिक 5-अंक उत्तर व आरेख निर्देश देखें'
              : 'Show Official 5-Mark Marking Scheme'}
          </span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {q.topicRef && (
          <span className="text-[11px] text-slate-400">
            {isHi ? q.topicRef.hi : q.topicRef.en}
          </span>
        )}
      </div>

      {isExpanded && (
        <div className="print-answer-box mt-3 ml-6 p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2.5">
          <div className="text-xs font-bold text-[#0F172A]">
            {isBoth
              ? 'Official BSEB Marking Scheme / आधिकारिक बिंदुवार अंक योजना (5 × 1 = 5 Marks):'
              : isHi
              ? 'आधिकारिक बीएसईबी बिंदुवार अंक योजना (5 × 1 = 5 अंक) :'
              : 'Official BSEB Point-Wise Marking Scheme (5 × 1 = 5 Marks):'}
          </div>
          <ol className="list-decimal pl-5 space-y-2">
            {q.markingPoints.map((pt, idx) => (
              <li key={idx}>
                <span>{isHi ? pt.hi : pt.en}</span>{' '}
                <span className="font-mono-tabular text-[11px] font-semibold text-[#059669]">
                  [1]
                </span>
                {isBoth && (
                  <div className="font-hindi text-slate-600 mt-0.5 text-xs sm:text-[13px]">
                    {pt.hi}
                  </div>
                )}
              </li>
            ))}
          </ol>
          {q.diagramNote && (
            <div className="pt-2 border-t border-slate-200 text-xs text-slate-600 space-y-1">
              <div>
                <strong className="text-[#0F172A]">
                  {isHi ? 'आरेख निर्देश : ' : 'Diagram Guidance: '}
                </strong>
                {isHi ? q.diagramNote.hi : q.diagramNote.en}
              </div>
              {isBoth && (
                <div className="font-hindi text-slate-600">
                  <strong className="text-[#0F172A]">आरेख निर्देश : </strong>
                  {q.diagramNote.hi}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
});

const OmrAnswerKeyGrid = memo(function OmrAnswerKeyGrid({
  sectionA,
  setCode,
  sourceLabel,
  isHi,
  isBoth,
  onDownloadAnswerSheet,
  downloadedSheet,
}: {
  sectionA: McqQuestion[];
  setCode: string;
  sourceLabel: { en: string; hi: string };
  isHi: boolean;
  isBoth: boolean;
  onDownloadAnswerSheet: () => void;
  downloadedSheet: boolean;
}) {
  return (
    <section
      id="omr-key"
      className="cv-question print-answer-box print-section-break pt-9 mt-8 border-t-2 border-[#0F172A]"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
            {isBoth
              ? 'Section A / खण्ड - अ : Official OMR Answer Key (आधिकारिक ओएमआर उत्तर कुंजी, Q.1–70)'
              : isHi
              ? 'खण्ड - अ : आधिकारिक ओएमआर उत्तर कुंजी (प्रश्न 1–70)'
              : 'Section A : Official OMR Answer Key (Questions 1–70)'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {setCode} · {isHi ? sourceLabel.hi : sourceLabel.en}
          </p>
        </div>
        <button
          type="button"
          onClick={onDownloadAnswerSheet}
          className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>
            {downloadedSheet
              ? isHi
                ? 'उत्तर पत्रक डाउनलोड हो गया ✓'
                : 'Answer Sheet Downloaded ✓'
              : isBoth
              ? 'Download Answer Sheet / उत्तर पत्रक'
              : isHi
              ? 'उत्तर पत्रक डाउनलोड करें'
              : 'Download Answer Sheet'}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-1.5 font-mono-tabular text-xs">
        {sectionA.map((q) => (
          <div
            key={q.id}
            className="flex items-center justify-between px-2 py-1.5 bg-[#F8FAFC] border border-slate-200 rounded"
          >
            <span className="text-slate-500">{q.id}.</span>
            <span className="font-bold text-[#0F172A]">{OPTION_LETTERS[q.correctIndex]}</span>
          </div>
        ))}
      </div>
    </section>
  );
});

export const QuestionPaperView = memo(function QuestionPaperView({
  medium,
  blueprint,
  paper,
  practiceMode,
  selectedAnswers,
  examSubmitted,
  onSelectMcqOption,
  onSubmitExam,
  onResetAttempts,
  showAllAnswers,
  includeKeyInPrint,
  onToggleIncludeKeyInPrint,
  pdfCount,
  generating,
  generationError,
  onGenerateCurrentSet,
  onOpenPdfVault,
  onJumpToSet,
  isDeveloper,
}: QuestionPaperViewProps) {
  const [expandedShort, setExpandedShort] = useState<Record<number, boolean>>({});
  const [expandedLong, setExpandedLong] = useState<Record<number, boolean>>({});
  const [downloadedSheet, setDownloadedSheet] = useState<boolean>(false);

  const isHi = medium === 'hi';
  const isBoth = medium === 'both';
  const langFont = isHi || isBoth ? 'font-hindi leading-[1.68]' : 'leading-relaxed';

  const toggleShortAnswer = useCallback((id: number) => {
    setExpandedShort((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const toggleLongAnswer = useCallback((id: number) => {
    setExpandedLong((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleDownloadAnswerSheet = useCallback(() => {
    if (!paper) return;
    import('../utils/answerSheet')
      .then(({ downloadStudentAnswerSheet }) => {
        downloadStudentAnswerSheet({ paper, selectedAnswers, medium });
        setDownloadedSheet(true);
        window.setTimeout(() => setDownloadedSheet(false), 2200);
      })
      .catch(() => undefined);
  }, [paper, selectedAnswers, medium]);

  // O(1) lookup map for MCQ correct answers
  const correctIndexById = useMemo(() => {
    const map = new Map<number, number>();
    if (paper) {
      for (let i = 0; i < paper.sectionA.length; i++) {
        map.set(paper.sectionA[i].id, paper.sectionA[i].correctIndex);
      }
    }
    return map;
  }, [paper]);

  // Score calculation for Section A (max 35 counted per BSEB rule)
  const { attemptedCount, correctCount, wrongCount, bsebCountedScore } = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    for (const idStr in selectedAnswers) {
      attempted++;
      if (correctIndexById.get(Number(idStr)) === selectedAnswers[Number(idStr)]) {
        correct++;
      }
    }
    return {
      attemptedCount: attempted,
      correctCount: correct,
      wrongCount: attempted - correct,
      bsebCountedScore: Math.min(correct, 35),
    };
  }, [selectedAnswers, correctIndexById]);

  // If no paper is published/generated yet for this set number
  if (!paper) {
    const isGeneratingThis = isDeveloper && generating && generating.setNumber === blueprint.setNumber;
    return (
      <div className="max-w-[920px] mx-auto py-8 px-4 sm:px-6">
        <div className={`bg-white border border-slate-200 rounded-xl p-6 sm:p-10 ${langFont}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pb-4 border-b border-slate-200">
            <span className="font-mono-tabular font-semibold text-[#0F172A]">
              {blueprint.setCode}
            </span>
            <span>
              {isHi ? blueprint.unitName.hi : blueprint.unitName.en} ·{' '}
              {isHi ? blueprint.weightageNote.hi : blueprint.weightageNote.en}
            </span>
          </div>

          <div className="mt-6 space-y-2">
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] text-balance">
              {isHi
                ? `मॉडल सेट ${blueprint.setNumber} — ${blueprint.chapterName.hi}`
                : `Model Set ${blueprint.setNumber} — ${blueprint.chapterName.en}`}
            </h1>
            {isBoth && (
              <div className="text-base font-semibold text-slate-700 font-hindi">
                मॉडल सेट {blueprint.setNumber} — {blueprint.chapterName.hi}
              </div>
            )}
            <p className="text-sm text-slate-600 max-w-2xl">
              {isBoth
                ? `${blueprint.focusTheme.en} · ${blueprint.focusTheme.hi}`
                : isHi
                ? blueprint.focusTheme.hi
                : blueprint.focusTheme.en}
            </p>
          </div>

          {/* Official BSEB 70-mark compliance summary */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-slate-200 text-sm">
            <div>
              <div className="text-xs text-slate-500">
                {isHi ? 'खण्ड - अ (वस्तुनिष्ठ)' : 'Section A (Objective MCQs)'}
              </div>
              <div className="font-semibold text-[#0F172A] tabular-nums mt-0.5">
                {isHi ? '70 प्रश्न · कोई 35 हल करें (35 अंक)' : '70 Questions · Attempt 35 (35 Marks)'}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">
                {isHi ? 'खण्ड - ब (लघु उत्तरीय)' : 'Section B (Short Answer)'}
              </div>
              <div className="font-semibold text-[#0F172A] tabular-nums mt-0.5">
                {isHi ? '20 प्रश्न · कोई 10 हल करें (20 अंक)' : '20 Questions · Attempt 10 (20 Marks)'}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">
                {isHi ? 'खण्ड - स (दीर्घ उत्तरीय)' : 'Section C (Long Answer)'}
              </div>
              <div className="font-semibold text-[#0F172A] tabular-nums mt-0.5">
                {isHi ? '6 प्रश्न · कोई 3 हल करें (15 अंक)' : '6 Questions · Attempt 3 (15 Marks)'}
              </div>
            </div>
          </div>

          {/* Student view: Clean upcoming notice with instant jump to ready sets */}
          {!isDeveloper ? (
            <div className="mt-8 space-y-4">
              <p className="text-sm text-slate-600">
                {isHi
                  ? 'यह मॉडल सेट शीघ्र ही प्रकाशित किया जाएगा। तब तक आप तुरंत अभ्यास के लिए तैयार मॉडल सेट 33 (संपूर्ण पाठ्यक्रम) या सेट 1 (अध्याय-वार) हल कर सकते हैं।'
                  : 'This model set is scheduled to be published soon. Meanwhile, you can practice full 70-mark bilingual Model Set 33 (Full Syllabus) or Model Set 1 (Chapter-Wise) right now.'}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onJumpToSet(33)}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
                >
                  {isHi ? 'सेट 33 खोलें (संपूर्ण पाठ्यक्रम)' : 'Open Set 33 (Full Syllabus)'}
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToSet(1)}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  {isHi ? 'सेट 1 खोलें (अध्याय-वार)' : 'Open Set 1 (Chapter-Wise)'}
                </button>
              </div>
            </div>
          ) : isGeneratingThis ? (
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 font-semibold text-[#0F172A]">
                  <Loader2 className="w-4 h-4 text-[#059669] animate-spin" />
                  <span>
                    {isHi
                      ? 'एनसीईआरटी पीडीएफ से 70-अंक मॉडल पेपर तैयार हो रहा है...'
                      : 'Generating 70-mark bilingual BSEB paper from your NCERT PDFs...'}
                  </span>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-[#059669]">
                  {generating.percent}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#059669] transition-all duration-500"
                  style={{ width: `${generating.percent}%` }}
                />
              </div>
              <p className="text-xs text-slate-600">{generating.message}</p>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {generationError && (
                <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{generationError}</span>
                </div>
              )}

              <p className="text-sm text-slate-600">
                {pdfCount > 0
                  ? isHi
                    ? `आपके ${pdfCount} अपलोड किए गए एनसीईआरटी जीव विज्ञान पीडीएफ तैयार हैं। नीचे क्लिक करके इस सेट के सभी 70 वस्तुनिष्ठ, 20 लघु उत्तरीय और 6 दीर्घ उत्तरीय प्रश्न हिंदी व अंग्रेज़ी दोनों माध्यमों में जनरेट करें।`
                    : `${pdfCount} uploaded NCERT Biology PDF source(s) attached. Click below to generate all 70 MCQs, 20 Short Answer, and 6 Long Answer questions in both formal BSEB Hindi and English strictly from your uploaded PDFs.`
                  : isHi
                  ? 'इस सेट को जनरेट करने के लिए एडमिन पैनल में अपने हिंदी एवं/या अंग्रेज़ी एनसीईआरटी कक्षा 12 जीव विज्ञान पीडीएफ अपलोड करें।'
                  : 'Upload your Hindi and/or English NCERT Class 12 Biology PDF(s) in the Admin Panel to generate this complete 70-mark board paper strictly from your textbook.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {pdfCount > 0 ? (
                  <button
                    type="button"
                    onClick={onGenerateCurrentSet}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {isHi
                        ? `एनसीईआरटी पीडीएफ से सेट ${blueprint.setNumber} जनरेट करें`
                        : `Generate Set ${blueprint.setNumber} from NCERT PDFs`}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenPdfVault}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>
                      {isHi
                        ? 'एडमिन पैनल में पीडीएफ अपलोड करें'
                        : 'Upload NCERT PDFs in Admin Panel'}
                    </span>
                  </button>
                )}

                {pdfCount > 0 && (
                  <button
                    type="button"
                    onClick={onOpenPdfVault}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-slate-500" />
                    <span>{isHi ? 'पीडीएफ स्रोत प्रबंधित करें' : 'Manage PDF Sources'}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const revealMcqFeedback = practiceMode === 'practice' || examSubmitted || showAllAnswers;
  const isRegenerating = isDeveloper && generating && generating.setNumber === paper.setNumber;

  return (
    <div
      className={`max-w-[940px] mx-auto py-5 sm:py-7 px-3 sm:px-6 ${
        includeKeyInPrint ? '' : 'print-hide-answers'
      }`}
    >
      {/* Compact Paper Utility Strip (Hidden on Print) */}
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs">
        <div className="flex flex-wrap items-center gap-4 text-slate-600">
          <a href="#section-a" className="font-semibold text-[#0F172A] hover:text-[#059669]">
            {isHi ? 'खण्ड-अ (70 MCQ)' : 'Section A (70 MCQs)'}
          </a>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <a href="#section-b" className="font-semibold text-[#0F172A] hover:text-[#059669]">
            {isHi ? 'खण्ड-ब (20 लघु)' : 'Section B (20 Short)'}
          </a>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <a href="#section-c" className="font-semibold text-[#0F172A] hover:text-[#059669]">
            {isHi ? 'खण्ड-स (6 दीर्घ)' : 'Section C (6 Long)'}
          </a>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <a href="#omr-key" className="font-semibold text-[#059669] hover:underline">
            {isHi ? 'ओएमआर उत्तर कुंजी' : 'OMR Answer Key'}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-1.5 text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeKeyInPrint}
              onChange={onToggleIncludeKeyInPrint}
              className="rounded border-slate-300 accent-[#059669]"
            />
            <span>{isHi ? 'प्रिंट में उत्तर कुंजी शामिल करें' : 'Include Key in Print'}</span>
          </label>

          {isDeveloper && pdfCount > 0 && (
            <button
              type="button"
              disabled={Boolean(isRegenerating)}
              onClick={onGenerateCurrentSet}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer disabled:opacity-50"
            >
              {isRegenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#059669]" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5 text-[#059669]" />
              )}
              <span>{isHi ? 'पीडीएफ से पुनः जनरेट' : 'Regenerate from PDF'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Regeneration Banner if regenerating current set */}
      {isRegenerating && (
        <div className="no-print mb-4 p-4 bg-white border border-[#A7F3D0] rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#059669]" />
              {generating.message}
            </span>
            <span className="font-mono-tabular text-[#059669]">{generating.percent}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#059669] transition-all duration-500"
              style={{ width: `${generating.percent}%` }}
            />
          </div>
        </div>
      )}

      {/* Live Section A Attempt Tracker (Hidden on Print) */}
      <div className="no-print mb-4 px-4 py-3 bg-[#0F172A] text-white rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
          <span>
            <span className="text-slate-400">
              {isHi ? 'खण्ड-अ हल किए गए : ' : 'Section A Attempted: '}
            </span>
            <strong className={attemptedCount > 35 ? 'text-amber-300' : 'text-white'}>
              {attemptedCount} / 35
            </strong>
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span>
            <span className="text-slate-400">{isHi ? 'सही उत्तर : ' : 'Correct: '}</span>
            <strong className="text-[#34D399]">
              {revealMcqFeedback ? `${correctCount}` : '—'}
            </strong>
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span>
            <span className="text-slate-400">{isHi ? 'गलत : ' : 'Wrong: '}</span>
            <strong className={wrongCount > 0 && revealMcqFeedback ? 'text-red-400' : 'text-slate-300'}>
              {revealMcqFeedback ? `${wrongCount}` : '—'}
            </strong>
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span>
            <span className="text-slate-400">
              {isHi ? 'बीएसईबी प्राप्तांक (अधिकतम 35) : ' : 'BSEB Counted Score (Max 35): '}
            </span>
            <strong className="text-[#34D399]">
              {revealMcqFeedback ? `${bsebCountedScore} / 35` : '—'}
            </strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {practiceMode === 'exam' && !examSubmitted && (
            <button
              type="button"
              onClick={onSubmitExam}
              className="px-3 py-1.5 text-xs font-semibold bg-[#059669] hover:bg-[#047857] text-white rounded-md transition-colors cursor-pointer"
            >
              {isHi ? 'मूल्यांकन करें' : 'Evaluate OMR'}
            </button>
          )}
          <button
            type="button"
            onClick={handleDownloadAnswerSheet}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#059669] hover:bg-[#047857] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>
              {downloadedSheet
                ? isHi
                  ? 'डाउनलोड हो गया ✓'
                  : 'Downloaded ✓'
                : isBoth
                ? 'Download Answer Sheet / उत्तर पत्रक'
                : isHi
                ? 'उत्तर पत्रक डाउनलोड करें'
                : 'Download Answer Sheet'}
            </span>
          </button>
          {attemptedCount > 0 && (
            <button
              type="button"
              onClick={onResetAttempts}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isHi ? 'रीसेट' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      {/* AUTHENTIC BSEB QUESTION PAPER SHEET */}
      <article
        className={`print-paper-sheet bg-white border border-slate-200 rounded-xl shadow-xs p-5 sm:p-10 ${langFont}`}
      >
        {/* Official Bihar School Examination Board Header */}
        <header className="border-b-2 border-[#0F172A] pb-5">
          <div className="flex items-center justify-between text-xs font-mono-tabular text-slate-700 mb-3">
            <span>
              {isBoth
                ? 'Subject Code / विषय कोड : 119 (I.Sc.)'
                : isHi
                ? 'विषय कोड : 119 (I.Sc.)'
                : 'Subject Code: 119 (I.Sc.)'}
            </span>
            <span className="font-bold text-[#0F172A]">{paper.setCode}</span>
            <span>
              {isBoth
                ? `Model Set / मॉडल सेट : ${paper.setNumber} / 64`
                : isHi
                ? `मॉडल सेट : ${paper.setNumber} / 64`
                : `Model Set: ${paper.setNumber} / 64`}
            </span>
          </div>

          <div className="text-center space-y-1">
            {isBoth ? (
              <>
                <div className="text-base sm:text-xl font-bold tracking-tight text-[#0F172A]">
                  BIHAR SCHOOL EXAMINATION BOARD, PATNA
                </div>
                <div className="text-sm sm:text-lg font-bold text-[#0F172A] font-hindi">
                  बिहार विद्यालय परीक्षा समिति, पटना
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-700 pt-0.5">
                  Intermediate Examination (Annual) · इंटरमीडिएट परीक्षा (वार्षिक) — मॉडल प्रश्न-पत्र
                </div>
                <div className="text-base sm:text-xl font-bold text-[#0F172A] pt-1">
                  BIOLOGY (जीव विज्ञान — ऐच्छिक / I.Sc.)
                </div>
                <div className="text-xs sm:text-sm text-slate-600">
                  {paper.unitTitle.en} · {paper.unitTitle.hi}
                </div>
              </>
            ) : (
              <>
                <div className="text-base sm:text-xl font-bold tracking-tight text-[#0F172A]">
                  {isHi
                    ? 'बिहार विद्यालय परीक्षा समिति, पटना'
                    : 'BIHAR SCHOOL EXAMINATION BOARD, PATNA'}
                </div>
                <div className="text-sm sm:text-base font-semibold text-slate-800">
                  {isHi
                    ? 'इंटरमीडिएट परीक्षा (वार्षिक) — मॉडल प्रश्न-पत्र'
                    : 'Intermediate Examination (Annual) — Model Question Paper'}
                </div>
                <div className="text-lg sm:text-xl font-bold text-[#0F172A] pt-1">
                  {isHi ? 'जीव विज्ञान (BIOLOGY — ऐच्छिक)' : 'BIOLOGY (Elective / I.Sc.)'}
                </div>
                <div className="text-xs sm:text-sm text-slate-600">
                  {isHi ? paper.unitTitle.hi : paper.unitTitle.en} ·{' '}
                  {isHi ? paper.chapterLabel.hi : paper.chapterLabel.en}
                </div>
              </>
            )}
          </div>

          <div className="mt-5 pt-3 border-t border-slate-300 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[#0F172A] tabular-nums">
            <span>
              {isBoth
                ? 'Time / समय : 3 Hours 15 Minutes (3 घंटे 15 मिनट)'
                : isHi
                ? 'कुल समय : 3 घंटे 15 मिनट (15 मिनट अतिरिक्त पठन समय)'
                : 'Time: 3 Hours 15 Minutes (15 Minutes Extra Reading Time)'}
            </span>
            <span>
              {isBoth
                ? 'Full Marks / पूर्णांक : 70'
                : isHi
                ? 'पूर्णांक : 70'
                : 'Full Marks: 70'}
            </span>
          </div>

          {/* Official Instructions for Candidates */}
          <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-700 space-y-1.5">
            <div className="font-bold text-[#0F172A]">
              {isBoth
                ? 'Instructions for the Candidates / परीक्षार्थियों के लिए निर्देश :'
                : isHi
                ? 'परीक्षार्थियों के लिए निर्देश :'
                : 'Instructions for the Candidates:'}
            </div>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                {isBoth ? (
                  <>
                    <span>
                      Section A has 70 Objective MCQs (answer any 35 = 35 Marks). If more than 35
                      are answered, only the first 35 are evaluated.
                    </span>
                    <div className="font-hindi text-slate-600">
                      खण्ड-अ में 70 वस्तुनिष्ठ प्रश्न हैं, जिनमें से किन्हीं 35 प्रश्नों का उत्तर देना अनिवार्य है (35 × 1 = 35 अंक)।
                    </div>
                  </>
                ) : isHi ? (
                  'खण्ड-अ में 70 वस्तुनिष्ठ प्रश्न हैं, जिनमें से किन्हीं 35 प्रश्नों का उत्तर देना अनिवार्य है। यदि 35 से अधिक प्रश्नों के उत्तर दिए जाते हैं, तो केवल प्रथम 35 उत्तरों का ही मूल्यांकन होगा (35 × 1 = 35 अंक)।'
                ) : (
                  'Section A contains 70 objective-type questions, out of which any 35 questions are to be answered. If more than 35 questions are answered, only the first 35 will be evaluated (35 × 1 = 35 Marks).'
                )}
              </li>
              <li>
                {isBoth ? (
                  <>
                    <span>
                      Section B has 20 Short Answer questions of 2 marks each (answer any 10 = 20
                      Marks).
                    </span>
                    <div className="font-hindi text-slate-600">
                      खण्ड-ब में 20 लघु उत्तरीय प्रश्न हैं, जिनमें से किन्हीं 10 प्रश्नों का उत्तर देना अनिवार्य है (10 × 2 = 20 अंक)।
                    </div>
                  </>
                ) : isHi ? (
                  'खण्ड-ब में 20 लघु उत्तरीय प्रश्न हैं, जिनमें से किन्हीं 10 प्रश्नों का उत्तर देना अनिवार्य है। प्रत्येक प्रश्न 2 अंक का है (10 × 2 = 20 अंक)।'
                ) : (
                  'Section B contains 20 short-answer type questions, out of which any 10 questions are to be answered. Each question carries 2 marks (10 × 2 = 20 Marks).'
                )}
              </li>
              <li>
                {isBoth ? (
                  <>
                    <span>
                      Section C has 6 Long Answer questions of 5 marks each (answer any 3 = 15
                      Marks).
                    </span>
                    <div className="font-hindi text-slate-600">
                      खण्ड-स में 6 दीर्घ उत्तरीय प्रश्न हैं, जिनमें से किन्हीं 3 प्रश्नों का उत्तर देना अनिवार्य है (3 × 5 = 15 अंक)।
                    </div>
                  </>
                ) : isHi ? (
                  'खण्ड-स में 6 दीर्घ उत्तरीय प्रश्न हैं, जिनमें से किन्हीं 3 प्रश्नों का उत्तर देना अनिवार्य है। प्रत्येक प्रश्न 5 अंक का है (3 × 5 = 15 अंक)।'
                ) : (
                  'Section C contains 6 long-answer type questions, out of which any 3 questions are to be answered. Each question carries 5 marks (3 × 5 = 15 Marks).'
                )}
              </li>
            </ol>
          </div>
        </header>

        {/* SECTION A: 70 OBJECTIVE MCQs */}
        <section id="section-a" className="pt-7">
          <div className="border-b border-slate-300 pb-3 mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                {isBoth
                  ? 'SECTION A / खण्ड - अ : Objective Type Questions (वस्तुनिष्ठ प्रश्न)'
                  : isHi
                  ? 'खण्ड - अ : वस्तुनिष्ठ प्रश्न (Objective Type Questions)'
                  : 'SECTION A : Objective Type Questions (MCQs)'}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                {isBoth
                  ? 'Questions 1–70: Answer any 35 questions · प्रश्न 1 से 70 : किन्हीं 35 प्रश्नों के सही विकल्प चुनें।'
                  : isHi
                  ? 'प्रश्न संख्या 1 से 70 तक प्रत्येक प्रश्न के चार विकल्प दिए गए हैं। किन्हीं 35 प्रश्नों के सही विकल्प चुनें।'
                  : 'Questions 1 to 70 have four options each. Select the correct option for any 35 questions.'}
              </p>
            </div>
            <span className="font-mono-tabular text-xs sm:text-sm font-bold text-[#0F172A]">
              35 × 1 = 35 {isBoth ? 'Marks / अंक' : isHi ? 'अंक' : 'Marks'}
            </span>
          </div>

          <div className="print-mcq-grid space-y-5">
            {paper.sectionA.map((q) => (
              <McqCard
                key={q.id}
                q={q}
                userChoice={selectedAnswers[q.id]}
                isHi={isHi}
                isBoth={isBoth}
                revealMcqFeedback={revealMcqFeedback}
                showAllAnswers={showAllAnswers}
                onSelectMcqOption={onSelectMcqOption}
              />
            ))}
          </div>
        </section>

        {/* SECTION B: 20 SHORT ANSWER QUESTIONS (2 MARKS EACH) */}
        <section id="section-b" className="print-section-break pt-9 mt-8 border-t-2 border-slate-200">
          <div className="border-b border-slate-300 pb-3 mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                {isBoth
                  ? 'SECTION B / खण्ड - ब : Short Answer Type Questions (लघु उत्तरीय प्रश्न)'
                  : isHi
                  ? 'खण्ड - ब : लघु उत्तरीय प्रश्न (Short Answer Type Questions)'
                  : 'SECTION B : Short Answer Type Questions'}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                {isBoth
                  ? 'Questions 1–20: Answer any 10 questions (2 marks each) · किन्हीं 10 प्रश्नों के उत्तर दें (प्रत्येक 2 अंक)।'
                  : isHi
                  ? 'प्रश्न संख्या 1 से 20 लघु उत्तरीय हैं। इनमें से किन्हीं 10 प्रश्नों के उत्तर दें। प्रत्येक प्रश्न 2 अंक का है।'
                  : 'Questions 1 to 20 are Short Answer Type. Answer any 10 questions. Each question carries 2 marks.'}
              </p>
            </div>
            <span className="font-mono-tabular text-xs sm:text-sm font-bold text-[#0F172A]">
              10 × 2 = 20 {isBoth ? 'Marks / अंक' : isHi ? 'अंक' : 'Marks'}
            </span>
          </div>

          <div className="space-y-4">
            {paper.sectionB.map((q) => (
              <ShortQuestionCard
                key={q.id}
                q={q}
                isExpanded={showAllAnswers || Boolean(expandedShort[q.id])}
                isHi={isHi}
                isBoth={isBoth}
                onToggle={toggleShortAnswer}
              />
            ))}
          </div>
        </section>

        {/* SECTION C: 6 LONG ANSWER QUESTIONS (5 MARKS EACH) */}
        <section id="section-c" className="print-section-break pt-9 mt-8 border-t-2 border-slate-200">
          <div className="border-b border-slate-300 pb-3 mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                {isBoth
                  ? 'SECTION C / खण्ड - स : Long Answer Type Questions (दीर्घ उत्तरीय प्रश्न)'
                  : isHi
                  ? 'खण्ड - स : दीर्घ उत्तरीय प्रश्न (Long Answer Type Questions)'
                  : 'SECTION C : Long Answer Type Questions'}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                {isBoth
                  ? 'Questions 21–26: Answer any 3 questions (5 marks each) · किन्हीं 3 प्रश्नों के उत्तर दें (प्रत्येक 5 अंक)।'
                  : isHi
                  ? 'प्रश्न संख्या 21 से 26 दीर्घ उत्तरीय हैं। इनमें से किन्हीं 3 प्रश्नों के उत्तर दें। प्रत्येक प्रश्न 5 अंक का है।'
                  : 'Questions 21 to 26 are Long Answer Type. Answer any 3 questions. Each question carries 5 marks.'}
              </p>
            </div>
            <span className="font-mono-tabular text-xs sm:text-sm font-bold text-[#0F172A]">
              3 × 5 = 15 {isBoth ? 'Marks / अंक' : isHi ? 'अंक' : 'Marks'}
            </span>
          </div>

          <div className="space-y-5">
            {paper.sectionC.map((q) => (
              <LongQuestionCard
                key={q.id}
                q={q}
                isExpanded={showAllAnswers || Boolean(expandedLong[q.id])}
                isHi={isHi}
                isBoth={isBoth}
                onToggle={toggleLongAnswer}
              />
            ))}
          </div>
        </section>

        {/* PRINTABLE OMR ANSWER KEY SUMMARY AT BOTTOM OF PAPER */}
        <OmrAnswerKeyGrid
          sectionA={paper.sectionA}
          setCode={paper.setCode}
          sourceLabel={paper.sourceLabel}
          isHi={isHi}
          isBoth={isBoth}
          onDownloadAnswerSheet={handleDownloadAnswerSheet}
          downloadedSheet={downloadedSheet}
        />
      </article>
    </div>
  );
});

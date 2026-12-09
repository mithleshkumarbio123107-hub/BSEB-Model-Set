import { memo, useEffect, useState } from 'react';
import {
  Clock,
  Pause,
  Play,
  RotateCcw,
  PanelLeft,
  Eye,
  EyeOff,
} from 'lucide-react';
import type { ExamPracticeMode, Medium, SetMode } from '../types/bseb';

interface WorkspaceToolbarProps {
  medium: Medium;
  onChangeMedium: (m: Medium) => void;
  setMode: SetMode;
  onChangeSetMode: (mode: SetMode) => void;
  practiceMode: ExamPracticeMode;
  onChangePracticeMode: (mode: ExamPracticeMode) => void;
  showAllAnswers: boolean;
  onToggleShowAllAnswers: () => void;
  onToggleMobileSidebar: () => void;
}

const TOTAL_EXAM_SECONDS = 3 * 3600 + 15 * 60; // 3 hours 15 minutes = 11,700s
const WRITING_PHASE_START = 3 * 3600; // 10,800s (first 15 mins are BSEB reading time)

function formatTime(totalSec: number): string {
  const clamped = Math.max(0, totalSec);
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Isolated ExamTimer component so 1-second timer ticks never re-render App,
 * WorkspaceToolbar, SetSidebar, or the 96 questions on screen.
 */
const ExamTimer = memo(function ExamTimer({ medium }: { medium: Medium }) {
  const [secondsLeft, setSecondsLeft] = useState<number>(TOTAL_EXAM_SECONDS);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const isReadingPhase = secondsLeft > WRITING_PHASE_START && secondsLeft <= TOTAL_EXAM_SECONDS;
  const isLowTime = secondsLeft > 0 && secondsLeft <= 15 * 60;

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F8FAFC] border border-slate-200 rounded-lg">
      <Clock
        className={`w-3.5 h-3.5 shrink-0 ${
          isLowTime ? 'text-red-600' : timerRunning ? 'text-[#059669]' : 'text-slate-500'
        }`}
      />
      <span
        className={`font-mono-tabular text-xs sm:text-sm font-semibold ${
          isLowTime ? 'text-red-600' : 'text-[#0F172A]'
        }`}
      >
        {formatTime(secondsLeft)}
      </span>
      <span className="hidden sm:inline text-[11px] text-slate-500 whitespace-nowrap">
        {isReadingPhase
          ? medium === 'hi'
            ? 'पठन समय'
            : 'Reading'
          : medium === 'hi'
          ? 'लेखन समय'
          : 'Writing'}
      </span>
      <div className="flex items-center gap-1 ml-1 border-l border-slate-200 pl-2">
        <button
          type="button"
          onClick={() => setTimerRunning((r) => !r)}
          aria-label={timerRunning ? 'Pause timer' : 'Start exam timer'}
          title={timerRunning ? 'Pause Timer' : 'Start 3h 15m Timer'}
          className="p-1 text-slate-700 hover:text-[#059669] hover:bg-slate-200/70 rounded transition-colors cursor-pointer"
        >
          {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => {
            setTimerRunning(false);
            setSecondsLeft(TOTAL_EXAM_SECONDS);
          }}
          aria-label="Reset exam timer"
          title="Reset to 03:15:00"
          className="p-1 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 rounded transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
});

export const WorkspaceToolbar = memo(function WorkspaceToolbar({
  medium,
  onChangeMedium,
  setMode,
  onChangeSetMode,
  practiceMode,
  onChangePracticeMode,
  showAllAnswers,
  onToggleShowAllAnswers,
  onToggleMobileSidebar,
}: WorkspaceToolbarProps) {
  return (
    <div className="no-print bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left group: Mobile Drawer Toggle + Medium Switcher + Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <PanelLeft className="w-3.5 h-3.5" />
            <span>{medium === 'hi' ? '64 सेट' : '64 Sets'}</span>
          </button>

          {/* Bilingual Medium Switcher */}
          <div
            role="group"
            aria-label="Language medium"
            className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200/80"
          >
            <button
              type="button"
              onClick={() => onChangeMedium('both')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer font-hindi ${
                medium === 'both'
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिन्दी + English
            </button>
            <button
              type="button"
              onClick={() => onChangeMedium('hi')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer font-hindi ${
                medium === 'hi'
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => onChangeMedium('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                medium === 'en'
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
          </div>

          {/* Mode Filter: Chapter-Wise (1-32) vs Full Syllabus (33-64) */}
          <div
            role="group"
            aria-label="Model set mode"
            className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200/80"
          >
            <button
              type="button"
              onClick={() => onChangeSetMode('chapter')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                setMode === 'chapter'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {medium === 'hi' ? 'अध्याय-वार (1–32)' : 'Chapter-Wise (1–32)'}
            </button>
            <button
              type="button"
              onClick={() => onChangeSetMode('full')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                setMode === 'full'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {medium === 'hi' ? 'संपूर्ण पाठ्यक्रम (33–64)' : 'Full Syllabus (33–64)'}
            </button>
          </div>

          {/* Practice vs Exam Simulation Toggle */}
          <div
            role="group"
            aria-label="Attempt mode"
            className="hidden xl:inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200/80"
          >
            <button
              type="button"
              onClick={() => onChangePracticeMode('practice')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                practiceMode === 'practice'
                  ? 'bg-white text-[#059669] font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {medium === 'hi' ? 'अभ्यास मोड' : 'Instant Check'}
            </button>
            <button
              type="button"
              onClick={() => onChangePracticeMode('exam')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                practiceMode === 'exam'
                  ? 'bg-white text-[#0F172A] font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {medium === 'hi' ? 'परीक्षा मोड' : 'Exam Mode'}
            </button>
          </div>
        </div>

        {/* Right group: Isolated 3h 15m Timer + Answer Key Toggle */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <ExamTimer medium={medium} />

          {/* Global Answer Key Toggle */}
          <button
            type="button"
            onClick={onToggleShowAllAnswers}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              showAllAnswers
                ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>
              {showAllAnswers
                ? medium === 'hi'
                  ? 'उत्तर छिपाएँ'
                  : 'Hide Key'
                : medium === 'hi'
                ? 'उत्तर कुंजी'
                : 'Answer Key'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
});

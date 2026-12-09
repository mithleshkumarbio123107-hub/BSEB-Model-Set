import { memo } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { ALL_64_SETS, UNITS } from '../data/curriculum';
import type { GenerationProgress, Medium, ModelPaper, SetMode } from '../types/bseb';

interface CatalogGridViewProps {
  medium: Medium;
  setMode: SetMode;
  onChangeSetMode: (mode: SetMode) => void;
  availablePapers: Record<number, ModelPaper>;
  onOpenSet: (setNumber: number) => void;
  onGenerateSet: (setNumber: number) => void;
  generating: GenerationProgress | null;
  pdfCount: number;
  isDeveloper: boolean;
}

export const CatalogGridView = memo(function CatalogGridView({
  medium,
  setMode,
  onChangeSetMode,
  availablePapers,
  onOpenSet,
  onGenerateSet,
  generating,
  pdfCount,
  isDeveloper,
}: CatalogGridViewProps) {
  const isHi = medium === 'hi';
  const totalReady = Object.keys(availablePapers).length;
  const chapterReady = ALL_64_SETS.filter((s) => s.mode === 'chapter' && availablePapers[s.setNumber]).length;
  const fullReady = ALL_64_SETS.filter((s) => s.mode === 'full' && availablePapers[s.setNumber]).length;

  return (
    <div className={`max-w-[1160px] mx-auto py-6 px-4 sm:px-6 space-y-6 ${isHi ? 'font-hindi' : ''}`}>
      {/* Header Row */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
            {isHi ? '64 बीएसईबी मॉडल सेट निर्देशिका' : '64 BSEB Model Sets Directory'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 tabular-nums">
            {isHi
              ? `कुल तैयार : ${totalReady} / 64 · अध्याय-वार : ${chapterReady} / 32 · संपूर्ण पाठ्यक्रम : ${fullReady} / 32`
              : `Total Ready: ${totalReady} / 64 · Chapter-Wise: ${chapterReady} / 32 · Full Syllabus: ${fullReady} / 32`}
          </p>
        </div>

      </div>

      {/* Mode Switch Tabs */}
      <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg">
        <button
          type="button"
          onClick={() => onChangeSetMode('chapter')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
            setMode === 'chapter'
              ? 'bg-white text-[#0F172A] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {isHi ? 'सेट 1–32 : अध्याय-वार (5 इकाइयाँ)' : 'Sets 1–32: Chapter-Wise (5 Units)'}
        </button>
        <button
          type="button"
          onClick={() => onChangeSetMode('full')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
            setMode === 'full'
              ? 'bg-white text-[#0F172A] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {isHi ? 'सेट 33–64 : संपूर्ण पाठ्यक्रम मॉक' : 'Sets 33–64: Full Syllabus Mocks'}
        </button>
      </div>

      {/* Sets Grid */}
      {setMode === 'chapter' ? (
        <div className="space-y-8">
          {UNITS.map((unit) => {
            const sets = ALL_64_SETS.filter(
              (s) => s.mode === 'chapter' && s.unitNumber === unit.unitNumber
            );
            return (
              <section key={unit.unitNumber} className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <h2 className="text-base font-bold text-[#0F172A]">
                    {isHi ? unit.name.hi : unit.name.en}
                  </h2>
                  <span className="text-xs text-slate-500">
                    {isHi ? unit.weightage.hi : unit.weightage.en}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {sets.map((item) => {
                    const isReady = Boolean(availablePapers[item.setNumber]);
                    const isGeneratingThis = generating?.setNumber === item.setNumber;
                    return (
                      <div
                        key={item.setNumber}
                        className="cv-card bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-slate-300 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span className="font-mono-tabular font-semibold text-[#0F172A]">
                              Set {item.setNumber} · {item.setCode}
                            </span>
                            {isReady ? (
                              <span className="inline-flex items-center gap-1 text-[#059669] font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {isHi ? 'तैयार' : 'Ready'}
                              </span>
                            ) : (
                              <span>
                                {isDeveloper
                                  ? isHi
                                    ? 'जनरेट करने हेतु तैयार'
                                    : 'Not Generated'
                                  : isHi
                                  ? 'शीघ्र उपलब्ध'
                                  : 'Coming Soon'}
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm font-bold text-[#0F172A] mt-2">
                            {isHi ? item.chapterName.hi : item.chapterName.en}
                          </h3>
                          <p className="text-xs text-slate-600 mt-1">
                            {isHi ? item.focusTheme.hi : item.focusTheme.en}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-500 font-mono-tabular">
                            70 MCQ · 20 SA · 6 LA
                          </span>
                          {isReady ? (
                            <button
                              type="button"
                              onClick={() => onOpenSet(item.setNumber)}
                              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-md cursor-pointer"
                            >
                              {isHi ? 'प्रश्न-पत्र खोलें' : 'Open Paper'}
                            </button>
                          ) : isDeveloper ? (
                            <button
                              type="button"
                              disabled={Boolean(generating)}
                              onClick={() =>
                                pdfCount > 0 ? onGenerateSet(item.setNumber) : onOpenSet(item.setNumber)
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#059669] bg-[#ECFDF5] hover:bg-[#D1FAE5] rounded-md cursor-pointer disabled:opacity-50"
                            >
                              <Sparkles className="w-3 h-3" />
                              <span>
                                {isGeneratingThis
                                  ? `${generating.percent}%`
                                  : isHi
                                  ? 'जनरेट करें'
                                  : 'Generate'}
                              </span>
                            </button>
                          ) : (
                            <span className="text-[11px] font-medium text-slate-400">
                              {isHi ? 'शीघ्र उपलब्ध' : 'Upcoming'}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ALL_64_SETS.filter((s) => s.mode === 'full').map((item) => {
            const isReady = Boolean(availablePapers[item.setNumber]);
            const isGeneratingThis = generating?.setNumber === item.setNumber;
            return (
              <div
                key={item.setNumber}
                className="cv-card bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono-tabular font-semibold text-[#0F172A]">
                      Set {item.setNumber} · {item.setCode}
                    </span>
                    {isReady ? (
                      <span className="inline-flex items-center gap-1 text-[#059669] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isHi ? 'तैयार' : 'Ready'}
                      </span>
                    ) : (
                      <span>
                        {isDeveloper
                          ? isHi
                            ? 'पीडीएफ से जनरेट'
                            : 'PDF Ready'
                          : isHi
                          ? 'शीघ्र उपलब्ध'
                          : 'Coming Soon'}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] mt-2">
                    {isHi ? item.chapterName.hi : item.chapterName.en}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {isHi ? item.focusTheme.hi : item.focusTheme.en}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 font-mono-tabular">
                    70 Marks · All 5 Units
                  </span>
                  {isReady ? (
                    <button
                      type="button"
                      onClick={() => onOpenSet(item.setNumber)}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-md cursor-pointer"
                    >
                      {isHi ? 'प्रश्न-पत्र खोलें' : 'Open Paper'}
                    </button>
                  ) : isDeveloper ? (
                    <button
                      type="button"
                      disabled={Boolean(generating)}
                      onClick={() =>
                        pdfCount > 0 ? onGenerateSet(item.setNumber) : onOpenSet(item.setNumber)
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#059669] bg-[#ECFDF5] hover:bg-[#D1FAE5] rounded-md cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>
                        {isGeneratingThis
                          ? `${generating.percent}%`
                          : isHi
                          ? 'जनरेट करें'
                          : 'Generate'}
                      </span>
                    </button>
                  ) : (
                    <span className="text-[11px] font-medium text-slate-400">
                      {isHi ? 'शीघ्र उपलब्ध' : 'Upcoming'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
});

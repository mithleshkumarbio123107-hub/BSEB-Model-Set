import { memo, useMemo, useState } from 'react';
import { CheckCircle2, Search, X } from 'lucide-react';
import { ALL_64_SETS, UNITS } from '../data/curriculum';
import type { Medium, ModelPaper, SetMode } from '../types/bseb';

interface SetSidebarProps {
  medium: Medium;
  setMode: SetMode;
  onChangeSetMode: (mode: SetMode) => void;
  selectedSetNumber: number;
  onSelectSet: (setNumber: number) => void;
  availablePapers: Record<number, ModelPaper>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  isDeveloper: boolean;
}

export const SetSidebar = memo(function SetSidebar({
  medium,
  setMode,
  onChangeSetMode,
  selectedSetNumber,
  onSelectSet,
  availablePapers,
  mobileOpen,
  onCloseMobile,
  isDeveloper,
}: SetSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSets = useMemo(() => {
    const trimmed = searchQuery.trim();
    const q = trimmed.toLowerCase();
    return ALL_64_SETS.filter((item) => {
      if (item.mode !== setMode) return false;
      if (!trimmed) return true;
      return (
        String(item.setNumber).includes(q) ||
        item.setCode.toLowerCase().includes(q) ||
        item.chapterName.en.toLowerCase().includes(q) ||
        item.chapterName.hi.includes(trimmed) ||
        item.focusTheme.en.toLowerCase().includes(q)
      );
    });
  }, [setMode, searchQuery]);

  const readyCount = useMemo(() => Object.keys(availablePapers).length, [availablePapers]);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-slate-200 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#0F172A]">
              {medium === 'hi' ? '64 मॉडल सेट सूची' : '64 Model Sets Index'}
            </h2>
            <p className="text-xs text-slate-500 tabular-nums mt-0.5">
              {medium === 'hi'
                ? `${readyCount} / 64 सेट तैयार · 70 अंक पैटर्न`
                : `${readyCount} of 64 sets ready · 70M Pattern`}
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close set navigation"
            className="lg:hidden p-1.5 text-slate-500 hover:text-slate-900 rounded-md"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode quick switch inside sidebar */}
        <div className="grid grid-cols-2 gap-1 p-0.5 bg-slate-100 rounded-md">
          <button
            type="button"
            onClick={() => onChangeSetMode('chapter')}
            className={`py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
              setMode === 'chapter'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {medium === 'hi' ? 'अध्याय (1–32)' : 'Chapter (1–32)'}
          </button>
          <button
            type="button"
            onClick={() => onChangeSetMode('full')}
            className={`py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
              setMode === 'full'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {medium === 'hi' ? 'पूर्ण (33–64)' : 'Full (33–64)'}
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              medium === 'hi' ? 'अध्याय या सेट संख्या खोजें...' : 'Filter by chapter or set #...'
            }
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#F8FAFC] border border-slate-200 rounded-md text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#059669]"
          />
        </div>
      </div>

      {/* Scrollable Set List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {setMode === 'chapter' ? (
          UNITS.map((unit) => {
            const unitSets = filteredSets.filter((s) => s.unitNumber === unit.unitNumber);
            if (unitSets.length === 0) return null;
            return (
              <div key={unit.unitNumber} className="space-y-1.5">
                <div className="px-2 pt-1">
                  <div className="text-xs font-bold text-[#0F172A]">
                    {medium === 'hi' ? unit.name.hi : unit.name.en}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {medium === 'hi' ? unit.weightage.hi : unit.weightage.en}
                  </div>
                </div>
                <div className="space-y-1">
                  {unitSets.map((item) => {
                    const isSelected = selectedSetNumber === item.setNumber;
                    const hasPaper = Boolean(availablePapers[item.setNumber]);
                    return (
                      <button
                        key={item.setNumber}
                        type="button"
                        onClick={() => {
                          onSelectSet(item.setNumber);
                          onCloseMobile();
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-white hover:bg-[#F8FAFC] text-[#0F172A] border-transparent hover:border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono-tabular text-[11px] font-semibold ${
                              isSelected ? 'text-[#34D399]' : 'text-slate-500'
                            }`}
                          >
                            {medium === 'hi' ? `सेट ${item.setNumber}` : `Set ${item.setNumber}`} ·{' '}
                            {item.setCode}
                          </span>
                          {hasPaper ? (
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                                isSelected ? 'text-[#34D399]' : 'text-[#059669]'
                              }`}
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              {medium === 'hi' ? 'तैयार' : 'Ready'}
                            </span>
                          ) : (
                            <span
                              className={`text-[11px] ${
                                isSelected ? 'text-slate-300' : 'text-slate-400'
                              }`}
                            >
                              {isDeveloper
                                ? medium === 'hi'
                                  ? 'पीडीएफ'
                                  : 'PDF Gen'
                                : medium === 'hi'
                                ? 'शीघ्र'
                                : 'Soon'}
                            </span>
                          )}
                        </div>
                        <div
                          className={`text-xs font-medium mt-0.5 line-clamp-1 ${
                            isSelected ? 'text-white' : 'text-slate-800'
                          }`}
                        >
                          {medium === 'hi' ? item.chapterName.hi : item.chapterName.en}
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 line-clamp-1 ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {medium === 'hi' ? item.focusTheme.hi : item.focusTheme.en}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })
        ) : (
          <div className="space-y-1">
            <div className="px-2 pb-1">
              <div className="text-xs font-bold text-[#0F172A]">
                {medium === 'hi' ? 'संपूर्ण पाठ्यक्रम मॉडल शृंखला' : 'Full Syllabus Board Mock Series'}
              </div>
              <div className="text-[11px] text-slate-500">
                {medium === 'hi' ? 'सेट 33 से 64 · सभी 13 अध्याय' : 'Sets 33 to 64 · All 13 Chapters'}
              </div>
            </div>
            {filteredSets.map((item) => {
              const isSelected = selectedSetNumber === item.setNumber;
              const hasPaper = Boolean(availablePapers[item.setNumber]);
              return (
                <button
                  key={item.setNumber}
                  type="button"
                  onClick={() => {
                    onSelectSet(item.setNumber);
                    onCloseMobile();
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white hover:bg-[#F8FAFC] text-[#0F172A] border-transparent hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-tabular text-[11px] font-semibold ${
                        isSelected ? 'text-[#34D399]' : 'text-slate-500'
                      }`}
                    >
                      {medium === 'hi' ? `सेट ${item.setNumber}` : `Set ${item.setNumber}`} ·{' '}
                      {item.setCode}
                    </span>
                    {hasPaper ? (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                          isSelected ? 'text-[#34D399]' : 'text-[#059669]'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        {medium === 'hi' ? 'तैयार' : 'Ready'}
                      </span>
                    ) : (
                      <span
                        className={`text-[11px] ${
                          isSelected ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {isDeveloper
                          ? medium === 'hi'
                            ? 'पीडीएफ'
                            : 'PDF Gen'
                          : medium === 'hi'
                          ? 'शीघ्र'
                          : 'Soon'}
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-xs font-medium mt-0.5 line-clamp-1 ${
                      isSelected ? 'text-white' : 'text-slate-800'
                    }`}
                  >
                    {medium === 'hi' ? item.chapterName.hi : item.chapterName.en}
                  </div>
                  <div
                    className={`text-[11px] mt-0.5 line-clamp-1 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {medium === 'hi' ? item.focusTheme.hi : item.focusTheme.en}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Compact Board Pattern Footer */}
      <div className="px-4 py-3 border-t border-slate-200 bg-[#F8FAFC] text-[11px] text-slate-500 flex items-center justify-between tabular-nums">
        <span>{medium === 'hi' ? 'बीएसईबी कक्षा 12 पैटर्न' : 'BSEB Class 12 Pattern'}</span>
        <span className="font-mono-tabular font-semibold text-[#0F172A]">
          {readyCount}/64 {medium === 'hi' ? 'तैयार' : 'Ready'}
        </span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Left Rail */}
      <aside className="no-print hidden lg:block w-[304px] shrink-0 sticky top-[106px] h-[calc(100vh-106px)]">
        {sidebarContent}
      </aside>

      {/* Mobile Overlay Drawer */}
      {mobileOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[300px] max-w-[85vw] h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
});

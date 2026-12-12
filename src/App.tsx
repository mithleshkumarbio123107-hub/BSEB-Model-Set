import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TopBar } from './components/TopBar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { SetSidebar } from './components/SetSidebar';
import { QuestionPaperView } from './components/QuestionPaperView';
import { getSetBlueprint } from './data/curriculum';
import { getCachedModelPaper, loadModelPaper } from './data/paperResolver';
import { isDeveloperEnvironment } from './utils/env';
import {
  loadSavedAnswers,
  loadSavedPapers,
  saveAnswersToStorage,
  savePaperToStorage,
  type SavedAnswersMap,
  type SavedPapersMap,
} from './utils/storage';
import type {
  ActiveTab,
  ExamPracticeMode,
  GenerationProgress,
  Medium,
  ModelPaper,
  SetMode,
  UploadedPdf,
} from './types/bseb';

// Code-split secondary views so student initial load never downloads Admin Panel / Catalog / Scheme JS
const MarkingSchemeView = lazy(() =>
  import('./components/MarkingSchemeView').then((m) => ({ default: m.MarkingSchemeView }))
);
const CatalogGridView = lazy(() =>
  import('./components/CatalogGridView').then((m) => ({ default: m.CatalogGridView }))
);
const AdminPanelView = lazy(() =>
  import('./components/AdminPanelView').then((m) => ({ default: m.AdminPanelView }))
);

const IS_DEVELOPER = isDeveloperEnvironment();
const VISITOR_ID_KEY = 'bseb_bio12_visitor_id_v1';
const EMPTY_ANSWERS: Record<number, number> = {};

function getOrCreateVisitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_ID_KEY);
    if (existing && existing.length >= 8) return existing;
    const created =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `vis_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(VISITOR_ID_KEY, created);
    return created;
  } catch {
    return `vis_${Date.now()}`;
  }
}

function LazyFallback() {
  return (
    <div className="max-w-[940px] mx-auto py-12 px-6 text-xs text-slate-400 font-medium">
      Loading view…
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('paper');
  const [medium, setMedium] = useState<Medium>('both');
  const [setMode, setSetMode] = useState<SetMode>('full');
  const [selectedSetNumber, setSelectedSetNumber] = useState<number>(33);
  const [practiceMode, setPracticeMode] = useState<ExamPracticeMode>('practice');
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);
  const [includeKeyInPrint, setIncludeKeyInPrint] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Saved custom developer-generated papers (override built-in 64 sets if present)
  const [savedPapers, setSavedPapers] = useState<SavedPapersMap>(() => loadSavedPapers());
  const [resolvedPaper, setResolvedPaper] = useState<ModelPaper | null>(
    () => getCachedModelPaper(33)
  );
  const [loadingPaper, setLoadingPaper] = useState<boolean>(false);
  const [answersMap, setAnswersMap] = useState<SavedAnswersMap>(() => loadSavedAnswers());
  const [examSubmittedMap, setExamSubmittedMap] = useState<Record<number, boolean>>({});

  // Server-backed NCERT PDF vault state (Developer-only)
  const [pdfs, setPdfs] = useState<UploadedPdf[]>([]);
  const [uploadingPdf, setUploadingPdf] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Generation SSE state (Developer-only)
  const [generating, setGenerating] = useState<GenerationProgress | null>(null);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Refs for stable callbacks (zero prop churn on memoized children)
  const visitorIdRef = useRef<string>(getOrCreateVisitorId());
  const trackedInitialVisitRef = useRef<boolean>(false);
  const selectedSetRef = useRef<number>(selectedSetNumber);
  const mediumRef = useRef<Medium>(medium);
  selectedSetRef.current = selectedSetNumber;
  mediumRef.current = medium;

  // Non-blocking fire-and-forget analytics via sendBeacon
  const trackEvent = useCallback(
    (
      action: 'page_visit' | 'set_open' | 'mcq_attempt' | 'print_paper' | 'medium_change',
      overrides?: { setNumber?: number; medium?: Medium }
    ) => {
      const payload = JSON.stringify({
        action,
        visitorId: visitorIdRef.current,
        setNumber: overrides?.setNumber ?? selectedSetRef.current,
        medium: overrides?.medium ?? mediumRef.current,
      });

      try {
        if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
          const blob = new Blob([payload], { type: 'application/json' });
          if (navigator.sendBeacon('/api/analytics/track', blob)) {
            return;
          }
        }
      } catch {
        // fallback to fetch below
      }

      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {
        // Never block UI
      });
    },
    []
  );

  // Resolve any of the 64 model sets (instant sync hit if cached/saved, lazy chunk load otherwise)
  useEffect(() => {
    const customOverride = savedPapers[selectedSetNumber];
    if (customOverride && Array.isArray(customOverride.sectionA) && customOverride.sectionA.length > 0) {
      setResolvedPaper(customOverride);
      setLoadingPaper(false);
      return;
    }

    const cached = getCachedModelPaper(selectedSetNumber);
    if (cached) {
      setResolvedPaper(cached);
      setLoadingPaper(false);
      return;
    }

    let cancelled = false;
    setLoadingPaper(true);
    loadModelPaper(selectedSetNumber)
      .then((paper) => {
        if (!cancelled) {
          setResolvedPaper(paper);
          setLoadingPaper(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadingPaper(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedSetNumber, savedPapers]);

  // Track initial page visit, prefetch Set 1 in idle time, and only fetch PDFs on Developer host
  useEffect(() => {
    if (!trackedInitialVisitRef.current) {
      trackedInitialVisitRef.current = true;
      trackEvent('page_visit', { setNumber: 33, medium: 'both' });
    }

    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleHandle: number | null = null;
    const prefetchSet1 = () => {
      loadModelPaper(1).catch(() => undefined);
    };
    if (typeof idleWin.requestIdleCallback === 'function') {
      idleHandle = idleWin.requestIdleCallback(prefetchSet1, { timeout: 1200 });
    } else {
      idleHandle = window.setTimeout(prefetchSet1, 400);
    }

    if (IS_DEVELOPER) {
      fetch('/api/pdfs')
        .then((res) => (res.ok ? res.json() : { pdfs: [] }))
        .then((data) => {
          if (Array.isArray(data?.pdfs)) {
            setPdfs(data.pdfs);
          }
        })
        .catch(() => {
          // Ignore initial network hiccup
        });
    }

    return () => {
      if (idleHandle !== null) {
        if (typeof idleWin.cancelIdleCallback === 'function') {
          idleWin.cancelIdleCallback(idleHandle);
        } else {
          window.clearTimeout(idleHandle);
        }
      }
    };
  }, [trackEvent]);

  const currentBlueprint = useMemo(
    () => getSetBlueprint(selectedSetNumber),
    [selectedSetNumber]
  );

  // Instant synchronous resolution when switching to an already-cached or saved paper
  const currentPaper: ModelPaper | null = useMemo(() => {
    const customOverride = savedPapers[selectedSetNumber];
    if (customOverride && Array.isArray(customOverride.sectionA) && customOverride.sectionA.length > 0) {
      return customOverride;
    }
    const cached = getCachedModelPaper(selectedSetNumber);
    if (cached) return cached;
    return resolvedPaper && resolvedPaper.setNumber === selectedSetNumber ? resolvedPaper : null;
  }, [savedPapers, selectedSetNumber, resolvedPaper]);

  const currentAnswers = answersMap[selectedSetNumber] ?? EMPTY_ANSWERS;
  const isExamSubmitted = Boolean(examSubmittedMap[selectedSetNumber]);

  const handleSelectTab = useCallback((tab: ActiveTab) => {
    if (tab === 'admin' && !IS_DEVELOPER) return;
    setActiveTab(tab);
  }, []);

  const handleChangeSetMode = useCallback((mode: SetMode) => {
    setSetMode(mode);
    if (mode === 'chapter' && selectedSetRef.current > 32) {
      setSelectedSetNumber(1);
    } else if (mode === 'full' && selectedSetRef.current <= 32) {
      setSelectedSetNumber(33);
    }
  }, []);

  const handleChangeMedium = useCallback(
    (nextMedium: Medium) => {
      setMedium(nextMedium);
      trackEvent('medium_change', { medium: nextMedium });
    },
    [trackEvent]
  );

  const handleSelectSet = useCallback(
    (setNumber: number) => {
      setSelectedSetNumber(setNumber);
      setSetMode(setNumber <= 32 ? 'chapter' : 'full');
      setGenerationError(null);
      trackEvent('set_open', { setNumber });
      setActiveTab((prev) => (prev === 'sets' || prev === 'admin' ? 'paper' : prev));
      window.scrollTo(0, 0);
    },
    [trackEvent]
  );

  const handleSelectMcqOption = useCallback(
    (mcqId: number, optionIndex: number) => {
      const setNum = selectedSetRef.current;
      setAnswersMap((prev) => {
        const prevSet = prev[setNum];
        if (prevSet?.[mcqId] === optionIndex) return prev;
        if (prevSet?.[mcqId] === undefined) {
          trackEvent('mcq_attempt', { setNumber: setNum });
        }
        const next = {
          ...prev,
          [setNum]: { ...(prevSet ?? {}), [mcqId]: optionIndex },
        };
        saveAnswersToStorage(next);
        return next;
      });
    },
    [trackEvent]
  );

  const handleSubmitExam = useCallback(() => {
    const setNum = selectedSetRef.current;
    setExamSubmittedMap((prev) => ({ ...prev, [setNum]: true }));
  }, []);

  const handleResetAttempts = useCallback(() => {
    const setNum = selectedSetRef.current;
    setAnswersMap((prev) => {
      const next = { ...prev };
      delete next[setNum];
      saveAnswersToStorage(next);
      return next;
    });
    setExamSubmittedMap((prev) => ({ ...prev, [setNum]: false }));
  }, []);

  const handleToggleShowAllAnswers = useCallback(() => {
    setShowAllAnswers((v) => !v);
  }, []);

  const handleToggleIncludeKeyInPrint = useCallback(() => {
    setIncludeKeyInPrint((v) => !v);
  }, []);

  const handleOpenMobileSidebar = useCallback(() => {
    setMobileSidebarOpen(true);
  }, []);

  const handleCloseMobileSidebar = useCallback(() => {
    setMobileSidebarOpen(false);
  }, []);

  const handleOpenPdfVault = useCallback(() => {
    if (IS_DEVELOPER) {
      setActiveTab('admin');
    }
  }, []);

  const handleGoToPaper = useCallback(() => {
    setActiveTab('paper');
  }, []);

  const handleUploadPdf = useCallback(
    async (file: File, pdfMedium: 'hindi' | 'english' | 'bilingual') => {
      if (!IS_DEVELOPER) return;
      setUploadingPdf(true);
      setUploadError(null);
      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('medium', pdfMedium);
        const res = await fetch('/api/pdfs/upload', {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'PDF upload failed.');
        }
        if (Array.isArray(data?.pdfs)) {
          setPdfs(data.pdfs);
        }
      } catch (err: unknown) {
        setUploadError(err instanceof Error ? err.message : 'Unable to upload PDF.');
      } finally {
        setUploadingPdf(false);
      }
    },
    []
  );

  const handleDeletePdf = useCallback(async (id: string) => {
    if (!IS_DEVELOPER) return;
    try {
      const res = await fetch(`/api/pdfs/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data?.pdfs)) {
        setPdfs(data.pdfs);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleGenerateSet = useCallback(async (targetSetNumber: number) => {
    if (!IS_DEVELOPER) return;
    const bp = getSetBlueprint(targetSetNumber);
    setSelectedSetNumber(targetSetNumber);
    setSetMode(bp.mode);
    setGenerationError(null);
    setGenerating({
      setNumber: targetSetNumber,
      stage: 'section_a_1',
      percent: 6,
      message:
        mediumRef.current === 'hi'
          ? 'अपलोड किए गए एनसीईआरटी पीडीएफ से प्रश्न-पत्र निर्माण प्रारंभ किया जा रहा है...'
          : 'Connecting to NCERT PDF engine and preparing 70-mark BSEB blueprint...',
    });

    try {
      const res = await fetch('/api/generate-set', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          setNumber: bp.setNumber,
          setCode: bp.setCode,
          mode: bp.mode,
          chapterNumber: bp.chapterNumber,
          chapterNameEn: bp.chapterName.en,
          chapterNameHi: bp.chapterName.hi,
          unitNameEn: bp.unitName.en,
          unitNameHi: bp.unitName.hi,
          focusThemeEn: bp.focusTheme.en,
          focusThemeHi: bp.focusTheme.hi,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.error || `Generation failed (HTTP ${res.status}).`);
      }

      const reader = res.body?.getReader();
      if (!reader) {
        throw new Error('Streaming response unavailable.');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const chunks = buffer.split('\n\n');
        buffer = chunks.pop() ?? '';

        for (const chunk of chunks) {
          const lines = chunk.split('\n');
          let eventName = 'message';
          let dataStr = '';
          for (const line of lines) {
            if (line.startsWith('event:')) {
              eventName = line.slice(6).trim();
            } else if (line.startsWith('data:')) {
              dataStr += line.slice(5).trim();
            }
          }
          if (!dataStr) continue;
          const payload = JSON.parse(dataStr);

          if (eventName === 'progress') {
            setGenerating(payload as GenerationProgress);
          } else if (eventName === 'complete' && payload?.paper) {
            const generatedPaper = payload.paper as ModelPaper;
            const updated = savePaperToStorage(generatedPaper);
            setSavedPapers(updated);
            setGenerating(null);
            setActiveTab('paper');
          } else if (eventName === 'error') {
            throw new Error(payload?.error || 'Generation error occurred.');
          }
        }
      }
    } catch (err: unknown) {
      setGenerating(null);
      setGenerationError(err instanceof Error ? err.message : 'Failed to generate model set.');
    }
  }, []);

  const handleGenerateCurrentSet = useCallback(() => {
    handleGenerateSet(selectedSetRef.current);
  }, [handleGenerateSet]);

  const handlePrint = useCallback(() => {
    trackEvent('print_paper', { setNumber: selectedSetRef.current });
    setActiveTab((prev) => {
      if (prev !== 'paper' && prev !== 'scheme') {
        setTimeout(() => window.print(), 120);
        return 'paper';
      }
      window.print();
      return prev;
    });
  }, [trackEvent]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        medium={medium}
        onPrint={handlePrint}
        isDeveloper={IS_DEVELOPER}
      />

      <WorkspaceToolbar
        medium={medium}
        onChangeMedium={handleChangeMedium}
        setMode={setMode}
        onChangeSetMode={handleChangeSetMode}
        practiceMode={practiceMode}
        onChangePracticeMode={setPracticeMode}
        showAllAnswers={showAllAnswers}
        onToggleShowAllAnswers={handleToggleShowAllAnswers}
        onToggleMobileSidebar={handleOpenMobileSidebar}
      />

      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        {(activeTab === 'paper' || activeTab === 'scheme') && (
          <SetSidebar
            medium={medium}
            setMode={setMode}
            onChangeSetMode={handleChangeSetMode}
            selectedSetNumber={selectedSetNumber}
            onSelectSet={handleSelectSet}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={handleCloseMobileSidebar}
          />
        )}

        <main className="flex-1 min-w-0">
          {activeTab === 'paper' && (
            <QuestionPaperView
              medium={medium}
              blueprint={currentBlueprint}
              paper={currentPaper}
              loadingPaper={loadingPaper}
              practiceMode={practiceMode}
              selectedAnswers={currentAnswers}
              examSubmitted={isExamSubmitted}
              onSelectMcqOption={handleSelectMcqOption}
              onSubmitExam={handleSubmitExam}
              onResetAttempts={handleResetAttempts}
              showAllAnswers={showAllAnswers}
              includeKeyInPrint={includeKeyInPrint}
              onToggleIncludeKeyInPrint={handleToggleIncludeKeyInPrint}
              pdfCount={pdfs.length}
              generating={generating}
              generationError={generationError}
              onGenerateCurrentSet={handleGenerateCurrentSet}
              onOpenPdfVault={handleOpenPdfVault}
              isDeveloper={IS_DEVELOPER}
            />
          )}

          {activeTab === 'scheme' && (
            <Suspense fallback={<LazyFallback />}>
              <MarkingSchemeView
                medium={medium}
                paper={currentPaper}
                onPrint={handlePrint}
                onGoToPaper={handleGoToPaper}
              />
            </Suspense>
          )}

          {activeTab === 'sets' && (
            <Suspense fallback={<LazyFallback />}>
              <CatalogGridView
                medium={medium}
                setMode={setMode}
                onChangeSetMode={handleChangeSetMode}
                onOpenSet={handleSelectSet}
                onGenerateSet={handleGenerateSet}
                generating={generating}
                pdfCount={pdfs.length}
                isDeveloper={IS_DEVELOPER}
              />
            </Suspense>
          )}

          {IS_DEVELOPER && activeTab === 'admin' && (
            <Suspense fallback={<LazyFallback />}>
              <AdminPanelView
                medium={medium}
                pdfs={pdfs}
                uploadingPdf={uploadingPdf}
                uploadError={uploadError}
                onUploadPdf={handleUploadPdf}
                onDeletePdf={handleDeletePdf}
                selectedSetNumber={selectedSetNumber}
                onSelectSetNumber={setSelectedSetNumber}
                onGenerateSet={handleGenerateSet}
                generating={generating}
                generationError={generationError}
                onOpenSet={handleSelectSet}
              />
            </Suspense>
          )}
        </main>
      </div>
    </div>
  );
}

import type { ModelPaper } from '../types/bseb';

const STORAGE_KEY_PAPERS = 'bseb_bio12_generated_papers_v1';
const STORAGE_KEY_ANSWERS = 'bseb_bio12_mcq_answers_v1';

export type SavedPapersMap = Record<number, ModelPaper>;
export type SavedAnswersMap = Record<number, Record<number, number>>; // setNumber -> { mcqId: optionIndex }

export function loadSavedPapers(): SavedPapersMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PAPERS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function savePaperToStorage(paper: ModelPaper): SavedPapersMap {
  const existing = loadSavedPapers();
  const updated: SavedPapersMap = {
    ...existing,
    [paper.setNumber]: paper,
  };
  try {
    localStorage.setItem(STORAGE_KEY_PAPERS, JSON.stringify(updated));
  } catch {
    // Handle storage quota gracefully if many sets are stored
  }
  return updated;
}

export function deleteSavedPaper(setNumber: number): SavedPapersMap {
  const existing = loadSavedPapers();
  const updated = { ...existing };
  delete updated[setNumber];
  try {
    localStorage.setItem(STORAGE_KEY_PAPERS, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function loadSavedAnswers(): SavedAnswersMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ANSWERS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

let answersSaveTimer: number | null = null;

export function saveAnswersToStorage(answers: SavedAnswersMap): void {
  if (typeof window === 'undefined') return;
  if (answersSaveTimer !== null) {
    window.clearTimeout(answersSaveTimer);
  }
  answersSaveTimer = window.setTimeout(() => {
    answersSaveTimer = null;
    try {
      localStorage.setItem(STORAGE_KEY_ANSWERS, JSON.stringify(answers));
    } catch {
      // ignore
    }
  }, 250);
}

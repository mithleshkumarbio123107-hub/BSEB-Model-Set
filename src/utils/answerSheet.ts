import type { Medium, ModelPaper } from '../types/bseb';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBilingualText(
  text: { en: string; hi: string },
  medium: Medium,
  secondaryClass = 'hi-sub'
): string {
  if (medium === 'hi') {
    return `<span class="hi">${escapeHtml(text.hi)}</span>`;
  }
  if (medium === 'en') {
    return `<span>${escapeHtml(text.en)}</span>`;
  }
  const same = text.en.trim().toLowerCase() === text.hi.trim().toLowerCase();
  if (same) {
    return `<span>${escapeHtml(text.en)}</span>`;
  }
  return `<span>${escapeHtml(text.en)}</span><div class="${secondaryClass}">${escapeHtml(text.hi)}</div>`;
}

export interface DownloadAnswerSheetOptions {
  paper: ModelPaper;
  selectedAnswers: Record<number, number>;
  medium: Medium;
}

/**
 * Generates and downloads a self-contained, print-ready A4 BSEB Student Answer Sheet (.html)
 * listing Q.1-Q.70 with:
 *  - Question Number
 *  - Student Selected Option
 *  - Official Correct Option
 *  - Result Status (Correct / Wrong / Skipped)
 *  - Full NCERT Answer Description / Explanation inline for EVERY wrong answer selected
 */
export function downloadStudentAnswerSheet({
  paper,
  selectedAnswers,
  medium,
}: DownloadAnswerSheetOptions): void {
  const isHi = medium === 'hi';
  const isBoth = medium === 'both';

  let attemptedCount = 0;
  let correctCount = 0;
  let wrongCount = 0;
  const wrongQuestionNumbers: number[] = [];

  for (const q of paper.sectionA) {
    const userIdx = selectedAnswers[q.id];
    if (userIdx !== undefined) {
      attemptedCount++;
      if (userIdx === q.correctIndex) {
        correctCount++;
      } else {
        wrongCount++;
        wrongQuestionNumbers.push(q.id);
      }
    }
  }

  const skippedCount = paper.sectionA.length - attemptedCount;
  const bsebScore = Math.min(correctCount, 35);
  const generatedAt = new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const rowsHtml = paper.sectionA
    .map((q) => {
      const userIdx = selectedAnswers[q.id];
      const isAttempted = userIdx !== undefined;
      const isCorrect = isAttempted && userIdx === q.correctIndex;
      const isWrong = isAttempted && userIdx !== q.correctIndex;

      const correctOpt = q.options[q.correctIndex];
      const correctLetter = OPTION_LETTERS[q.correctIndex] ?? 'A';
      const correctCell = `<div class="opt-cell"><span class="opt-letter opt-correct">(${correctLetter})</span><div class="opt-text">${formatBilingualText(correctOpt, medium)}</div></div>`;

      let studentCell: string;
      if (!isAttempted) {
        studentCell = `<span class="muted">${
          isBoth ? '— Not Attempted / अनुत्तरित' : isHi ? '— अनुत्तरित' : '— Not Attempted'
        }</span>`;
      } else {
        const chosenOpt = q.options[userIdx];
        const chosenLetter = OPTION_LETTERS[userIdx] ?? '?';
        studentCell = `<div class="opt-cell"><span class="opt-letter ${
          isCorrect ? 'opt-correct' : 'opt-wrong'
        }">(${chosenLetter})</span><div class="opt-text">${formatBilingualText(chosenOpt, medium)}</div></div>`;
      }

      const statusCell = isCorrect
        ? `<span class="status status-correct">${
            isBoth ? '✓ Correct / सही' : isHi ? '✓ सही' : '✓ Correct'
          }</span>`
        : isWrong
        ? `<span class="status status-wrong">${
            isBoth ? '✗ Wrong / गलत' : isHi ? '✗ गलत' : '✗ Wrong'
          }</span>`
        : `<span class="status status-skip">${
            isBoth ? '— Skipped / छोड़ा गया' : isHi ? '— छोड़ा गया' : '— Skipped'
          }</span>`;

      const rowClass = isWrong ? 'row-wrong' : isCorrect ? 'row-correct' : '';

      const baseRow = `<tr class="${rowClass}">
        <td class="q-num">${q.id}.</td>
        <td>${studentCell}</td>
        <td>${correctCell}</td>
        <td class="status-col">${statusCell}</td>
      </tr>`;

      if (!isWrong) {
        return baseRow;
      }

      // Detailed Answer Description / Explanation specifically for every wrongly selected answer
      const wrongDetailRow = `<tr class="wrong-desc-row">
        <td colspan="4">
          <div class="wrong-desc-box">
            <div class="wrong-q-title">
              <strong>${isBoth ? `Q.${q.id} / प्रश्न ${q.id}:` : isHi ? `प्रश्न ${q.id}:` : `Q.${q.id}:`}</strong>
              <div class="wrong-q-text">${formatBilingualText(q.question, medium)}</div>
            </div>
            <div class="wrong-exp">
              <div class="exp-label">${
                isBoth
                  ? 'Answer Description / सही उत्तर की व्याख्या (NCERT):'
                  : isHi
                  ? 'सही उत्तर की व्याख्या (NCERT):'
                  : 'Answer Description (NCERT Explanation):'
              }</div>
              <div class="exp-body">${formatBilingualText(q.explanation, medium)}</div>
            </div>
          </div>
        </td>
      </tr>`;

      return baseRow + wrongDetailRow;
    })
    .join('\n');

  const wrongListBanner =
    wrongCount > 0
      ? `<div class="wrong-summary">
          <strong>${
            isBoth
              ? 'Wrongly Selected Questions (with Description below) / गलत चुने गए प्रश्न :'
              : isHi
              ? 'गलत चुने गए प्रश्न (नीचे व्याख्या सहित) :'
              : 'Wrongly Selected Questions (Descriptions included below):'
          }</strong>
          <span class="mono">${wrongQuestionNumbers.map((n) => `Q.${n}`).join(', ')}</span>
        </div>`
      : '';

  const html = `<!doctype html>
<html lang="${isHi ? 'hi' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BSEB Class 12 Biology — Model Set ${paper.setNumber} Student Answer Sheet</title>
  <style>
    :root {
      --navy: #0F172A;
      --emerald: #059669;
      --emerald-soft: #ECFDF5;
      --red: #B91C1C;
      --red-soft: #FEF2F2;
      --slate: #475569;
      --border: #CBD5E1;
      --bg: #F8FAFC;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 20px 14px 40px;
      background: var(--bg);
      color: var(--navy);
      font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', system-ui, -apple-system, 'Segoe UI', sans-serif;
      font-size: 13.5px;
      line-height: 1.5;
    }
    .sheet {
      max-width: 960px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px 28px;
    }
    .action-bar {
      max-width: 960px;
      margin: 0 auto 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .action-hint { font-size: 12px; color: var(--slate); }
    .print-btn {
      background: var(--emerald);
      color: #FFFFFF;
      border: none;
      border-radius: 8px;
      padding: 9px 16px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .print-btn:hover { background: #047857; }
    header {
      border-bottom: 2px solid var(--navy);
      padding-bottom: 14px;
      margin-bottom: 16px;
    }
    .meta-row {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 11.5px;
      color: var(--slate);
      font-variant-numeric: tabular-nums;
      margin-bottom: 8px;
    }
    .title-block { text-align: center; }
    .board-name { font-size: 17px; font-weight: 700; letter-spacing: -0.01em; }
    .sub-title { font-size: 13.5px; font-weight: 600; color: #334155; margin-top: 2px; }
    .set-title { font-size: 14.5px; font-weight: 700; color: var(--navy); margin-top: 4px; }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 10px;
      margin-bottom: 14px;
    }
    .kpi {
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 10px 12px;
      background: #F8FAFC;
    }
    .kpi-label { font-size: 11px; color: var(--slate); }
    .kpi-val {
      font-size: 18px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      margin-top: 2px;
    }
    .val-green { color: var(--emerald); }
    .val-red { color: var(--red); }
    .wrong-summary {
      padding: 10px 14px;
      border: 1px solid #FECACA;
      background: var(--red-soft);
      border-radius: 8px;
      font-size: 12.5px;
      color: #7F1D1D;
      margin-bottom: 16px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-variant-numeric: tabular-nums; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12.8px;
    }
    thead th {
      background: var(--navy);
      color: #FFFFFF;
      text-align: left;
      padding: 9px 10px;
      font-weight: 600;
      font-size: 12px;
    }
    tbody td {
      padding: 9px 10px;
      border-bottom: 1px solid #E2E8F0;
      vertical-align: top;
    }
    .q-num {
      width: 56px;
      font-weight: 700;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-variant-numeric: tabular-nums;
      color: var(--navy);
    }
    .status-col { width: 130px; white-space: nowrap; }
    .opt-cell { display: flex; align-items: flex-start; gap: 6px; }
    .opt-letter {
      font-weight: 700;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      flex-shrink: 0;
    }
    .opt-correct { color: var(--emerald); }
    .opt-wrong { color: var(--red); }
    .hi, .hi-sub { font-family: 'Noto Sans Devanagari', system-ui, sans-serif; }
    .hi-sub { font-size: 12px; color: #475569; margin-top: 2px; }
    .muted { color: #94A3B8; font-size: 12px; }
    .status { font-weight: 700; font-size: 12px; }
    .status-correct { color: var(--emerald); }
    .status-wrong { color: var(--red); }
    .status-skip { color: #64748B; font-weight: 500; }
    tr.row-wrong td { background: #FFF7F7; }
    tr.row-correct td { background: #F7FDF9; }
    tr.wrong-desc-row td {
      padding: 0 10px 12px;
      background: #FFF7F7;
      border-bottom: 1px solid #FECACA;
    }
    .wrong-desc-box {
      background: #FFFFFF;
      border: 1px solid #FCA5A5;
      border-radius: 8px;
      padding: 10px 13px;
      font-size: 12.5px;
    }
    .wrong-q-title {
      display: flex;
      gap: 6px;
      align-items: flex-start;
      color: var(--navy);
      padding-bottom: 7px;
      border-bottom: 1px dashed #E2E8F0;
    }
    .wrong-exp { margin-top: 7px; }
    .exp-label {
      font-size: 11.5px;
      font-weight: 700;
      color: var(--emerald);
      margin-bottom: 3px;
    }
    .exp-body { color: #1E293B; }
    footer {
      margin-top: 20px;
      padding-top: 10px;
      border-top: 1px solid #E2E8F0;
      font-size: 11.5px;
      color: var(--slate);
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    @media (max-width: 680px) {
      .sheet { padding: 14px; }
      .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      thead th, tbody td { padding: 7px 6px; font-size: 12px; }
      .status-col { width: auto; white-space: normal; }
    }
    @media print {
      @page { size: A4 portrait; margin: 11mm 12mm; }
      body { background: #FFFFFF; padding: 0; font-size: 10pt; }
      .no-print { display: none !important; }
      .sheet { border: none; border-radius: 0; padding: 0; max-width: 100%; }
      tr { break-inside: avoid; page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="action-bar no-print">
    <span class="action-hint">
      ${
        isBoth
          ? 'BSEB Student OMR Answer Sheet · Click Print to save as PDF / पीडीएफ सेव करने के लिए प्रिंट दबाएँ'
          : isHi
          ? 'बीएसईबी छात्र उत्तर पत्रक · पीडीएफ के रूप में सेव करने के लिए प्रिंट बटन दबाएँ'
          : 'BSEB Student OMR Answer Sheet · Click Print to save as PDF'
      }
    </span>
    <button type="button" class="print-btn" onclick="window.print()">
      ${isHi ? 'प्रिंट / पीडीएफ सेव करें' : 'Print / Save as PDF'}
    </button>
  </div>

  <div class="sheet">
    <header>
      <div class="meta-row">
        <span>Subject Code / विषय कोड: 119 (I.Sc.)</span>
        <span class="mono"><strong>${escapeHtml(paper.setCode)}</strong></span>
        <span>Date: ${escapeHtml(generatedAt)}</span>
      </div>
      <div class="title-block">
        <div class="board-name">
          ${
            isBoth
              ? 'BIHAR SCHOOL EXAMINATION BOARD, PATNA · बिहार विद्यालय परीक्षा समिति, पटना'
              : isHi
              ? 'बिहार विद्यालय परीक्षा समिति, पटना'
              : 'BIHAR SCHOOL EXAMINATION BOARD, PATNA'
          }
        </div>
        <div class="sub-title">
          ${
            isBoth
              ? 'Class 12 Biology — Student OMR Answer Sheet & Wrong Answer Explanation / छात्र उत्तर पत्रक'
              : isHi
              ? 'कक्षा 12 जीव विज्ञान — छात्र ओएमआर उत्तर पत्रक एवं गलत उत्तर विवरण'
              : 'Class 12 Biology — Student OMR Answer Sheet & Wrong Answer Descriptions'
          }
        </div>
        <div class="set-title">
          ${
            isBoth
              ? `${escapeHtml(paper.title.en)} · ${escapeHtml(paper.title.hi)}`
              : isHi
              ? escapeHtml(paper.title.hi)
              : escapeHtml(paper.title.en)
          }
        </div>
      </div>
    </header>

    <div class="kpi-grid">
      <div class="kpi">
        <div class="kpi-label">${isBoth ? 'Attempted / हल किए' : isHi ? 'हल किए गए' : 'Attempted'}</div>
        <div class="kpi-val">${attemptedCount} / 70</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">${isBoth ? 'Correct / सही' : isHi ? 'सही उत्तर' : 'Correct'}</div>
        <div class="kpi-val val-green">${correctCount}</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">${isBoth ? 'Wrong / गलत' : isHi ? 'गलत उत्तर' : 'Wrong'}</div>
        <div class="kpi-val val-red">${wrongCount}</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">${isBoth ? 'Skipped / छोड़े गए' : isHi ? 'छोड़े गए' : 'Skipped'}</div>
        <div class="kpi-val">${skippedCount}</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">${isBoth ? 'BSEB Score (Max 35)' : isHi ? 'बीएसईबी अंक (35)' : 'BSEB Score (Max 35)'}</div>
        <div class="kpi-val val-green">${bsebScore} / 35</div>
      </div>
    </div>

    ${wrongListBanner}

    <table>
      <thead>
        <tr>
          <th>${isBoth ? 'Q.No. / प्र.सं.' : isHi ? 'प्र. सं.' : 'Q. No.'}</th>
          <th>${isBoth ? 'Student Selected Option / छात्र का उत्तर' : isHi ? 'छात्र द्वारा चुना विकल्प' : 'Student Selected Option'}</th>
          <th>${isBoth ? 'Correct Option / सही उत्तर' : isHi ? 'सही विकल्प' : 'Correct Option'}</th>
          <th>${isBoth ? 'Status / स्थिति' : isHi ? 'स्थिति' : 'Status'}</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <footer>
      <span>${escapeHtml(isHi ? paper.sourceLabel.hi : paper.sourceLabel.en)}</span>
      <span>BSEB Rule: Best 35 of 70 MCQs evaluated (35 × 1 = 35 Marks)</span>
    </footer>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `BSEB-Biology-Set-${paper.setNumber}-Answer-Sheet.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

import { Printer } from 'lucide-react';
import type { Medium, ModelPaper } from '../types/bseb';

interface MarkingSchemeViewProps {
  medium: Medium;
  paper: ModelPaper | null;
  onPrint: () => void;
  onGoToPaper: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function MarkingSchemeView({
  medium,
  paper,
  onPrint,
  onGoToPaper,
}: MarkingSchemeViewProps) {
  const isHi = medium === 'hi';
  const isBoth = medium === 'both';

  if (!paper) {
    return (
      <div className="max-w-[920px] mx-auto py-10 px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <h1 className="text-lg font-bold text-[#0F172A]">
            {isHi ? 'इस सेट की अंक योजना अभी जनरेट नहीं हुई है' : 'No Marking Scheme Generated Yet for This Set'}
          </h1>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {isHi
              ? 'कृपया पहले इस सेट को अपने एनसीईआरटी पीडीएफ से जनरेट करें, अथवा पूर्व-संकलित सेट 1 या सेट 33 चुनें।'
              : 'Generate this set from your uploaded NCERT PDFs first, or switch to pre-loaded Set 1 or Set 33 to inspect the complete bilingual marking scheme.'}
          </p>
          <button
            type="button"
            onClick={onGoToPaper}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg cursor-pointer"
          >
            {isHi ? 'प्रश्न-पत्र पृष्ठ पर जाएँ' : 'Go to Question Paper'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-[940px] mx-auto py-6 px-4 sm:px-6 ${isHi || isBoth ? 'font-hindi leading-[1.68]' : ''}`}>
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A]">
            {isBoth
              ? 'Official Marking Scheme & Answer Key / आधिकारिक अंक योजना एवं उत्तर कुंजी'
              : isHi
              ? 'आधिकारिक अंक योजना एवं उत्तर कुंजी'
              : 'Official Marking Scheme & Answer Key'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {paper.setCode} · {isBoth ? `${paper.title.en} | ${paper.title.hi}` : isHi ? paper.title.hi : paper.title.en}
          </p>
        </div>
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{isHi ? 'अंक योजना प्रिंट करें' : 'Print Marking Scheme'}</span>
        </button>
      </div>

      <div className="print-paper-sheet bg-white border border-slate-200 rounded-xl p-6 sm:p-9 space-y-8">
        {/* OMR Answer Key Grid */}
        <section>
          <h2 className="text-base font-bold text-[#0F172A] pb-2 border-b border-slate-200 mb-4">
            {isBoth
              ? 'Section A : Objective Answer Key / खण्ड - अ : वस्तुनिष्ठ उत्तर कुंजी (1–70 · Attempt 35 = 35 Marks)'
              : isHi
              ? 'खण्ड - अ : वस्तुनिष्ठ प्रश्न उत्तर कुंजी (1–70 · कोई 35 हल करें = 35 अंक)'
              : 'Section A : Objective Answer Key (Q.1–70 · Attempt any 35 = 35 Marks)'}
          </h2>
          <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2 font-mono-tabular text-xs">
            {paper.sectionA.map((q) => (
              <div
                key={q.id}
                className="flex items-center justify-between px-2.5 py-1.5 bg-[#F8FAFC] border border-slate-200 rounded"
              >
                <span className="text-slate-500">{q.id}.</span>
                <span className="font-bold text-[#059669]">{LETTERS[q.correctIndex]}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section B Point-wise Rubric */}
        <section className="print-section-break">
          <h2 className="text-base font-bold text-[#0F172A] pb-2 border-b border-slate-200 mb-4">
            {isBoth
              ? 'Section B : Short Answer Marking Scheme / खण्ड - ब : लघु उत्तरीय अंक योजना (10 × 2 = 20 Marks)'
              : isHi
              ? 'खण्ड - ब : लघु उत्तरीय प्रश्न अंक योजना (प्रत्येक 2 अंक · कोई 10 हल करें = 20 अंक)'
              : 'Section B : Short Answer Marking Scheme (2 Marks Each · Attempt any 10 = 20 Marks)'}
          </h2>
          <div className="space-y-4">
            {paper.sectionB.map((q) => (
              <div key={q.id} className="print-question-block pb-3.5 border-b border-slate-100 last:border-b-0">
                <div className="text-sm font-semibold text-[#0F172A] space-y-0.5">
                  <div>
                    <span className="font-mono-tabular mr-2">Q.{q.id}</span>
                    {isHi ? q.question.hi : q.question.en}
                  </div>
                  {isBoth && (
                    <div className="pl-8 font-hindi font-medium text-slate-700">
                      {q.question.hi}
                    </div>
                  )}
                </div>
                <ul className="mt-2 pl-5 list-disc text-xs sm:text-sm text-slate-700 space-y-1.5">
                  {q.markingPoints.map((pt, idx) => (
                    <li key={idx}>
                      <span>{isHi ? pt.hi : pt.en}</span>{' '}
                      <span className="font-mono-tabular text-[11px] font-semibold text-[#059669]">
                        [1]
                      </span>
                      {isBoth && (
                        <div className="font-hindi text-slate-600 mt-0.5">{pt.hi}</div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Section C Point-wise Rubric */}
        <section className="print-section-break">
          <h2 className="text-base font-bold text-[#0F172A] pb-2 border-b border-slate-200 mb-4">
            {isBoth
              ? 'Section C : Long Answer Marking Scheme / खण्ड - स : दीर्घ उत्तरीय अंक योजना (3 × 5 = 15 Marks)'
              : isHi
              ? 'खण्ड - स : दीर्घ उत्तरीय प्रश्न अंक योजना (प्रत्येक 5 अंक · कोई 3 हल करें = 15 अंक)'
              : 'Section C : Long Answer Marking Scheme (5 Marks Each · Attempt any 3 = 15 Marks)'}
          </h2>
          <div className="space-y-5">
            {paper.sectionC.map((q) => (
              <div key={q.id} className="print-question-block pb-4 border-b border-slate-100 last:border-b-0">
                <div className="text-sm font-semibold text-[#0F172A] space-y-0.5">
                  <div>
                    <span className="font-mono-tabular mr-2">Q.{q.id}</span>
                    {isHi ? q.question.hi : q.question.en}
                  </div>
                  {isBoth && (
                    <div className="pl-9 font-hindi font-medium text-slate-700">
                      {q.question.hi}
                    </div>
                  )}
                </div>
                <ol className="mt-2 pl-5 list-decimal text-xs sm:text-sm text-slate-700 space-y-1.5">
                  {q.markingPoints.map((pt, idx) => (
                    <li key={idx}>
                      <span>{isHi ? pt.hi : pt.en}</span>{' '}
                      <span className="font-mono-tabular text-[11px] font-semibold text-[#059669]">
                        [1]
                      </span>
                      {isBoth && (
                        <div className="font-hindi text-slate-600 mt-0.5">{pt.hi}</div>
                      )}
                    </li>
                  ))}
                </ol>
                {q.diagramNote && (
                  <div className="mt-2 text-xs text-slate-600 space-y-0.5">
                    <p>
                      <strong className="text-[#0F172A]">
                        {isHi ? 'आरेख : ' : 'Diagram: '}
                      </strong>
                      {isHi ? q.diagramNote.hi : q.diagramNote.en}
                    </p>
                    {isBoth && (
                      <p className="font-hindi text-slate-600">
                        <strong className="text-[#0F172A]">आरेख : </strong>
                        {q.diagramNote.hi}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { ALL_64_SETS } from '../data/curriculum';
import type { GenerationProgress, Medium, UploadedPdf } from '../types/bseb';

interface PdfVaultPanelProps {
  medium: Medium;
  pdfs: UploadedPdf[];
  uploading: boolean;
  uploadError: string | null;
  onUploadPdf: (file: File, pdfMedium: 'hindi' | 'english' | 'bilingual') => Promise<void>;
  onDeletePdf: (id: string) => Promise<void>;
  selectedSetNumber: number;
  onSelectSetNumber: (setNumber: number) => void;
  onGenerateSet: (setNumber: number) => void;
  generating: GenerationProgress | null;
  generationError: string | null;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function PdfVaultPanel({
  medium,
  pdfs,
  uploading,
  uploadError,
  onUploadPdf,
  onDeletePdf,
  selectedSetNumber,
  onSelectSetNumber,
  onGenerateSet,
  generating,
  generationError,
}: PdfVaultPanelProps) {
  const isHi = medium === 'hi';
  const [pdfMedium, setPdfMedium] = useState<'hindi' | 'english' | 'bilingual'>('hindi');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      await onUploadPdf(file, pdfMedium);
    }
    e.target.value = '';
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDeletePdf(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className={`max-w-[960px] mx-auto py-6 px-4 sm:px-6 space-y-6 ${isHi ? 'font-hindi' : ''}`}>
      {/* Upload Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
            {isHi
              ? 'एनसीईआरटी कक्षा 12 जीव विज्ञान पीडीएफ स्रोत'
              : 'NCERT Class 12 Biology PDF Sources'}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {isHi
              ? 'अपने आधिकारिक हिंदी एवं अंग्रेज़ी एनसीईआरटी कक्षा 12 जीव विज्ञान पीडीएफ (संपूर्ण पुस्तक या अध्याय-वार पीडीएफ) यहाँ अपलोड करें। सभी 64 मॉडल सेट कड़ाई से केवल आपके अपलोड किए गए पीडीएफ के तथ्यों व शब्दावली से ही निर्मित किए जाएँगे।'
              : 'Upload your official Hindi and English NCERT Class 12 Biology PDFs (complete textbook or chapter-wise PDFs). All 64 BSEB Model Sets will be generated strictly from the uploaded textbook content with authentic bilingual terminology.'}
          </p>
        </div>

        {/* Medium tag selector for incoming PDF */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <span className="text-xs font-semibold text-slate-700">
            {isHi ? 'अपलोड किए जाने वाले पीडीएफ का माध्यम :' : 'PDF Textbook Medium:'}
          </span>
          <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
            {(
              [
                { id: 'hindi', en: 'Hindi NCERT PDF', hi: 'हिन्दी एनसीईआरटी' },
                { id: 'english', en: 'English NCERT PDF', hi: 'अंग्रेज़ी एनसीईआरटी' },
                { id: 'bilingual', en: 'Bilingual / Combined', hi: 'द्विभाषी / संयुक्त' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPdfMedium(opt.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  pdfMedium === opt.id
                    ? 'bg-[#0F172A] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isHi ? opt.hi : opt.en}
              </button>
            ))}
          </div>
        </div>

        {/* Upload Dropzone */}
        <div className="border-2 border-dashed border-slate-300 hover:border-[#059669] rounded-xl p-7 text-center bg-[#F8FAFC] transition-colors">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
          <Upload className="w-8 h-8 text-[#059669] mx-auto mb-3" />
          <div className="text-sm font-semibold text-[#0F172A]">
            {uploading
              ? isHi
                ? 'एनसीईआरटी पीडीएफ अपलोड और संसाधित हो रहा है...'
                : 'Uploading & indexing NCERT PDF...'
              : isHi
              ? 'हिन्दी या अंग्रेज़ी एनसीईआरटी जीव विज्ञान पीडीएफ चुनें'
              : 'Select Hindi or English NCERT Biology PDF(s)'}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {isHi
              ? 'अधिकतम 55 MB प्रति पीडीएफ · आप एक से अधिक अध्याय पीडीएफ अपलोड कर सकते हैं'
              : 'Up to 55 MB per PDF · You can attach both Hindi and English PDFs together'}
          </p>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>
              {uploading
                ? isHi
                  ? 'प्रतीक्षा करें...'
                  : 'Uploading...'
                : isHi
                ? 'पीडीएफ फ़ाइल चुनें'
                : 'Choose PDF File(s)'}
            </span>
          </button>
        </div>

        {uploadError && (
          <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{uploadError}</span>
          </div>
        )}

        {/* Uploaded Files List */}
        <div className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>
              {isHi
                ? `सक्रिय अपलोड किए गए पीडीएफ (${pdfs.length})`
                : `Active Uploaded PDF Sources (${pdfs.length})`}
            </span>
          </div>

          {pdfs.length === 0 ? (
            <div className="p-4 rounded-lg border border-slate-200 text-xs text-slate-500 bg-white">
              {isHi
                ? 'अभी कोई एनसीईआरटी पीडीएफ अपलोड नहीं है। ऊपर से अपनी हिंदी और अंग्रेज़ी कक्षा 12 जीव विज्ञान एनसीईआरटी पीडीएफ जोड़ें।'
                : 'No NCERT Biology PDFs uploaded yet. Upload your Hindi and/or English NCERT Class 12 Biology textbook PDF(s) above to enable strict source-grounded generation.'}
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
              {pdfs.map((pdf) => (
                <div
                  key={pdf.id}
                  className="p-3.5 bg-white flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-5 h-5 text-[#059669] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0F172A] truncate">
                        {pdf.originalName}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        {pdf.medium === 'hindi'
                          ? isHi
                            ? 'हिन्दी माध्यम'
                            : 'Hindi Medium'
                          : pdf.medium === 'english'
                          ? isHi
                            ? 'अंग्रेज़ी माध्यम'
                            : 'English Medium'
                          : isHi
                          ? 'द्विभाषी'
                          : 'Bilingual'}{' '}
                        · {formatBytes(pdf.sizeBytes)} ·{' '}
                        <span className="text-[#059669] font-medium">
                          {isHi ? 'सक्रिय' : 'Ready'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={deletingId === pdf.id}
                    onClick={() => handleDelete(pdf.id)}
                    aria-label={`Remove ${pdf.originalName}`}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                  >
                    {deletingId === pdf.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Direct Set Generator Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A]">
            {isHi ? 'किसी भी सेट (1–64) को जनरेट करें' : 'Generate Any Model Set (1–64)'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {isHi
              ? 'कोई भी अध्याय-वार (1–32) या संपूर्ण पाठ्यक्रम (33–64) सेट चुनें और पूर्ण 70-अंक द्विभाषी बोर्ड प्रश्न-पत्र (70 MCQ + 20 लघु + 6 दीर्घ + अंक योजना) तैयार करें।'
              : 'Pick any Chapter-Wise (1–32) or Full Syllabus (33–64) set below to generate a complete 70-mark bilingual BSEB board paper (70 MCQs + 20 Short + 6 Long + Official Marking Scheme).'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <select
            value={selectedSetNumber}
            onChange={(e) => onSelectSetNumber(Number(e.target.value))}
            className="flex-1 px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] focus:outline-none focus:border-[#059669]"
          >
            <optgroup label={isHi ? 'अध्याय-वार सेट (1–32)' : 'Chapter-Wise Sets (1–32)'}>
              {ALL_64_SETS.filter((s) => s.mode === 'chapter').map((s) => (
                <option key={s.setNumber} value={s.setNumber}>
                  Set {s.setNumber} ({s.setCode}) — {isHi ? s.chapterName.hi : s.chapterName.en}
                </option>
              ))}
            </optgroup>
            <optgroup label={isHi ? 'संपूर्ण पाठ्यक्रम सेट (33–64)' : 'Full Syllabus Sets (33–64)'}>
              {ALL_64_SETS.filter((s) => s.mode === 'full').map((s) => (
                <option key={s.setNumber} value={s.setNumber}>
                  Set {s.setNumber} ({s.setCode}) — {isHi ? s.chapterName.hi : s.chapterName.en}
                </option>
              ))}
            </optgroup>
          </select>

          <button
            type="button"
            disabled={pdfs.length === 0 || Boolean(generating)}
            onClick={() => onGenerateSet(selectedSetNumber)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {generating ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#34D399]" />
            ) : (
              <Sparkles className="w-4 h-4 text-[#34D399]" />
            )}
            <span>
              {generating
                ? `${generating.percent}%`
                : isHi
                ? `सेट ${selectedSetNumber} जनरेट करें`
                : `Generate Set ${selectedSetNumber}`}
            </span>
          </button>
        </div>

        {generating && (
          <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
              <span className="inline-flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#059669]" />
                {generating.message}
              </span>
              <span className="font-mono-tabular text-[#059669]">{generating.percent}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#059669] transition-all duration-500"
                style={{ width: `${generating.percent}%` }}
              />
            </div>
          </div>
        )}

        {generationError && (
          <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{generationError}</span>
          </div>
        )}

        {pdfs.length > 0 && !generating && (
          <div className="flex items-center gap-2 text-xs text-[#059669] font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {isHi
                ? 'जनरेट किए गए सभी सेट स्वतः ब्राउज़र में सहेजे जाते हैं और हिंदी/अंग्रेज़ी में तुरंत स्विच किए जा सकते हैं।'
                : 'Every generated set is saved automatically in your browser and supports instant Hindi/English medium switching & A4 printing.'}
            </span>
          </div>
        )}
      </section>
    </div>
  );
}

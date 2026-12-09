import { useEffect, useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Monitor,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Tablet,
  Trash2,
  Users,
} from 'lucide-react';
import { getSetBlueprint } from '../data/curriculum';
import { PdfVaultPanel } from './PdfVaultPanel';
import type {
  AnalyticsActivityItem,
  AnalyticsSummary,
  GenerationProgress,
  Medium,
  UploadedPdf,
} from '../types/bseb';

interface AdminPanelViewProps {
  medium: Medium;
  pdfs: UploadedPdf[];
  uploadingPdf: boolean;
  uploadError: string | null;
  onUploadPdf: (file: File, pdfMedium: 'hindi' | 'english' | 'bilingual') => Promise<void>;
  onDeletePdf: (id: string) => Promise<void>;
  selectedSetNumber: number;
  onSelectSetNumber: (setNumber: number) => void;
  onGenerateSet: (setNumber: number) => void;
  generating: GenerationProgress | null;
  generationError: string | null;
  onOpenSet: (setNumber: number) => void;
}

type AdminSection = 'analytics' | 'generator';

function formatRelativeTime(iso: string, isHi: boolean): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return isHi ? 'अभी-अभी' : 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return isHi ? `${diffMin} मिनट पहले` : `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return isHi ? `${diffHr} घंटे पहले` : `${diffHr}h ago`;
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
}

function actionLabel(action: AnalyticsActivityItem['action'], isHi: boolean): string {
  switch (action) {
    case 'page_visit':
      return isHi ? 'पेज विज़िट' : 'Page Visit';
    case 'set_open':
      return isHi ? 'सेट खोला' : 'Opened Set';
    case 'mcq_attempt':
      return isHi ? 'MCQ हल किया' : 'MCQ Attempt';
    case 'print_paper':
      return isHi ? 'प्रिंट / पीडीएफ' : 'Print / PDF';
    case 'medium_change':
      return isHi ? 'माध्यम बदला' : 'Medium Switch';
  }
}

export function AdminPanelView({
  medium,
  pdfs,
  uploadingPdf,
  uploadError,
  onUploadPdf,
  onDeletePdf,
  selectedSetNumber,
  onSelectSetNumber,
  onGenerateSet,
  generating,
  generationError,
  onOpenSet,
}: AdminPanelViewProps) {
  const isHi = medium === 'hi';
  const [adminSection, setAdminSection] = useState<AdminSection>('analytics');
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [actionFilter, setActionFilter] = useState<'all' | AnalyticsActivityItem['action']>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [resetting, setResetting] = useState<boolean>(false);

  const loadSummary = async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const res = await fetch('/api/analytics/summary');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as AnalyticsSummary;
      setSummary(data);
    } catch {
      setFetchError(
        isHi
          ? 'एनालिटिक्स डेटा लोड नहीं हो सका। कृपया पुनः प्रयास करें।'
          : 'Could not load usage analytics. Please refresh and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  const handleResetAnalytics = async () => {
    setResetting(true);
    try {
      const res = await fetch('/api/analytics/reset', { method: 'POST' });
      if (res.ok) {
        setConfirmReset(false);
        await loadSummary();
      }
    } finally {
      setResetting(false);
    }
  };

  const maxDailyVisits = summary
    ? Math.max(1, ...summary.dailyTrend.map((d) => d.visits))
    : 1;

  const totalMediumEvents = summary
    ? summary.mediumBreakdown.both + summary.mediumBreakdown.hi + summary.mediumBreakdown.en
    : 0;

  const totalDeviceEvents = summary
    ? summary.deviceBreakdown.Desktop +
      summary.deviceBreakdown.Mobile +
      summary.deviceBreakdown.Tablet
    : 0;

  const filteredActivity = (summary?.recentActivity ?? []).filter((item) => {
    if (actionFilter !== 'all' && item.action !== actionFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.visitorCode.toLowerCase().includes(q) ||
      item.details.toLowerCase().includes(q) ||
      item.deviceType.toLowerCase().includes(q)
    );
  });

  return (
    <div className={`max-w-[1200px] mx-auto py-6 px-4 sm:px-6 space-y-6 ${isHi ? 'font-hindi' : ''}`}>
      {/* Admin Header & Sub-Navigation */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#059669]" />
            <span>
              {isHi
                ? 'प्रशासक नियंत्रण कक्ष · बीएसईबी जीव विज्ञान 64'
                : 'Administrator Console · BSEB Biology 64'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
            {isHi ? 'एडमिन पैनल — उपयोग और विज़िटर विश्लेषण' : 'Admin Panel — Page Usage & Visitor Analytics'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Sub-section segmented switch */}
          <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setAdminSection('analytics')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                adminSection === 'analytics'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isHi ? 'विज़िटर एनालिटिक्स' : 'Visitor Analytics'}
            </button>
            <button
              type="button"
              onClick={() => setAdminSection('generator')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                adminSection === 'generator'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isHi ? `सेट जनरेटर (${pdfs.length})` : `Set Generator (${pdfs.length})`}
            </button>
          </div>

          {adminSection === 'analytics' && (
            <button
              type="button"
              onClick={loadSummary}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#059669] ${loading ? 'animate-spin' : ''}`} />
              <span>{isHi ? 'रिफ्रेश करें' : 'Refresh'}</span>
            </button>
          )}
        </div>
      </div>

      {adminSection === 'generator' ? (
        <div className="-mx-4 sm:-mx-6">
          <PdfVaultPanel
            medium={medium}
            pdfs={pdfs}
            uploading={uploadingPdf}
            uploadError={uploadError}
            onUploadPdf={onUploadPdf}
            onDeletePdf={onDeletePdf}
            selectedSetNumber={selectedSetNumber}
            onSelectSetNumber={onSelectSetNumber}
            onGenerateSet={onGenerateSet}
            generating={generating}
            generationError={generationError}
          />
        </div>
      ) : (
        <>
          {fetchError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
              {fetchError}
            </div>
          )}

          {/* 4-Column KPI Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{isHi ? 'कुल उपयोगकर्ता (Unique Users)' : 'Total Unique Users'}</span>
                <Users className="w-4 h-4 text-[#059669]" />
              </div>
              <div className="mt-2.5 text-3xl font-bold text-[#0F172A] font-mono-tabular">
                {loading && !summary ? '—' : summary?.uniqueUsersCount ?? 0}
              </div>
              <div className="mt-1.5 text-xs text-slate-500 tabular-nums">
                {isHi
                  ? `आज के नए/विशिष्ट यूज़र : ${summary?.todayUniqueUsers ?? 0}`
                  : `Unique users today: ${summary?.todayUniqueUsers ?? 0}`}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{isHi ? 'कुल पेज विज़िट्स' : 'Total Page Visits'}</span>
                <BarChart3 className="w-4 h-4 text-[#0F172A]" />
              </div>
              <div className="mt-2.5 text-3xl font-bold text-[#0F172A] font-mono-tabular">
                {loading && !summary ? '—' : summary?.totalVisits ?? 0}
              </div>
              <div className="mt-1.5 text-xs text-slate-500 tabular-nums">
                {isHi
                  ? `आज की विज़िट्स : ${summary?.todayVisits ?? 0}`
                  : `Visits today: ${summary?.todayVisits ?? 0}`}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{isHi ? 'हाल में सक्रिय (15 मिनट)' : 'Active Recently (15m)'}</span>
                <Activity className="w-4 h-4 text-[#059669]" />
              </div>
              <div className="mt-2.5 text-3xl font-bold text-[#059669] font-mono-tabular">
                {loading && !summary ? '—' : summary?.activeNowCount ?? 0}
              </div>
              <div className="mt-1.5 text-xs text-slate-500 tabular-nums">
                {isHi
                  ? `हल किए गए MCQ : ${summary?.totalMcqsAttempted ?? 0}`
                  : `Total MCQs attempted: ${summary?.totalMcqsAttempted ?? 0}`}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{isHi ? 'सेट दृश्य एवं पीडीएफ प्रिंट' : 'Set Views & Prints'}</span>
                <Printer className="w-4 h-4 text-[#0F172A]" />
              </div>
              <div className="mt-2.5 text-3xl font-bold text-[#0F172A] font-mono-tabular">
                {loading && !summary ? '—' : summary?.totalSetViews ?? 0}
              </div>
              <div className="mt-1.5 text-xs text-slate-500 tabular-nums">
                {isHi
                  ? `कुल प्रिंट / सेव पीडीएफ : ${summary?.totalPrints ?? 0}`
                  : `Total Print / Save PDF: ${summary?.totalPrints ?? 0}`}
              </div>
            </div>
          </div>

          {/* Middle Analytics Row: 7-Day Trend Chart + Device & Medium Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 7-Day Daily Visits Bar Chart */}
            <section className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">
                    {isHi ? 'पिछले 7 दिनों के विज़िटर आँकड़े' : 'Last 7 Days Usage Trend'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isHi
                      ? 'प्रतिदिन कुल विज़िट्स बनाम विशिष्ट उपयोगकर्ता'
                      : 'Daily page visits vs. unique users'}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#0F172A]" />
                    {isHi ? 'विज़िट्स' : 'Visits'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#059669]" />
                    {isHi ? 'विशिष्ट यूज़र' : 'Unique Users'}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-7 gap-2 sm:gap-4 items-end h-44">
                {(summary?.dailyTrend ?? []).map((day) => {
                  const visitHeight = Math.round((day.visits / maxDailyVisits) * 100);
                  const userHeight = Math.round((day.uniqueUsers / maxDailyVisits) * 100);
                  return (
                    <div key={day.date} className="flex flex-col items-center h-full justify-end gap-2">
                      <div className="text-[11px] font-mono-tabular text-slate-600 font-semibold">
                        {day.visits}
                      </div>
                      <div className="w-full flex items-end justify-center gap-1 h-28">
                        <div
                          title={`${day.label}: ${day.visits} visits`}
                          className="w-3.5 sm:w-5 bg-[#0F172A] rounded-t-sm transition-all"
                          style={{ height: `${Math.max(day.visits > 0 ? 10 : 3, visitHeight)}%` }}
                        />
                        <div
                          title={`${day.label}: ${day.uniqueUsers} unique users`}
                          className="w-3.5 sm:w-5 bg-[#059669] rounded-t-sm transition-all"
                          style={{
                            height: `${Math.max(day.uniqueUsers > 0 ? 10 : 3, userHeight)}%`,
                          }}
                        />
                      </div>
                      <div className="text-[11px] font-mono-tabular text-slate-500 whitespace-nowrap">
                        {day.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Device & Medium Distribution */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
              <div>
                <h2 className="text-base font-bold text-[#0F172A] pb-3 border-b border-slate-100">
                  {isHi ? 'डिवाइस एवं माध्यम विवरण' : 'Device & Medium Breakdown'}
                </h2>

                {/* Device Breakdown */}
                <div className="mt-4 space-y-3">
                  <div className="text-xs font-semibold text-slate-500">
                    {isHi ? 'डिवाइस प्रकार' : 'Visitor Devices'}
                  </div>
                  {(
                    [
                      { key: 'Mobile', label: isHi ? 'मोबाइल' : 'Mobile', Icon: Smartphone },
                      { key: 'Desktop', label: isHi ? 'डेस्कटॉप' : 'Desktop', Icon: Monitor },
                      { key: 'Tablet', label: isHi ? 'टैबलेट' : 'Tablet', Icon: Tablet },
                    ] as const
                  ).map(({ key, label, Icon }) => {
                    const count = summary?.deviceBreakdown[key] ?? 0;
                    const pct =
                      totalDeviceEvents > 0 ? Math.round((count / totalDeviceEvents) * 100) : 0;
                    return (
                      <div key={key} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                            <Icon className="w-3.5 h-3.5 text-slate-500" />
                            {label}
                          </span>
                          <span className="font-mono-tabular text-slate-700 font-semibold">
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#0F172A]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Language Medium Breakdown */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="text-xs font-semibold text-slate-500">
                  {isHi ? 'पसंदीदा माध्यम' : 'Preferred Language Medium'}
                </div>
                {(
                  [
                    { key: 'both', label: 'हिन्दी + English (Both)' },
                    { key: 'hi', label: 'हिन्दी माध्यम' },
                    { key: 'en', label: 'English Medium' },
                  ] as const
                ).map(({ key, label }) => {
                  const count = summary?.mediumBreakdown[key] ?? 0;
                  const pct =
                    totalMediumEvents > 0 ? Math.round((count / totalMediumEvents) * 100) : 0;
                  return (
                    <div key={key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-700 font-medium">{label}</span>
                        <span className="font-mono-tabular text-slate-700 font-semibold">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#059669]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Bottom Row: Top Sets Table + Recent Visitor Activity Table */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Most Viewed Model Sets */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-base font-bold text-[#0F172A]">
                  {isHi ? 'सर्वाधिक देखे गए मॉडल सेट' : 'Most Viewed Model Sets'}
                </h2>
                <BookOpen className="w-4 h-4 text-slate-400" />
              </div>

              {(summary?.topSets ?? []).length === 0 ? (
                <p className="mt-4 text-xs text-slate-500">
                  {isHi
                    ? 'अभी तक किसी सेट पर विज़िट दर्ज नहीं हुई है।'
                    : 'No model set views recorded yet. Views will appear here automatically as students browse sets.'}
                </p>
              ) : (
                <div className="mt-3 divide-y divide-slate-100">
                  {summary!.topSets.map((item) => {
                    const bp = getSetBlueprint(item.setNumber);
                    return (
                      <div
                        key={item.setNumber}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenSet(item.setNumber)}
                          className="text-left min-w-0 cursor-pointer group"
                        >
                          <div className="text-xs font-mono-tabular font-semibold text-[#0F172A] group-hover:text-[#059669]">
                            Set {item.setNumber} · {bp.setCode}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {isHi ? bp.chapterName.hi : bp.chapterName.en}
                          </div>
                        </button>
                        <span className="font-mono-tabular text-xs font-bold text-[#0F172A] shrink-0">
                          {item.views} {isHi ? 'बार' : 'views'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Recent Visitor Activity Table */}
            <section className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">
                    {isHi ? 'हाल की विज़िटर गतिविधियाँ' : 'Recent Visitor Activity'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {isHi
                      ? `अंतिम ${filteredActivity.length} रिकॉर्ड दिखाए जा रहे हैं`
                      : `Showing ${filteredActivity.length} recent tracked events`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={isHi ? 'यूज़र या गतिविधि खोजें...' : 'Search user or activity...'}
                      className="pl-8 pr-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-slate-200 rounded-md text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#059669]"
                    />
                  </div>
                  <select
                    value={actionFilter}
                    onChange={(e) =>
                      setActionFilter(e.target.value as 'all' | AnalyticsActivityItem['action'])
                    }
                    className="px-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-slate-200 rounded-md text-[#0F172A] focus:outline-none focus:border-[#059669]"
                  >
                    <option value="all">{isHi ? 'सभी गतिविधियाँ' : 'All Actions'}</option>
                    <option value="page_visit">{isHi ? 'पेज विज़िट' : 'Page Visits'}</option>
                    <option value="set_open">{isHi ? 'सेट दृश्य' : 'Set Opens'}</option>
                    <option value="mcq_attempt">{isHi ? 'MCQ प्रयास' : 'MCQ Attempts'}</option>
                    <option value="print_paper">{isHi ? 'प्रिंट / पीडीएफ' : 'Prints / PDF'}</option>
                  </select>
                </div>
              </div>

              {filteredActivity.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-500">
                  {isHi
                    ? 'चयनित फ़िल्टर के लिए कोई गतिविधि नहीं मिली।'
                    : 'No visitor events match the current filter yet.'}
                </div>
              ) : (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                        <th className="py-2 pr-3">{isHi ? 'विज़िटर आईडी' : 'Visitor'}</th>
                        <th className="py-2 pr-3">{isHi ? 'गतिविधि' : 'Action'}</th>
                        <th className="py-2 pr-3">{isHi ? 'विवरण' : 'Details'}</th>
                        <th className="py-2 pr-3">{isHi ? 'डिवाइस' : 'Device'}</th>
                        <th className="py-2 text-right">{isHi ? 'समय' : 'Time'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredActivity.slice(0, 20).map((row) => (
                        <tr key={row.id} className="hover:bg-[#F8FAFC]">
                          <td className="py-2.5 pr-3 font-mono-tabular font-semibold text-[#0F172A] whitespace-nowrap">
                            {row.visitorCode}
                          </td>
                          <td className="py-2.5 pr-3 text-[#059669] font-medium whitespace-nowrap">
                            {actionLabel(row.action, isHi)}
                          </td>
                          <td className="py-2.5 pr-3 text-slate-700">{row.details}</td>
                          <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap">
                            {row.deviceType}
                          </td>
                          <td className="py-2.5 text-right font-mono-tabular text-slate-500 whitespace-nowrap">
                            {formatRelativeTime(row.timestamp, isHi)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Quiet Admin Reset Control */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400">
                  {isHi
                    ? 'विज़िटर आईडी पूर्णतः गुमनाम (anonymous) हैं।'
                    : 'Visitor IDs are anonymous session identifiers; no personal PII is collected.'}
                </span>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isHi ? 'काउंटर रीसेट करें' : 'Reset Counters'}</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 text-xs">
                    <span className="text-red-700 font-medium">
                      {isHi ? 'सभी डेटा रीसेट करें?' : 'Clear all visitor counts?'}
                    </span>
                    <button
                      type="button"
                      disabled={resetting}
                      onClick={handleResetAnalytics}
                      className="px-2.5 py-1 font-semibold text-white bg-red-600 hover:bg-red-700 rounded cursor-pointer disabled:opacity-50"
                    >
                      {isHi ? 'हाँ, रीसेट करें' : 'Confirm'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2.5 py-1 font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                    >
                      {isHi ? 'रद्द करें' : 'Cancel'}
                    </button>
                  </div>
                )}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}

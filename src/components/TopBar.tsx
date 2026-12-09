import { memo } from 'react';
import { Printer } from 'lucide-react';
import type { ActiveTab, Medium } from '../types/bseb';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  medium: Medium;
  onPrint: () => void;
  isDeveloper: boolean;
}

const STUDENT_NAV_ITEMS: Array<{ id: ActiveTab; labelEn: string; labelHi: string }> = [
  { id: 'paper', labelEn: 'Question Paper', labelHi: 'प्रश्न-पत्र' },
  { id: 'sets', labelEn: '64 Model Sets', labelHi: '64 मॉडल सेट' },
  { id: 'scheme', labelEn: 'Marking Scheme', labelHi: 'अंक योजना' },
];

const DEV_NAV_ITEMS: Array<{ id: ActiveTab; labelEn: string; labelHi: string }> = [
  ...STUDENT_NAV_ITEMS,
  { id: 'admin', labelEn: 'Admin Panel', labelHi: 'एडमिन पैनल' },
];

export const TopBar = memo(function TopBar({
  activeTab,
  onSelectTab,
  medium,
  onPrint,
  isDeveloper,
}: TopBarProps) {
  const navItems = isDeveloper ? DEV_NAV_ITEMS : STUDENT_NAV_ITEMS;

  return (
    <header className="no-print sticky top-0 z-30 bg-[#0F172A] text-white border-b border-slate-800">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('paper')}
          className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669] cursor-pointer"
        >
          {medium === 'hi' ? 'बीएसईबी जीव विज्ञान 64' : 'BSEB Biology 64'}
        </button>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-white border-[#059669]'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-500'
                }`}
              >
                {medium === 'hi' ? item.labelHi : item.labelEn}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>{medium === 'hi' ? 'प्रिंट / पीडीएफ' : 'Print / Save PDF'}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden flex items-center justify-around border-t border-slate-800 px-2 py-1.5 text-xs font-medium"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`px-2 py-1 whitespace-nowrap transition-colors ${
                isActive ? 'text-[#34D399] font-semibold' : 'text-slate-300'
              }`}
            >
              {medium === 'hi' ? item.labelHi : item.labelEn}
            </button>
          );
        })}
      </nav>
    </header>
  );
});

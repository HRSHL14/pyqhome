import React from 'react';
import {
  BookMarked,
  BarChart3,
  ClipboardList,
  Moon,
  Sun,
  RotateCcw,
  ChevronDown,
} from 'lucide-react';
import type { NavTab } from '../types/question';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  bookmarkCount: number;
  attemptedCount: number;
  totalQuestions: number;
  onResetProgress: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  darkMode,
  onToggleDarkMode,
  bookmarkCount,
  attemptedCount,
  totalQuestions,
  onResetProgress,
}) => {
  const navItems: { id: NavTab; label: string; icon?: React.ReactNode; badge?: number }[] = [
    { id: 'practice', label: 'Practice' },
    { id: 'notebook', label: 'Notebook', badge: bookmarkCount > 0 ? bookmarkCount : undefined },
    { id: 'tests', label: 'PYQ Tests', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        darkMode
          ? 'bg-[#0d111a]/90 border-[#1e2636] text-slate-100'
          : 'bg-white/90 border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={() => onSelectTab('practice')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-white p-0.5 flex items-center justify-center shadow-sm border border-slate-200/80 overflow-hidden shrink-0">
            <img
              src="/mpsc-logo.png"
              alt="MPSC Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-lg font-extrabold tracking-tight">
            MPSC PYQ
          </span>
        </button>

        {/* Center Navigation */}
        <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? darkMode
                      ? 'bg-white text-[#0b0e14] shadow-sm font-semibold'
                      : 'bg-slate-900 text-white shadow-sm font-semibold'
                    : darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.id === 'notebook' && <BookMarked className="w-3.5 h-3.5" />}
                {item.icon}
                <span>{item.label}</span>
                {item.id === 'practice' && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                {item.badge !== undefined && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[11px] font-semibold ${
                      isActive
                        ? 'bg-amber-500 text-white'
                        : darkMode
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${
              darkMode
                ? 'bg-[#141a26] border-[#242e42] text-slate-300'
                : 'bg-slate-100 border-slate-200 text-slate-700'
            }`}
            title="Questions attempted"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>
              {attemptedCount}/{totalQuestions}
            </span>
          </div>

          <button
            onClick={onToggleDarkMode}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              darkMode
                ? 'bg-[#141a26] border-[#242e42] text-slate-300 hover:text-white hover:border-slate-600'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onResetProgress}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              darkMode
                ? 'bg-[#141a26] border-[#242e42] text-slate-300 hover:text-rose-400 hover:border-rose-500/40'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-rose-600'
            }`}
            title="Reset saved attempts"
            aria-label="Reset progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

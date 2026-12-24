import React, { useState } from 'react';
import {
  BookMarked,
  BarChart3,
  ClipboardList,
  Moon,
  Sun,
  RotateCcw,
  ChevronDown,
  Menu,
  X,
  AlertCircle,
} from 'lucide-react';
import type { NavTab } from '../types/question';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  bookmarkCount: number;
  mistakeCount: number;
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
  mistakeCount,
  attemptedCount,
  totalQuestions,
  onResetProgress,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavTab; label: string; icon?: React.ReactNode; badge?: number; badgeColor?: 'amber' | 'rose' }[] = [
    { id: 'practice', label: 'Practice' },
    {
      id: 'mistakes',
      label: 'Mistakes',
      icon: <AlertCircle className="w-3.5 h-3.5" />,
      badge: mistakeCount > 0 ? mistakeCount : undefined,
      badgeColor: 'rose',
    },
    {
      id: 'notebook',
      label: 'Notebook',
      badge: bookmarkCount > 0 ? bookmarkCount : undefined,
      badgeColor: 'amber',
    },
    { id: 'tests', label: 'PYQ Tests', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const handleNav = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b ${
        darkMode
          ? 'bg-[#0d111a] border-[#1e2636] text-slate-100'
          : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          onClick={() => handleNav('practice')}
          className="flex items-center gap-2 text-left cursor-pointer shrink-0"
        >
          <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-md p-0.5 flex items-center justify-center shadow-sm border overflow-hidden shrink-0 ${darkMode ? 'bg-white border-slate-200/80' : 'bg-[#fdfaf3] border-[#e6dfd1]'}`}>
            <img
              src="/mpsc-logo.png"
              alt="MPSC Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-base sm:text-lg font-extrabold tracking-tight">
            MPSC PYQ
          </span>
        </button>

        {/* Desktop Center Navigation */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? darkMode
                      ? 'bg-white text-[#0b0e14] shadow-sm font-semibold'
                      : 'bg-slate-900 text-white shadow-sm font-semibold'
                    : darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-[#efe9dc]'
                }`}
              >
                {item.id === 'notebook' && <BookMarked className="w-3.5 h-3.5" />}
                {item.icon}
                <span>{item.label}</span>
                {item.id === 'practice' && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                {item.badge !== undefined && (
                  <span
                    className={`ml-0.5 px-1.5 rounded-full text-[11px] font-semibold ${
                      item.badgeColor === 'rose'
                        ? isActive
                          ? 'bg-rose-500 text-white'
                          : darkMode
                          ? 'bg-rose-500/20 text-rose-400'
                          : 'bg-rose-100 text-rose-700'
                        : isActive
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
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${
              darkMode
                ? 'bg-[#141a26] border-[#242e42] text-slate-300'
                : 'bg-[#f2ede3] border-[#e6dfd1] text-slate-700'
            }`}
            title="Questions attempted"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="tabular-nums">
              {attemptedCount}/{totalQuestions}
            </span>
          </div>

          <button
            onClick={onToggleDarkMode}
            className={`p-2 rounded-lg border cursor-pointer ${
              darkMode
                ? 'bg-[#141a26] border-[#242e42] text-slate-300 hover:text-white hover:border-slate-600'
                : 'bg-[#f2ede3] border-[#e6dfd1] text-slate-700 hover:bg-[#e8e1d3]'
            }`}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onResetProgress}
            className={`hidden sm:flex p-2 rounded-lg border cursor-pointer ${
              darkMode
                ? 'bg-[#141a26] border-[#242e42] text-slate-300 hover:text-rose-400 hover:border-rose-500/40'
                : 'bg-[#f2ede3] border-[#e6dfd1] text-slate-700 hover:text-rose-600'
            }`}
            title="Reset saved attempts"
            aria-label="Reset progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className={`md:hidden p-2 rounded-lg border cursor-pointer relative ${
              darkMode
                ? 'bg-[#141a26] border-[#242e42] text-slate-200'
                : 'bg-[#f2ede3] border-[#e6dfd1] text-slate-800'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            {!mobileMenuOpen && bookmarkCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center">
                {bookmarkCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-t px-3 py-2.5 space-y-1.5 ${
            darkMode
              ? 'bg-[#0f141e] border-[#1e2636]'
              : 'bg-[#fdfbf7] border-[#e6dfd1] shadow-lg'
          }`}
        >
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3 py-2.5 rounded-md border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                    isActive
                      ? darkMode
                        ? 'bg-amber-500/15 border-amber-500/60 text-amber-400'
                        : 'bg-amber-50 border-amber-500 text-amber-900'
                      : darkMode
                      ? 'bg-[#141a26] border-[#242e42] text-slate-200'
                      : 'bg-[#f7f3eb] border-[#e6dfd1] text-slate-700'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {item.id === 'notebook' && <BookMarked className="w-3.5 h-3.5" />}
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`px-1.5 rounded-full text-[10px] font-bold ${
                        item.badgeColor === 'rose'
                          ? 'bg-rose-500 text-white'
                          : 'bg-amber-500 text-slate-950'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            className={`pt-2 mt-1 border-t flex items-center justify-between text-xs ${
              darkMode ? 'border-[#1e2636] text-slate-400' : 'border-[#e6dfd1] text-slate-600'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Solved: <strong className={darkMode ? 'text-slate-200' : 'text-slate-900'}>{attemptedCount}/{totalQuestions}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onResetProgress();
              }}
              className="flex items-center gap-1 text-rose-400 font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Attempts
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import {
  Search,
  GraduationCap,
  Calendar,
  BookOpen,
  Tag,
  Layers,
  X,
  CheckCircle2,
  ClipboardList,
  BookMarked,
  Shuffle,
} from 'lucide-react';
import { MultiSelectDropdown, type DropdownGroup } from './MultiSelectDropdown';

export interface FilterState {
  search: string;
  exams: string[];
  years: string[];
  subjects: string[];
  themes: string[];
  microthemes: string[];
  unattemptedOnly: boolean;
}

interface FilterPanelProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  examGroups: DropdownGroup[];
  yearGroups: DropdownGroup[];
  subjectGroups: DropdownGroup[];
  themeGroups: DropdownGroup[];
  microthemeGroups: DropdownGroup[];
  resultCount: number;
  onStartTestFromFiltered: () => void;
  onClearAll: () => void;
  onOpenProgress: () => void;
  onOpenMocktests: () => void;
  onOpenNotebook: () => void;
  onPickRandom15: () => void;
  isRandomMode: boolean;
  darkMode: boolean;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onChange,
  examGroups,
  yearGroups,
  subjectGroups,
  themeGroups,
  microthemeGroups,
  resultCount,
  onStartTestFromFiltered,
  onClearAll,
  onOpenProgress,
  onOpenMocktests,
  onOpenNotebook,
  onPickRandom15,
  isRandomMode,
  darkMode,
}) => {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.exams.length > 0 ||
    filters.years.length > 0 ||
    filters.subjects.length > 0 ||
    filters.themes.length > 0 ||
    filters.microthemes.length > 0 ||
    filters.unattemptedOnly;

  return (
    <div>
      {/* Attached Top Tab Row (matching The PYQ Project UI) */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex items-end gap-1.5">
          {/* Active attached paper tab */}
          <button
            type="button"
            className={`px-4 py-2.5 rounded-t-xl border border-b-0 text-xs sm:text-sm font-semibold relative z-10 -mb-px cursor-pointer ${
              darkMode
                ? 'bg-[#111622] border-[#232b3d] text-amber-400'
                : 'bg-white border-slate-200 text-amber-700'
            }`}
          >
            GS Paper I
          </button>

          {/* Unattempted Only Checkbox */}
          <label className="flex items-center gap-2 text-xs sm:text-sm ml-2 mb-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.unattemptedOnly}
              onChange={(e) =>
                onChange({ ...filters, unattemptedOnly: e.target.checked })
              }
              className="rounded accent-amber-500 w-4 h-4 cursor-pointer"
            />
            <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
              Unattempted Only
            </span>
          </label>
        </div>

        {/* Right Utility Action Tabs */}
        <div className="flex flex-wrap items-end gap-1.5">
          <button
            type="button"
            onClick={onPickRandom15}
            className={`px-3.5 py-2 rounded-t-xl border border-b-0 text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
              isRandomMode
                ? darkMode
                  ? 'bg-amber-500/15 border-amber-500/60 text-amber-400 font-semibold'
                  : 'bg-amber-50 border-amber-500 text-amber-800 font-semibold'
                : darkMode
                ? 'bg-[#0e131d] border-[#1e2636] text-slate-300 hover:text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
            }`}
            title="Pick 15 random questions from current filter"
          >
            <Shuffle className="w-3.5 h-3.5 text-amber-400" />
            <span>Random 15</span>
          </button>
          <button
            type="button"
            onClick={onOpenProgress}
            className={`hidden sm:flex px-3.5 py-2 rounded-t-xl border border-b-0 text-xs font-medium items-center gap-1.5 transition-colors cursor-pointer ${
              darkMode
                ? 'bg-[#0e131d] border-[#1e2636] text-slate-300 hover:text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Progress</span>
          </button>
          <button
            type="button"
            onClick={onOpenMocktests}
            className={`px-3.5 py-2 rounded-t-xl border border-b-0 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              darkMode
                ? 'bg-[#0e131d] border-[#1e2636] text-slate-300 hover:text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5 text-amber-400" />
            <span>My Mocktests</span>
          </button>
          <button
            type="button"
            onClick={onOpenNotebook}
            className={`px-3.5 py-2 rounded-t-xl border border-b-0 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              darkMode
                ? 'bg-[#0e131d] border-[#1e2636] text-slate-300 hover:text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5 text-sky-400" />
            <span>Notebook</span>
          </button>
        </div>
      </div>

      {/* Main Filter Card */}
      <div
        className={`rounded-b-2xl rounded-tr-2xl border p-4 sm:p-5 shadow-xl ${
          darkMode
            ? 'bg-[#111622] border-[#232b3d] shadow-black/40'
            : 'bg-white border-slate-200 shadow-slate-200/60'
        }`}
      >
        {/* Search Bar */}
        <div className="relative mb-3.5">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search questions or topics..."
            className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm outline-none transition-all ${
              darkMode
                ? 'bg-[#0d121c] border-[#252f42] focus:border-amber-500 text-slate-100 placeholder:text-slate-500'
                : 'bg-slate-50 border-slate-300 focus:border-amber-500 text-slate-900 placeholder:text-slate-400'
            }`}
          />
          {filters.search ? (
            <button
              type="button"
              onClick={() => onChange({ ...filters, search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <Search className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
          )}
        </div>

        {/* Row 1: Exam & Year */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <MultiSelectDropdown
            label="Exam"
            pluralLabel="Exams"
            icon={<GraduationCap className="w-4 h-4" />}
            groups={examGroups}
            selected={filters.exams}
            onChange={(exams) => onChange({ ...filters, exams })}
            darkMode={darkMode}
          />
          <MultiSelectDropdown
            label="Year"
            pluralLabel="Years"
            icon={<Calendar className="w-4 h-4" />}
            groups={yearGroups}
            selected={filters.years}
            onChange={(years) => onChange({ ...filters, years })}
            darkMode={darkMode}
          />
        </div>

        {/* Row 2: Subject, Theme, Microtheme */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <MultiSelectDropdown
            label="Subject"
            pluralLabel="Subjects"
            icon={<BookOpen className="w-4 h-4" />}
            groups={subjectGroups}
            selected={filters.subjects}
            onChange={(subjects) =>
              onChange({
                ...filters,
                subjects,
                themes: [],
                microthemes: [],
              })
            }
            darkMode={darkMode}
          />
          <MultiSelectDropdown
            label="Theme"
            pluralLabel="Themes"
            icon={<Tag className="w-4 h-4" />}
            groups={themeGroups}
            selected={filters.themes}
            onChange={(themes) =>
              onChange({
                ...filters,
                themes,
                microthemes: [],
              })
            }
            darkMode={darkMode}
          />
          <MultiSelectDropdown
            label="Microtheme"
            pluralLabel="Microthemes"
            icon={<Layers className="w-4 h-4" />}
            groups={microthemeGroups}
            selected={filters.microthemes}
            onChange={(microthemes) => onChange({ ...filters, microthemes })}
            darkMode={darkMode}
          />
        </div>

        {/* Footer Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-sm">
          <div className="flex items-center gap-2.5">
            <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
              Results: <strong className="font-semibold">{resultCount}</strong>
            </span>
            <span className="text-slate-500">•</span>
            <button
              type="button"
              onClick={onStartTestFromFiltered}
              disabled={resultCount === 0}
              className="text-amber-500 hover:text-amber-400 underline underline-offset-4 font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Attempt (Test)
            </button>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-sky-400 hover:text-sky-300 font-medium text-sm cursor-pointer"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

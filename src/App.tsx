import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUp, ChevronRight } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';
import { ALL_QUESTIONS } from './data/questions';
import type { NavTab, Subject } from './types/question';
import { Navbar } from './components/Navbar';
import { FilterPanel, type FilterState } from './components/FilterPanel';
import type { DropdownGroup } from './components/MultiSelectDropdown';
import { QuestionCard } from './components/QuestionCard';
import { TestMode } from './components/TestMode';
import { NotebookView } from './components/NotebookView';
import { MistakeBankView } from './components/MistakeBankView';
import { AnalyticsView } from './components/AnalyticsView';

const STORAGE_KEYS = {
  attempts: 'mpsc_pyq_attempts_v1',
  bookmarks: 'mpsc_pyq_bookmarks_v1',
  mistakes: 'mpsc_pyq_mistakes_v1',
  notes: 'mpsc_pyq_notes_v1',
  darkMode: 'mpsc_pyq_dark_v1',
};

const SUBJECTS: Subject[] = [
  'History',
  'Geography',
  'Environment',
  'Economy',
  'Science & Tech',
  'Polity',
  'Society',
  'Current Affairs',
];

// Precompute O(1) lookup maps & lowercase search haystacks once at module load
const QUESTION_BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
const SEARCH_HAYSTACK = new Map(
  ALL_QUESTIONS.map((q) => [
    q.id,
    [
      `q${q.qNo ?? q.id}`,
      q.question,
      q.subject,
      q.theme,
      q.microtheme,
      ...(q.statements || []),
      ...(q.pairs ? q.pairs.flatMap((p) => [p.left, p.right]) : []),
      ...q.options,
    ]
      .join(' ')
      .toLowerCase(),
  ])
);

const INITIAL_FILTERS: FilterState = {
  search: '',
  exams: [],
  years: [],
  subjects: [],
  themes: [],
  microthemes: [],
  unattemptedOnly: false,
};

const VALID_TABS: NavTab[] = ['practice', 'mistakes', 'notebook', 'tests', 'analytics'];

const TAB_LABELS: Record<NavTab, string> = {
  practice: 'Practice',
  mistakes: 'Mistake Bank',
  notebook: 'Notebook',
  tests: 'PYQ Tests',
  analytics: 'Analytics',
};

function readTabFromHash(): NavTab {
  const raw = window.location.hash.replace('#', '') as NavTab;
  return VALID_TABS.includes(raw) ? raw : 'practice';
}

export function App() {
  const [activeTab, setActiveTabState] = useState<NavTab>(() => readTabFromHash());

  const navigateTab = useCallback((next: NavTab) => {
    setActiveTabState(next);
    const nextHash = `#${next}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoBack = useCallback(() => {
    if (window.history.length > 1 && window.location.hash !== '#practice') {
      window.history.back();
    } else {
      navigateTab('practice');
    }
  }, [navigateTab]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTabState(readTabFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onHashChange);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onHashChange);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.darkMode);
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [attempts, setAttempts] = useState<Record<number, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.attempts) || '{}');
    } catch {
      return {};
    }
  });

  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.bookmarks) || '[]');
    } catch {
      return [];
    }
  });

  const [mistakeIds, setMistakeIds] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.mistakes) || '[]');
    } catch {
      return [];
    }
  });

  const [notes] = useState<Record<number, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.notes) || '{}');
    } catch {
      return {};
    }
  });

  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const deferredSearch = useDeferredValue(filters.search);
  const [randomIds, setRandomIds] = useState<number[] | null>(null);
  const [visibleCount, setVisibleCount] = useState(20);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.darkMode, JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.attempts, JSON.stringify(attempts));
  }, [attempts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.mistakes, JSON.stringify(mistakeIds));
  }, [mistakeIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
  }, [notes]);

  // Grouped Dropdown Data with Question Counts
  const examGroups: DropdownGroup[] = useMemo(() => {
    const counts = new Map<string, number>();
    ALL_QUESTIONS.forEach((q) => counts.set(q.exam, (counts.get(q.exam) || 0) + 1));
    return [
      {
        groupLabel: 'STATE (MPSC)',
        options: Array.from(counts.entries()).map(([ex, count]) => ({
          value: ex,
          label: ex,
          count,
        })),
      },
    ];
  }, []);

  const yearGroups: DropdownGroup[] = useMemo(() => {
    const base =
      filters.exams.length > 0
        ? ALL_QUESTIONS.filter((q) => filters.exams.includes(q.exam))
        : ALL_QUESTIONS;
    const counts = new Map<number, number>();
    base.forEach((q) => counts.set(q.year, (counts.get(q.year) || 0) + 1));
    const sorted = Array.from(counts.entries()).sort((a, b) => b[0] - a[0]);
    return [
      {
        groupLabel: 'EXAM YEARS',
        options: sorted.map(([yr, count]) => ({
          value: String(yr),
          label: String(yr),
          count,
        })),
      },
    ];
  }, [filters.exams]);

  const subjectGroups: DropdownGroup[] = useMemo(() => {
    let base = ALL_QUESTIONS;
    if (filters.exams.length > 0) {
      base = base.filter((q) => filters.exams.includes(q.exam));
    }
    if (filters.years.length > 0) {
      base = base.filter((q) => filters.years.includes(String(q.year)));
    }
    const counts = new Map<string, number>();
    base.forEach((q) => counts.set(q.subject, (counts.get(q.subject) || 0) + 1));
    return [
      {
        groupLabel: 'GENERAL STUDIES',
        options: SUBJECTS.filter((s) => counts.has(s)).map((s) => ({
          value: s,
          label: s,
          count: counts.get(s) || 0,
        })),
      },
    ];
  }, [filters.exams, filters.years]);

  const themeGroups: DropdownGroup[] = useMemo(() => {
    let base = ALL_QUESTIONS;
    if (filters.exams.length > 0) {
      base = base.filter((q) => filters.exams.includes(q.exam));
    }
    if (filters.years.length > 0) {
      base = base.filter((q) => filters.years.includes(String(q.year)));
    }
    if (filters.subjects.length > 0) {
      base = base.filter((q) => filters.subjects.includes(q.subject));
    }

    const bySubject = new Map<string, Map<string, number>>();
    base.forEach((q) => {
      if (!bySubject.has(q.subject)) bySubject.set(q.subject, new Map());
      const tMap = bySubject.get(q.subject)!;
      tMap.set(q.theme, (tMap.get(q.theme) || 0) + 1);
    });

    return SUBJECTS.filter((s) => bySubject.has(s)).map((sub) => {
      const tMap = bySubject.get(sub)!;
      return {
        groupLabel: sub.toUpperCase(),
        options: Array.from(tMap.entries())
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([theme, count]) => ({
            value: theme,
            label: theme,
            count,
          })),
      };
    });
  }, [filters.exams, filters.years, filters.subjects]);

  const microthemeGroups: DropdownGroup[] = useMemo(() => {
    let base = ALL_QUESTIONS;
    if (filters.exams.length > 0) {
      base = base.filter((q) => filters.exams.includes(q.exam));
    }
    if (filters.years.length > 0) {
      base = base.filter((q) => filters.years.includes(String(q.year)));
    }
    if (filters.subjects.length > 0) {
      base = base.filter((q) => filters.subjects.includes(q.subject));
    }
    if (filters.themes.length > 0) {
      base = base.filter((q) => filters.themes.includes(q.theme));
    }

    const bySubTheme = new Map<string, Map<string, number>>();
    base.forEach((q) => {
      const groupKey = `${q.subject.toUpperCase()} › ${q.theme.toUpperCase()}`;
      if (!bySubTheme.has(groupKey)) bySubTheme.set(groupKey, new Map());
      const mMap = bySubTheme.get(groupKey)!;
      mMap.set(q.microtheme, (mMap.get(q.microtheme) || 0) + 1);
    });

    return Array.from(bySubTheme.entries()).map(([groupLabel, mMap]) => ({
      groupLabel,
      options: Array.from(mMap.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([microtheme, count]) => ({
          value: microtheme,
          label: microtheme,
          count,
        })),
    }));
  }, [filters.exams, filters.years, filters.subjects, filters.themes]);

  // Filtered Questions (pre-indexed O(1) search; only reacts to attempts when unattemptedOnly is active)
  const baseFilteredQuestions = useMemo(() => {
    const qLower = deferredSearch.trim().toLowerCase();
    const examSet = filters.exams.length > 0 ? new Set(filters.exams) : null;
    const yearSet = filters.years.length > 0 ? new Set(filters.years) : null;
    const subjectSet = filters.subjects.length > 0 ? new Set(filters.subjects) : null;
    const themeSet = filters.themes.length > 0 ? new Set(filters.themes) : null;
    const microthemeSet =
      filters.microthemes.length > 0 ? new Set(filters.microthemes) : null;

    if (!examSet && !yearSet && !subjectSet && !themeSet && !microthemeSet && !qLower) {
      return ALL_QUESTIONS;
    }

    return ALL_QUESTIONS.filter((q) => {
      if (examSet && !examSet.has(q.exam)) return false;
      if (yearSet && !yearSet.has(String(q.year))) return false;
      if (subjectSet && !subjectSet.has(q.subject)) return false;
      if (themeSet && !themeSet.has(q.theme)) return false;
      if (microthemeSet && !microthemeSet.has(q.microtheme)) return false;
      if (qLower && !(SEARCH_HAYSTACK.get(q.id) || '').includes(qLower)) return false;
      return true;
    });
  }, [filters.exams, filters.years, filters.subjects, filters.themes, filters.microthemes, deferredSearch]);

  const filteredQuestions = useMemo(() => {
    if (!filters.unattemptedOnly) return baseFilteredQuestions;
    return baseFilteredQuestions.filter((q) => attempts[q.id] === undefined);
  }, [baseFilteredQuestions, filters.unattemptedOnly, attempts]);

  // Reset progressive render window when filters change
  useEffect(() => {
    setVisibleCount(20);
  }, [filters.exams, filters.years, filters.subjects, filters.themes, filters.microthemes, filters.unattemptedOnly, deferredSearch]);

  const handleFiltersChange = useCallback((next: FilterState) => {
    setRandomIds(null);

    // Prune incompatible downstream selections when Exam / Year / Subject / Theme change
    const byExam =
      next.exams.length > 0
        ? ALL_QUESTIONS.filter((q) => next.exams.includes(q.exam))
        : ALL_QUESTIONS;
    const validYears = new Set(byExam.map((q) => String(q.year)));
    const prunedYears = next.years.filter((y) => validYears.has(y));

    const byExamYear =
      prunedYears.length > 0
        ? byExam.filter((q) => prunedYears.includes(String(q.year)))
        : byExam;
    const validSubjects = new Set<string>(byExamYear.map((q) => q.subject));
    const prunedSubjects = next.subjects.filter((s) => validSubjects.has(s));

    const bySub =
      prunedSubjects.length > 0
        ? byExamYear.filter((q) => prunedSubjects.includes(q.subject))
        : byExamYear;
    const validThemes = new Set(bySub.map((q) => q.theme));
    const prunedThemes = next.themes.filter((t) => validThemes.has(t));

    const byTheme =
      prunedThemes.length > 0
        ? bySub.filter((q) => prunedThemes.includes(q.theme))
        : bySub;
    const validMicros = new Set(byTheme.map((q) => q.microtheme));
    const prunedMicros = next.microthemes.filter((m) => validMicros.has(m));

    setFilters({
      ...next,
      years: prunedYears,
      subjects: prunedSubjects,
      themes: prunedThemes,
      microthemes: prunedMicros,
    });
  }, []);

  const handlePickRandom15 = useCallback(() => {
    const mcqFiltered = filteredQuestions.filter((q) => !q.isDescriptive);
    const pool = mcqFiltered.length > 0 ? mcqFiltered : ALL_QUESTIONS.filter((q) => !q.isDescriptive);
    const copy = [...pool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setRandomIds(copy.slice(0, 15).map((q) => q.id));
  }, [filteredQuestions]);

  const displayedQuestions = useMemo(() => {
    if (!randomIds) return filteredQuestions;
    return randomIds
      .map((id) => QUESTION_BY_ID.get(id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
  }, [randomIds, filteredQuestions]);

  // Automatically reveal more questions as user scrolls down
  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el || visibleCount >= displayedQuestions.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((c) => Math.min(displayedQuestions.length, c + 20));
        }
      },
      { rootMargin: '500px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visibleCount, displayedQuestions.length]);

  const visibleQuestions = useMemo(
    () => displayedQuestions.slice(0, visibleCount),
    [displayedQuestions, visibleCount]
  );

  const handleSelectOption = useCallback((qId: number, optIdx: number) => {
    setAttempts((prev) => {
      if (prev[qId] !== undefined) return prev;
      return { ...prev, [qId]: optIdx };
    });

    const q = QUESTION_BY_ID.get(qId);
    if (q && q.correctOption !== undefined) {
      if (optIdx === q.correctOption) {
        // Auto-remove from Mistake Bank when retried and answered correctly
        setMistakeIds((prev) => (prev.includes(qId) ? prev.filter((id) => id !== qId) : prev));
      } else {
        // Auto-add to Mistake Bank on incorrect attempt
        setMistakeIds((prev) => (prev.includes(qId) ? prev : [...prev, qId]));
      }
    }
  }, []);

  const handleRecordTestResults = useCallback((wrongIds: number[], correctIds: number[]) => {
    setMistakeIds((prev) => {
      const next = new Set(prev);
      correctIds.forEach((id) => next.delete(id));
      wrongIds.forEach((id) => next.add(id));
      return Array.from(next);
    });
  }, []);

  const handleResetAllMistakeAttempts = useCallback((ids: number[]) => {
    setAttempts((prev) => {
      const next = { ...prev };
      ids.forEach((id) => delete next[id]);
      return next;
    });
  }, []);

  const handleClearMistakeBank = useCallback(() => {
    setMistakeIds([]);
  }, []);

  const handleClearAttempt = useCallback((qId: number) => {
    setAttempts((prev) => {
      if (prev[qId] === undefined) return prev;
      const next = { ...prev };
      delete next[qId];
      return next;
    });
  }, []);

  const handleToggleBookmark = useCallback((qId: number) => {
    setBookmarks((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  }, []);

  const handleResetProgress = () => {
    if (window.confirm('Reset all your saved question attempts? Bookmarks and notes will be kept.')) {
      setAttempts({});
    }
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode ? 'bg-dot-dark text-slate-100' : 'bg-dot-light text-slate-900'
      }`}
    >
      <Navbar
        activeTab={activeTab}
        onSelectTab={navigateTab}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        bookmarkCount={bookmarks.length}
        mistakeCount={mistakeIds.length}
        attemptedCount={Object.keys(attempts).length}
        totalQuestions={ALL_QUESTIONS.length}
        onResetProgress={handleResetProgress}
      />

      <main className="max-w-5xl mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5">
        {/* Consistent Section Breadcrumb + Back Button on every secondary tab */}
        {activeTab !== 'practice' && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <button
                type="button"
                onClick={handleGoBack}
                className={`px-3 py-1.5 rounded-lg border font-medium flex items-center gap-1.5 cursor-pointer ${
                  darkMode
                    ? 'bg-[#111622] border-[#232b3d] text-slate-200 hover:border-amber-500/60 hover:text-amber-400'
                    : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-700 hover:border-amber-500 hover:text-amber-800'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-slate-400">
                <button
                  type="button"
                  onClick={() => navigateTab('practice')}
                  className="hover:text-amber-400 cursor-pointer"
                >
                  Practice
                </button>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                <span className={`font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                  {TAB_LABELS[activeTab]}
                </span>
              </nav>
            </div>
          </div>
        )}
        {activeTab === 'practice' && (
          <>
            <FilterPanel
              filters={filters}
              onChange={handleFiltersChange}
              examGroups={examGroups}
              yearGroups={yearGroups}
              subjectGroups={subjectGroups}
              themeGroups={themeGroups}
              microthemeGroups={microthemeGroups}
              resultCount={displayedQuestions.length}
              onStartTestFromFiltered={() => navigateTab('tests')}
              onClearAll={() => {
                setRandomIds(null);
                setFilters(INITIAL_FILTERS);
              }}
              onPickRandom15={handlePickRandom15}
              isRandomMode={randomIds !== null}
              darkMode={darkMode}
            />

            {randomIds !== null && (
              <div
                className={`rounded-md border px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm ${
                  darkMode
                    ? 'bg-amber-500/10 border-amber-500/35 text-amber-300'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                <span>
                  Showing <strong>{displayedQuestions.length} random questions</strong>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePickRandom15}
                    className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs cursor-pointer"
                  >
                    Reshuffle 15
                  </button>
                  <button
                    type="button"
                    onClick={() => setRandomIds(null)}
                    className="px-2.5 py-1 rounded-lg border border-amber-500/40 text-xs font-medium hover:bg-amber-500/10 cursor-pointer"
                  >
                    Exit Random
                  </button>
                </div>
              </div>
            )}

            {/* Question List */}
            {displayedQuestions.length === 0 ? (
              <div
                className={`rounded-md border p-10 text-center ${
                  darkMode
                    ? 'bg-[#131824] border-[#1f2937] text-slate-300'
                    : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-700'
                }`}
              >
                <p className="text-base font-semibold mb-2">No matching questions found</p>
                <p className="text-sm text-slate-400 mb-4">
                  Try adjusting your search keywords or clearing some filters.
                </p>
                <button
                  onClick={() => setFilters(INITIAL_FILTERS)}
                  className="px-4 py-2 rounded-md bg-amber-500 text-slate-950 font-semibold text-sm cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="space-y-4 pb-8">
                {visibleQuestions.map((q, idx) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    displayNumber={idx + 1}
                    selectedOption={attempts[q.id]}
                    onSelectOption={handleSelectOption}
                    onClearAttempt={handleClearAttempt}
                    isBookmarked={bookmarkSet.has(q.id)}
                    onToggleBookmark={handleToggleBookmark}
                    darkMode={darkMode}
                    searchQuery={deferredSearch}
                  />
                ))}
                {visibleCount < displayedQuestions.length && (
                  <div ref={loadMoreRef} className="py-4 text-center text-xs text-slate-400">
                    Loading more questions...
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {activeTab === 'mistakes' && (
          <MistakeBankView
            questions={ALL_QUESTIONS}
            mistakeIds={mistakeIds}
            attempts={attempts}
            bookmarks={bookmarks}
            onSelectOption={handleSelectOption}
            onClearAttempt={handleClearAttempt}
            onResetAllMistakeAttempts={handleResetAllMistakeAttempts}
            onToggleBookmark={handleToggleBookmark}
            onClearMistakeBank={handleClearMistakeBank}
            onGoToPractice={() => navigateTab('practice')}
            darkMode={darkMode}
          />
        )}

        {activeTab === 'tests' && (
          <TestMode
            allQuestions={ALL_QUESTIONS}
            filteredQuestions={displayedQuestions}
            darkMode={darkMode}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onExitToPractice={() => navigateTab('practice')}
            onRecordTestResults={handleRecordTestResults}
          />
        )}

        {activeTab === 'notebook' && (
          <NotebookView
            questions={ALL_QUESTIONS}
            bookmarks={bookmarks}
            notes={notes}
            attempts={attempts}
            onSelectOption={handleSelectOption}
            onClearAttempt={handleClearAttempt}
            onToggleBookmark={handleToggleBookmark}
            darkMode={darkMode}
            onGoToPractice={() => navigateTab('practice')}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView
            questions={ALL_QUESTIONS}
            attempts={attempts}
            darkMode={darkMode}
            onPracticeSubject={(sub) => {
              setFilters({ ...INITIAL_FILTERS, subjects: [sub] });
              navigateTab('practice');
            }}
          />
        )}
      </main>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-5 right-5 z-40 p-3 rounded-full border shadow-lg cursor-pointer transition-transform hover:scale-105 active:scale-95 ${
          darkMode
            ? 'bg-[#141a26] border-[#2b364d] text-amber-400 hover:bg-[#1c2436]'
            : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-900 hover:bg-[#efe9dc]'
        }`}
        title="Back to top"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
      <SpeedInsights />
      <Analytics />
    </div>
  );
}

export default App;

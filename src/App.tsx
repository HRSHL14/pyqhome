import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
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
  'Current Affairs',
];

const INITIAL_FILTERS: FilterState = {
  search: '',
  exams: [],
  years: [],
  subjects: [],
  themes: [],
  microthemes: [],
  unattemptedOnly: false,
};

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('practice');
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
  const [visibleCount, setVisibleCount] = useState(25);
  const loadMoreRef = useRef<HTMLDivElement>(null);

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
    const counts = new Map<number, number>();
    ALL_QUESTIONS.forEach((q) => counts.set(q.year, (counts.get(q.year) || 0) + 1));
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
  }, []);

  const subjectGroups: DropdownGroup[] = useMemo(() => {
    const base =
      filters.years.length > 0
        ? ALL_QUESTIONS.filter((q) => filters.years.includes(String(q.year)))
        : ALL_QUESTIONS;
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
  }, [filters.years]);

  const themeGroups: DropdownGroup[] = useMemo(() => {
    let base = ALL_QUESTIONS;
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
  }, [filters.years, filters.subjects]);

  const microthemeGroups: DropdownGroup[] = useMemo(() => {
    let base = ALL_QUESTIONS;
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
  }, [filters.years, filters.subjects, filters.themes]);

  // Filtered Questions (using deferredSearch for zero-lag typing)
  const filteredQuestions = useMemo(() => {
    const qLower = deferredSearch.trim().toLowerCase();
    return ALL_QUESTIONS.filter((q) => {
      if (filters.exams.length > 0 && !filters.exams.includes(q.exam)) return false;
      if (filters.years.length > 0 && !filters.years.includes(String(q.year))) return false;
      if (filters.subjects.length > 0 && !filters.subjects.includes(q.subject)) return false;
      if (filters.themes.length > 0 && !filters.themes.includes(q.theme)) return false;
      if (filters.microthemes.length > 0 && !filters.microthemes.includes(q.microtheme))
        return false;
      if (filters.unattemptedOnly && attempts[q.id] !== undefined) return false;

      if (qLower) {
        const haystack = [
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
          .toLowerCase();
        if (!haystack.includes(qLower)) return false;
      }
      return true;
    });
  }, [filters.exams, filters.years, filters.subjects, filters.themes, filters.microthemes, filters.unattemptedOnly, deferredSearch, attempts]);

  // Reset progressive render window when filters change
  useEffect(() => {
    setVisibleCount(25);
  }, [filters.exams, filters.years, filters.subjects, filters.themes, filters.microthemes, filters.unattemptedOnly, deferredSearch]);

  const handleFiltersChange = useCallback((next: FilterState) => {
    setRandomIds(null);
    setFilters(next);
  }, []);

  const handlePickRandom15 = useCallback(() => {
    const pool = filteredQuestions.length > 0 ? filteredQuestions : ALL_QUESTIONS;
    const copy = [...pool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setRandomIds(copy.slice(0, 15).map((q) => q.id));
  }, [filteredQuestions]);

  const displayedQuestions = useMemo(() => {
    if (!randomIds) return filteredQuestions;
    const byId = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
    return randomIds
      .map((id) => byId.get(id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
  }, [randomIds, filteredQuestions]);

  // Automatically reveal more questions as user scrolls down
  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el || visibleCount >= displayedQuestions.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((c) => Math.min(displayedQuestions.length, c + 25));
        }
      },
      { rootMargin: '400px' }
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

    const q = ALL_QUESTIONS.find((item) => item.id === qId);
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
        onSelectTab={setActiveTab}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        bookmarkCount={bookmarks.length}
        mistakeCount={mistakeIds.length}
        attemptedCount={Object.keys(attempts).length}
        totalQuestions={ALL_QUESTIONS.length}
        onResetProgress={handleResetProgress}
      />

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-5">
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
              onStartTestFromFiltered={() => setActiveTab('tests')}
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
                className={`rounded-xl border px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm ${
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
                className={`rounded-2xl border p-10 text-center ${
                  darkMode
                    ? 'bg-[#131824] border-[#1f2937] text-slate-300'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <p className="text-base font-semibold mb-2">No matching questions found</p>
                <p className="text-sm text-slate-400 mb-4">
                  Try adjusting your search keywords or clearing some filters.
                </p>
                <button
                  onClick={() => setFilters(INITIAL_FILTERS)}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="space-y-4 pb-8">
                {visibleQuestions.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    selectedOption={attempts[q.id]}
                    onSelectOption={handleSelectOption}
                    onClearAttempt={handleClearAttempt}
                    isBookmarked={bookmarks.includes(q.id)}
                    onToggleBookmark={handleToggleBookmark}
                    darkMode={darkMode}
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
            onGoToPractice={() => setActiveTab('practice')}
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
            onExitToPractice={() => setActiveTab('practice')}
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
            onGoToPractice={() => setActiveTab('practice')}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView
            questions={ALL_QUESTIONS}
            attempts={attempts}
            darkMode={darkMode}
            onPracticeSubject={(sub) => {
              setFilters({ ...INITIAL_FILTERS, subjects: [sub] });
              setActiveTab('practice');
            }}
          />
        )}
      </main>
      <SpeedInsights />
      <Analytics />
    </div>
  );
}

export default App;

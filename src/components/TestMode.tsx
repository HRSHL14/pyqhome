import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Flag,
  CheckCircle2,
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Award,
  Calendar,
  SlidersHorizontal,
  Target,
  Timer,
  TrendingUp,
  Maximize2,
  Minimize2,
  AlertTriangle,
  Eraser,
  LayoutGrid,
  LogOut,
  X,
  Shuffle,
} from 'lucide-react';
import type { Question, Subject } from '../types/question';
import { QuestionCard } from './QuestionCard';

interface TestModeProps {
  allQuestions: Question[];
  filteredQuestions: Question[];
  darkMode: boolean;
  bookmarks: number[];
  onToggleBookmark: (id: number) => void;
  onExitToPractice: () => void;
  onRecordTestResults?: (wrongIds: number[], correctIds: number[]) => void;
}

type TestSource = 'year' | 'filtered';
type CustomTestType = 'sectional' | 'full';
type ReviewFilter = 'all' | 'wrong' | 'correct' | 'skipped' | 'marked';

const QUESTION_COUNTS = [15, 25, 50, 100] as const;
const TIME_LIMITS_MINS = [
  { label: 'Auto', value: 0 },
  { label: '15m', value: 15 },
  { label: '30m', value: 30 },
  { label: '60m', value: 60 },
  { label: '90m', value: 90 },
  { label: '120m', value: 120 },
] as const;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const SUBJECT_ORDER: Subject[] = [
  'History',
  'Geography',
  'Environment',
  'Economy',
  'Science & Tech',
  'Polity',
  'Current Affairs',
];

export const TestMode: React.FC<TestModeProps> = ({
  allQuestions,
  filteredQuestions,
  darkMode,
  bookmarks,
  onToggleBookmark,
  onExitToPractice,
  onRecordTestResults,
}) => {
  const allMcqQuestions = useMemo(
    () => allQuestions.filter((q) => !q.isDescriptive),
    [allQuestions]
  );

  const filteredMcqQuestions = useMemo(
    () => filteredQuestions.filter((q) => !q.isDescriptive),
    [filteredQuestions]
  );

  const isPracticeSubset =
    filteredMcqQuestions.length > 0 && filteredMcqQuestions.length < allMcqQuestions.length;

  const availableYears = useMemo(
    () => Array.from(new Set(allMcqQuestions.map((q) => q.year))).sort((a, b) => b - a),
    [allMcqQuestions]
  );

  const subjectCounts = useMemo(() => {
    const map = new Map<Subject, number>();
    SUBJECT_ORDER.forEach((s) => map.set(s, 0));
    allMcqQuestions.forEach((q) => {
      if (map.has(q.subject)) {
        map.set(q.subject, (map.get(q.subject) ?? 0) + 1);
      }
    });
    return map;
  }, [allMcqQuestions]);

  const [testSource, setTestSource] = useState<TestSource>('year');
  const [selectedYear, setSelectedYear] = useState<number>(() => availableYears[0] ?? 2026);
  const [customTestType, setCustomTestType] = useState<CustomTestType>('sectional');
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>(['History']);
  const [usePracticeFilters, setUsePracticeFilters] = useState(false);
  const [questionCount, setQuestionCount] = useState<number>(25);
  const [customMinutes, setCustomMinutes] = useState<number>(0); // 0 = auto
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [frozenQuestions, setFrozenQuestions] = useState<Question[] | null>(null);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [markedReview, setMarkedReview] = useState<number[]>([]);
  const [visitedIds, setVisitedIds] = useState<number[]>([]);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  const poolQuestions = useMemo(() => {
    if (testSource === 'year') {
      return allMcqQuestions.filter((q) => q.year === selectedYear);
    }
    if (usePracticeFilters && isPracticeSubset) {
      return filteredMcqQuestions;
    }
    if (customTestType === 'sectional') {
      if (selectedSubjects.length === 0) return [];
      return allMcqQuestions.filter((q) => selectedSubjects.includes(q.subject));
    }
    return allMcqQuestions;
  }, [
    testSource,
    selectedYear,
    usePracticeFilters,
    isPracticeSubset,
    filteredMcqQuestions,
    customTestType,
    selectedSubjects,
    allMcqQuestions,
  ]);

  const plannedQuestionCount = useMemo(() => {
    if (testSource === 'year') return poolQuestions.length;
    return Math.min(questionCount, poolQuestions.length);
  }, [testSource, questionCount, poolQuestions.length]);

  const activeQuestions = useMemo(() => {
    if (frozenQuestions) return frozenQuestions;
    if (testSource === 'year') return poolQuestions;
    return poolQuestions.slice(0, plannedQuestionCount);
  }, [frozenQuestions, testSource, poolQuestions, plannedQuestionCount]);

  const initialDurationSeconds = useMemo(() => {
    if (testSource === 'year') return 2 * 60 * 60; // 2 hours
    if (customMinutes > 0) return customMinutes * 60;
    if (plannedQuestionCount === 100) return 2 * 60 * 60;
    return Math.max(60, plannedQuestionCount * 72);
  }, [testSource, customMinutes, plannedQuestionCount]);

  const [secondsLeft, setSecondsLeft] = useState(initialDurationSeconds);

  useEffect(() => {
    if (!started) {
      setSecondsLeft(initialDurationSeconds);
    }
  }, [initialDurationSeconds, started]);

  // Track fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Track visited questions
  useEffect(() => {
    if (!started || activeQuestions.length === 0) return;
    const qId = activeQuestions[currentIndex]?.id;
    if (qId !== undefined) {
      setVisitedIds((prev) => (prev.includes(qId) ? prev : [...prev, qId]));
    }
  }, [started, currentIndex, activeQuestions]);

  // Countdown timer
  useEffect(() => {
    if (!started || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setConfirmSubmitOpen(false);
          setSubmitted(true);
          if (document.fullscreenElement) {
            document.exitFullscreen?.().catch(() => {});
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted]);

  // Keyboard navigation
  useEffect(() => {
    if (!started || confirmSubmitOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [started, confirmSubmitOpen, activeQuestions.length]);

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const scoreSummary = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unverifiedAttempted = 0;
    let skipped = 0;

    const bySubject = new Map<
      Subject,
      { total: number; attempted: number; correct: number; wrong: number }
    >();

    activeQuestions.forEach((q) => {
      if (!bySubject.has(q.subject)) {
        bySubject.set(q.subject, { total: 0, attempted: 0, correct: 0, wrong: 0 });
      }
      const subStat = bySubject.get(q.subject)!;
      subStat.total++;

      const sel = answers[q.id];
      if (sel === undefined) {
        skipped++;
      } else {
        subStat.attempted++;
        if (q.correctOption === undefined) {
          unverifiedAttempted++;
        } else if (sel === q.correctOption) {
          correct++;
          subStat.correct++;
        } else {
          wrong++;
          subStat.wrong++;
        }
      }
    });

    const netScore = correct - wrong * 0.25;
    const verifiableTotal = activeQuestions.filter((q) => q.correctOption !== undefined).length;
    const checkedAttempted = correct + wrong;
    const accuracy = checkedAttempted > 0 ? Math.round((correct / checkedAttempted) * 100) : 0;
    const scorePct =
      verifiableTotal > 0 ? Math.max(0, Math.round((netScore / verifiableTotal) * 100)) : 0;
    const timeUsedSeconds = Math.max(0, initialDurationSeconds - secondsLeft);

    const subjectRows = SUBJECT_ORDER.filter((s) => bySubject.has(s)).map((sub) => {
      const st = bySubject.get(sub)!;
      const subNet = st.correct - st.wrong * 0.25;
      const subChecked = st.correct + st.wrong;
      const subAcc = subChecked > 0 ? Math.round((st.correct / subChecked) * 100) : 0;
      return { subject: sub, ...st, net: subNet, accuracy: subAcc };
    });

    return {
      correct,
      wrong,
      unverifiedAttempted,
      skipped,
      netScore,
      verifiableTotal,
      accuracy,
      scorePct,
      timeUsedSeconds,
      subjectRows,
    };
  }, [answers, activeQuestions, initialDurationSeconds, secondsLeft]);

  const reviewIndices = useMemo(() => {
    if (!submitted || reviewFilter === 'all') {
      return activeQuestions.map((_, idx) => idx);
    }
    return activeQuestions.reduce<number[]>((acc, q, idx) => {
      const sel = answers[q.id];
      if (
        reviewFilter === 'wrong' &&
        sel !== undefined &&
        q.correctOption !== undefined &&
        sel !== q.correctOption
      ) {
        acc.push(idx);
      } else if (
        reviewFilter === 'correct' &&
        sel !== undefined &&
        q.correctOption !== undefined &&
        sel === q.correctOption
      ) {
        acc.push(idx);
      } else if (reviewFilter === 'skipped' && sel === undefined) {
        acc.push(idx);
      } else if (reviewFilter === 'marked' && markedReview.includes(q.id)) {
        acc.push(idx);
      }
      return acc;
    }, []);
  }, [submitted, reviewFilter, activeQuestions, answers, markedReview]);

  const toggleSubject = (subject: Subject) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    );
  };

  const handleSelectCustomType = (type: CustomTestType) => {
    setCustomTestType(type);
    setUsePracticeFilters(false);
    if (type === 'full') {
      setQuestionCount(100);
      setCustomMinutes(120);
    } else {
      setQuestionCount(25);
      setCustomMinutes(0);
      if (selectedSubjects.length === 0) {
        setSelectedSubjects(['History']);
      }
    }
  };

  const buildQuestionsForStart = (): Question[] => {
    if (testSource === 'year') return poolQuestions;
    const base = shuffleQuestions ? shuffleArray(poolQuestions) : poolQuestions;
    const targetCount = Math.min(questionCount, base.length);
    if (customTestType === 'full' && !usePracticeFilters && targetCount > 0 && targetCount < base.length) {
      const bySub = new Map<Subject, Question[]>();
      SUBJECT_ORDER.forEach((s) => bySub.set(s, []));
      base.forEach((q) => {
        if (bySub.has(q.subject)) bySub.get(q.subject)!.push(q);
      });
      const total = base.length;
      const picked: Question[] = [];
      const usedIds = new Set<number>();
      SUBJECT_ORDER.forEach((s) => {
        const list = bySub.get(s) ?? [];
        const quota = Math.round((list.length / total) * targetCount);
        list.slice(0, quota).forEach((q) => {
          if (picked.length < targetCount && !usedIds.has(q.id)) {
            picked.push(q);
            usedIds.add(q.id);
          }
        });
      });
      if (picked.length < targetCount) {
        for (const q of base) {
          if (picked.length >= targetCount) break;
          if (!usedIds.has(q.id)) {
            picked.push(q);
            usedIds.add(q.id);
          }
        }
      }
      return shuffleQuestions ? shuffleArray(picked) : picked;
    }
    return base.slice(0, targetCount);
  };

  const handleStartTest = () => {
    const chosen = buildQuestionsForStart();
    if (chosen.length === 0) return;
    setFrozenQuestions(chosen);
    setAnswers({});
    setMarkedReview([]);
    setVisitedIds(chosen[0] ? [chosen[0].id] : []);
    setCurrentIndex(0);
    setSubmitted(false);
    setReviewFilter('all');
    setConfirmSubmitOpen(false);
    setSecondsLeft(initialDurationSeconds);
    setStarted(true);
    document.documentElement.requestFullscreen?.().catch(() => {});
  };

  const handleFinalizeSubmit = () => {
    setConfirmSubmitOpen(false);
    setSubmitted(true);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Sync CBT wrong/correct answers with Mistake Bank on submit (manual or timeout)
  useEffect(() => {
    if (!submitted || !onRecordTestResults) return;
    const wrongIds: number[] = [];
    const correctIds: number[] = [];
    activeQuestions.forEach((q) => {
      const sel = answers[q.id];
      if (sel === undefined || q.correctOption === undefined) return;
      if (sel === q.correctOption) correctIds.push(q.id);
      else wrongIds.push(q.id);
    });
    if (wrongIds.length > 0 || correctIds.length > 0) {
      onRecordTestResults(wrongIds, correctIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted]);

  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

  const handleBackToSetup = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    setConfirmExitOpen(false);
    setConfirmSubmitOpen(false);
    setStarted(false);
    setFrozenQuestions(null);
    setSubmitted(false);
    setAnswers({});
    setMarkedReview([]);
    setVisitedIds([]);
    setReviewFilter('all');
    setCurrentIndex(0);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
  };

  const handleSelectOption = (qId: number, optIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleClearResponse = (qId: number) => {
    if (submitted) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
  };

  const toggleReview = (qId: number) => {
    setMarkedReview((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  // 1. Setup Screen (Clean, minimal PYQ Project style)
  if (!started) {
    const durationMins = Math.round(initialDurationSeconds / 60);
    const durationLabel =
      durationMins >= 60
        ? `${Math.floor(durationMins / 60)} hr${durationMins % 60 ? ` ${durationMins % 60}m` : 's'}`
        : `${durationMins} min`;

    return (
      <div
        className={`rounded-md border overflow-hidden max-w-3xl mx-auto ${
          darkMode
            ? 'bg-[#111622] border-[#232b3d] text-slate-100'
            : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900 shadow-sm'
        }`}
      >
        {/* Header + Segmented Mode Switcher */}
        <div
          className={`px-3.5 sm:px-5 py-3.5 sm:py-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            darkMode ? 'border-[#1e2636]' : 'border-[#e6dfd1]'
          }`}
        >
          <div>
            <h2 className="text-base sm:text-lg font-bold">PYQ Mock Tests</h2>
            <p className="text-xs text-slate-400">
              Full-screen CBT • +1 / −0.25 MPSC marking
            </p>
          </div>

          <div
            className={`grid grid-cols-2 sm:inline-flex w-full sm:w-auto p-1 rounded-md border text-xs font-medium ${
              darkMode
                ? 'bg-[#0b0e14] border-[#232b3d]'
                : 'bg-[#f2ede3] border-[#e6dfd1]'
            }`}
          >
            <button
              type="button"
              onClick={() => setTestSource('year')}
              className={`px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-md flex items-center justify-center gap-1.5 cursor-pointer ${
                testSource === 'year'
                  ? darkMode
                    ? 'bg-[#1c2436] text-amber-400 font-semibold'
                    : 'bg-[#fdfbf7] text-slate-900 shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Year Paper</span>
            </button>
            <button
              type="button"
              onClick={() => setTestSource('filtered')}
              className={`px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-md flex items-center justify-center gap-1.5 cursor-pointer ${
                testSource === 'filtered'
                  ? darkMode
                    ? 'bg-[#1c2436] text-amber-400 font-semibold'
                    : 'bg-[#fdfbf7] text-slate-900 shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Sectional / Full</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-3.5 sm:p-5 space-y-4">
          {testSource === 'year' ? (
            <div
              className={`rounded-md border divide-y ${
                darkMode
                  ? 'bg-[#0d121c] border-[#1f2937] divide-[#1b2232]'
                  : 'bg-[#f7f3eb] border-[#e6dfd1] divide-[#e6dfd1]'
              }`}
            >
              {availableYears.map((yr) => {
                const count = allMcqQuestions.filter((q) => q.year === yr).length;
                const isSelected = selectedYear === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer ${
                      isSelected
                        ? darkMode
                          ? 'bg-amber-500/10'
                          : 'bg-amber-50'
                        : darkMode
                        ? 'hover:bg-white/[0.02]'
                        : 'hover:bg-[#fdfbf7]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? 'bg-amber-400' : 'bg-slate-600'
                        }`}
                      />
                      <div>
                        <div
                          className={`text-sm font-semibold ${
                            isSelected ? 'text-amber-400' : ''
                          }`}
                        >
                          MPSC Rajyaseva Pre {yr}
                        </div>
                        <div className="text-xs text-slate-400">
                          GS Paper I • {count} Questions • 2 Hours
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-md border ${
                        isSelected
                          ? 'border-amber-500/50 text-amber-400 bg-amber-500/10'
                          : darkMode
                          ? 'border-[#252f42] text-slate-400'
                          : 'border-[#d9d0be] text-slate-600'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              className={`rounded-md border p-4 space-y-4 ${
                darkMode
                  ? 'bg-[#0d121c] border-[#1f2937]'
                  : 'bg-[#f7f3eb] border-[#e6dfd1]'
              }`}
            >
              {/* Sectional vs Full-Length */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">Build Custom Mock Test</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {plannedQuestionCount} Questions • {durationLabel} time limit • +1 / −0.25 marking
                  </div>
                </div>

                <div
                  className={`grid grid-cols-2 sm:inline-flex w-full sm:w-auto p-1 rounded-md border text-xs font-medium ${
                    darkMode
                      ? 'bg-[#0b0e14] border-[#232b3d]'
                      : 'bg-[#efe9dc] border-[#dfd7c5]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectCustomType('sectional')}
                    className={`px-3 py-2 sm:py-1.5 rounded-md text-center cursor-pointer ${
                      customTestType === 'sectional' && !usePracticeFilters
                        ? darkMode
                          ? 'bg-[#1c2436] text-amber-400 font-semibold'
                          : 'bg-[#fdfbf7] text-slate-900 shadow-sm font-semibold'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Sectional
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectCustomType('full')}
                    className={`px-3 py-1.5 rounded-md cursor-pointer ${
                      customTestType === 'full' && !usePracticeFilters
                        ? darkMode
                          ? 'bg-[#1c2436] text-amber-400 font-semibold'
                          : 'bg-[#fdfbf7] text-slate-900 shadow-sm font-semibold'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Full-Length
                  </button>
                </div>
              </div>

              {/* Practice Filters Option */}
              {isPracticeSubset && (
                <div
                  className={`px-3 py-2 rounded-md border flex flex-wrap items-center justify-between gap-2 text-xs ${
                    usePracticeFilters
                      ? darkMode
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                        : 'bg-amber-50 border-amber-300 text-amber-900'
                      : darkMode
                      ? 'bg-[#111622] border-[#232b3d] text-slate-300'
                      : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-700'
                  }`}
                >
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={usePracticeFilters}
                      onChange={(e) => setUsePracticeFilters(e.target.checked)}
                      className="accent-amber-500 cursor-pointer"
                    />
                    <span>
                      Use current Practice filters ({filteredMcqQuestions.length} MCQs)
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={onExitToPractice}
                    className="text-sky-500 hover:text-sky-400 underline underline-offset-2 cursor-pointer"
                  >
                    Adjust Filters
                  </button>
                </div>
              )}

              {/* Subject Picker for Sectional */}
              {customTestType === 'sectional' && !usePracticeFilters && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-400">Select Subject(s)</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedSubjects([...SUBJECT_ORDER])}
                        className="text-amber-500 hover:text-amber-400 cursor-pointer"
                      >
                        All
                      </button>
                      <span className="text-slate-500">|</span>
                      <button
                        type="button"
                        onClick={() => setSelectedSubjects([])}
                        className="text-slate-400 hover:text-slate-300 cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECT_ORDER.map((sub) => {
                      const active = selectedSubjects.includes(sub);
                      const count = subjectCounts.get(sub) ?? 0;
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => toggleSubject(sub)}
                          className={`px-2.5 py-1.5 rounded-md text-xs font-medium border flex items-center gap-1.5 cursor-pointer ${
                            active
                              ? darkMode
                                ? 'bg-amber-500/15 border-amber-500/60 text-amber-300'
                                : 'bg-amber-100 border-amber-400 text-amber-900'
                              : darkMode
                              ? 'bg-[#111622] border-[#252f42] text-slate-300 hover:border-slate-500'
                              : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-700 hover:border-amber-400'
                          }`}
                        >
                          <span>{sub}</span>
                          <span className="text-[11px] opacity-70">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {customTestType === 'full' && !usePracticeFilters && (
                <div
                  className={`px-3 py-2 rounded-md border text-xs ${
                    darkMode
                      ? 'bg-[#111622] border-[#232b3d] text-slate-300'
                      : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-600'
                  }`}
                >
                  Draws a balanced mix across all 7 Prelims subjects from your {allMcqQuestions.length} PYQs.
                </div>
              )}

              {/* Question Count, Time Limit & Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-slate-400">Questions</div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUESTION_COUNTS.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setQuestionCount(n)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer ${
                          questionCount === n
                            ? darkMode
                              ? 'bg-amber-500/15 border-amber-500/60 text-amber-300'
                              : 'bg-amber-100 border-amber-400 text-amber-900'
                            : darkMode
                            ? 'bg-[#111622] border-[#252f42] text-slate-300'
                            : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-700'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-slate-400">Time Limit</div>
                  <div className="flex flex-wrap gap-1.5">
                    {TIME_LIMITS_MINS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setCustomMinutes(opt.value)}
                        className={`px-2 py-1 rounded-md text-xs font-medium border cursor-pointer ${
                          customMinutes === opt.value
                            ? darkMode
                              ? 'bg-amber-500/15 border-amber-500/60 text-amber-300'
                              : 'bg-amber-100 border-amber-400 text-amber-900'
                            : darkMode
                            ? 'bg-[#111622] border-[#252f42] text-slate-300'
                            : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-slate-400">Question Order</div>
                  <button
                    type="button"
                    onClick={() => setShuffleQuestions((v) => !v)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border inline-flex items-center gap-1.5 cursor-pointer ${
                      shuffleQuestions
                        ? darkMode
                          ? 'bg-amber-500/15 border-amber-500/60 text-amber-300'
                          : 'bg-amber-100 border-amber-400 text-amber-900'
                        : darkMode
                        ? 'bg-[#111622] border-[#252f42] text-slate-300'
                        : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-700'
                    }`}
                  >
                    <Shuffle className="w-3 h-3" />
                    <span>{shuffleQuestions ? 'Shuffled' : 'In Order'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Footer Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <p className="text-[11px] sm:text-xs text-slate-400">
              Starts in strict fullscreen • Auto-submits at 00:00:00 • No paper switching mid-exam
            </p>

            <div className="flex items-center gap-2 w-full sm:w-auto sm:ml-auto">
              <button
                type="button"
                onClick={onExitToPractice}
                className={`px-3.5 py-2.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium border cursor-pointer shrink-0 ${
                  darkMode
                    ? 'border-[#263044] text-slate-300 hover:bg-white/5'
                    : 'border-[#d9d0be] text-slate-700 hover:bg-[#efe9dc]'
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartTest}
                disabled={plannedQuestionCount === 0}
                className="flex-1 sm:flex-none justify-center px-4 py-2.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {testSource === 'year'
                  ? `Start ${selectedYear} CBT`
                  : `Start ${customTestType === 'full' && !usePracticeFilters ? 'Full-Length' : 'Sectional'} CBT (${plannedQuestionCount} Qs)`}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = activeQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const notAnsweredVisitedCount = visitedIds.filter(
    (id) => answers[id] === undefined && !markedReview.includes(id)
  ).length;
  const notVisitedCount = Math.max(0, activeQuestions.length - visitedIds.length);
  const progressPct = Math.round((answeredCount / activeQuestions.length) * 100);

  // 2. Strict Full-Screen CBT Mode (while exam is active and not yet submitted)
  if (!submitted) {
    return (
      <div
        className={`fixed inset-0 z-50 flex flex-col overflow-hidden ${
          darkMode ? 'bg-[#0b0e14] text-slate-100' : 'bg-[#faf8f3] text-slate-900'
        }`}
      >
        {/* CBT Top Bar (No Change Paper, No Site Nav) */}
        <header
          className={`shrink-0 border-b px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3 ${
            darkMode ? 'bg-[#111622] border-[#1f2937]' : 'bg-[#fdfbf7] border-[#e6dfd1]'
          }`}
        >
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg p-0.5 border shrink-0 ${darkMode ? 'bg-white border-slate-200/80' : 'bg-[#fdfbf7] border-[#e6dfd1]'}`}>
              <img src="/mpsc-logo.png" alt="MPSC" className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0 hidden sm:block">
              <div className="text-sm sm:text-base font-bold truncate">
                {testSource === 'year'
                  ? `MPSC Rajyaseva Pre ${selectedYear} — CBT`
                  : customTestType === 'full' && !usePracticeFilters
                  ? 'MPSC Full-Length CBT'
                  : 'MPSC Sectional CBT'}
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                GS Paper I • +1 / −0.25 Marking
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div
              className={`px-2 sm:px-3 py-1.5 rounded-md border flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-base font-bold ${
                secondsLeft < 300
                  ? 'bg-rose-500/15 border-rose-500 text-rose-400 animate-pulse'
                  : darkMode
                  ? 'bg-[#0c1018] border-[#263044] text-amber-400'
                  : 'bg-amber-50 border-amber-300 text-amber-700'
              }`}
            >
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>{formatTime(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              className={`p-2 rounded-lg border cursor-pointer hidden sm:flex ${
                darkMode
                  ? 'bg-[#0c1018] border-[#263044] text-slate-300 hover:text-white'
                  : 'bg-[#f2ede3] border-[#d9d0be] text-slate-700'
              }`}
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className={`lg:hidden p-2 rounded-lg border cursor-pointer flex items-center gap-1 text-xs font-medium ${
                darkMode
                  ? 'bg-[#0c1018] border-[#263044] text-slate-200'
                  : 'bg-[#f2ede3] border-[#d9d0be] text-slate-800'
              }`}
              title="Open Question Palette"
              aria-label="Open Question Palette"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setConfirmExitOpen(true)}
              className={`p-2 sm:px-3.5 sm:py-2 rounded-md border font-semibold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer ${
                darkMode
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20'
                  : 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
              title="Exit CBT Test"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Exit</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="px-3 sm:px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span className="hidden sm:inline">Submit Exam</span>
              <span className="sm:hidden">Submit</span>
            </button>
          </div>
        </header>

        {/* Progress Strip */}
        <div className={`h-1 w-full shrink-0 ${darkMode ? 'bg-[#1a2234]' : 'bg-[#e8e1d3]'}`}>
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* CBT Main Split Workspace */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-4 overflow-hidden">
          {/* Left 3 Cols: Question Area + Bottom CBT Controls */}
          <div className="lg:col-span-3 flex flex-col min-h-0">
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="max-w-3xl mx-auto">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span>
                    Question <strong className={darkMode ? 'text-white' : 'text-slate-900'}>{currentIndex + 1}</strong> of {activeQuestions.length}
                  </span>
                  <span>
                    Attempted: <strong className="text-amber-400">{answeredCount}</strong> / {activeQuestions.length}
                  </span>
                </div>

                <QuestionCard
                  question={currentQuestion}
                  selectedOption={answers[currentQuestion.id]}
                  onSelectOption={handleSelectOption}
                  isBookmarked={bookmarks.includes(currentQuestion.id)}
                  onToggleBookmark={onToggleBookmark}
                  darkMode={darkMode}
                  mode="test"
                  showAnswerInTest={false}
                  displayNumber={currentIndex + 1}
                />
              </div>
            </div>

            {/* Classic CBT Bottom Action Bar */}
            <div
              className={`shrink-0 border-t px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                darkMode ? 'bg-[#111622] border-[#1f2937]' : 'bg-[#fdfbf7] border-[#e6dfd1]'
              }`}
            >
              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleClearResponse(currentQuestion.id)}
                  disabled={answers[currentQuestion.id] === undefined}
                  className={`px-2.5 sm:px-3 py-2 rounded-md border text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 ${
                    darkMode
                      ? 'border-[#283349] text-slate-300 hover:bg-white/5'
                      : 'border-[#d9d0be] text-slate-700 hover:bg-[#efe9dc]'
                  }`}
                >
                  <Eraser className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">Clear</span>
                  <span className="hidden sm:inline">Clear Response</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    toggleReview(currentQuestion.id);
                    if (currentIndex < activeQuestions.length - 1) {
                      setCurrentIndex((i) => i + 1);
                    }
                  }}
                  className={`px-2.5 sm:px-3 py-2 rounded-md border text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer ${
                    markedReview.includes(currentQuestion.id)
                      ? 'bg-purple-500/20 border-purple-500 text-purple-300'
                      : darkMode
                      ? 'border-[#283349] text-slate-300 hover:bg-white/5'
                      : 'border-[#d9d0be] text-slate-700 hover:bg-[#efe9dc]'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">
                    {markedReview.includes(currentQuestion.id) ? 'Unmark' : 'Review & Next'}
                  </span>
                  <span className="hidden sm:inline">
                    {markedReview.includes(currentQuestion.id)
                      ? 'Unmark Review'
                      : 'Mark for Review & Next'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  disabled={currentIndex === 0}
                  className={`px-3.5 py-2 rounded-md border text-xs sm:text-sm font-medium flex items-center gap-1 cursor-pointer disabled:opacity-40 ${
                    darkMode
                      ? 'border-[#283349] text-slate-200 hover:bg-white/5'
                      : 'border-[#d9d0be] text-slate-800 hover:bg-[#efe9dc]'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))
                  }
                  disabled={currentIndex === activeQuestions.length - 1}
                  className="px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs sm:text-sm flex items-center gap-1 cursor-pointer disabled:opacity-40"
                >
                  <span>Save &amp; Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Col: CBT Question Palette Sidebar */}
          <aside
            className={`hidden lg:flex flex-col border-l min-h-0 ${
              darkMode ? 'bg-[#111622] border-[#1f2937]' : 'bg-[#fdfbf7] border-[#e6dfd1]'
            }`}
          >
            <div className="p-4 border-b border-slate-700/30">
              <h4 className="text-sm font-bold mb-3">Question Palette</h4>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-emerald-500/20 border border-emerald-500 text-emerald-400 font-bold flex items-center justify-center">
                    {answeredCount}
                  </span>
                  <span className="text-slate-400">Answered</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-rose-500/15 border border-rose-500/60 text-rose-400 font-bold flex items-center justify-center">
                    {notAnsweredVisitedCount}
                  </span>
                  <span className="text-slate-400">Not Answered</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-purple-500/20 border border-purple-500 text-purple-300 font-bold flex items-center justify-center">
                    {markedReview.length}
                  </span>
                  <span className="text-slate-400">Marked</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-slate-600/30 border border-slate-500/60 text-slate-300 font-bold flex items-center justify-center">
                    {notVisitedCount}
                  </span>
                  <span className="text-slate-400">Not Visited</span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-5 gap-2">
                {activeQuestions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAnswered = answers[q.id] !== undefined;
                  const isReview = markedReview.includes(q.id);
                  const isVisited = visitedIds.includes(q.id);

                  let btnClass = darkMode
                    ? 'bg-[#1a2234] border-[#2b364f] text-slate-400'
                    : 'bg-[#f2ede3] border-[#d9d0be] text-slate-600';

                  if (isReview) {
                    btnClass = 'bg-purple-500/20 border-purple-500 text-purple-300';
                  } else if (isAnswered) {
                    btnClass = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                  } else if (isVisited) {
                    btnClass = 'bg-rose-500/15 border-rose-500/60 text-rose-300';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-9 rounded-lg border text-xs font-semibold cursor-pointer ${btnClass} ${
                        isCurrent ? 'ring-2 ring-amber-400' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* Mobile CBT Question Palette Sheet */}
        {mobilePaletteOpen && (
          <div className="fixed inset-0 z-[55] lg:hidden bg-black/65 flex items-end">
            <div
              className={`w-full max-h-[80vh] rounded-t-md border-t flex flex-col overflow-hidden ${
                darkMode
                  ? 'bg-[#111622] border-[#263044] text-slate-100'
                  : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
              }`}
            >
              <div className="px-4 py-3 border-b border-slate-700/30 flex items-center justify-between">
                <span className="text-sm font-bold">
                  Question Palette ({answeredCount}/{activeQuestions.length} answered)
                </span>
                <button
                  type="button"
                  onClick={() => setMobilePaletteOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Close palette"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="px-4 py-2.5 border-b border-slate-700/20 grid grid-cols-2 gap-1.5 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-sm bg-emerald-500/20 border border-emerald-500 text-emerald-500 flex items-center justify-center font-bold">{answeredCount}</span>
                  <span>Answered</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-sm bg-rose-500/15 border border-rose-500/60 text-rose-500 flex items-center justify-center font-bold">{notAnsweredVisitedCount}</span>
                  <span>Not Answered</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-sm bg-purple-500/20 border border-purple-500 text-purple-500 flex items-center justify-center font-bold">{markedReview.length}</span>
                  <span>Marked</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className={`w-4 h-4 rounded-sm border flex items-center justify-center font-bold ${darkMode ? 'bg-[#1a2234] border-[#2b364f] text-slate-400' : 'bg-[#f2ede3] border-[#d9d0be] text-slate-600'}`}>{notVisitedCount}</span>
                  <span>Not Visited</span>
                </span>
              </div>
              <div className="p-4 overflow-y-auto">
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
                  {activeQuestions.map((q, idx) => {
                    const isCurrent = idx === currentIndex;
                    const isAnswered = answers[q.id] !== undefined;
                    const isReview = markedReview.includes(q.id);
                    const isVisited = visitedIds.includes(q.id);

                    let btnClass = darkMode
                      ? 'bg-[#1a2234] border-[#2b364f] text-slate-400'
                      : 'bg-[#f2ede3] border-[#d9d0be] text-slate-600';

                    if (isReview) {
                      btnClass = 'bg-purple-500/20 border-purple-500 text-purple-300';
                    } else if (isAnswered) {
                      btnClass = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                    } else if (isVisited) {
                      btnClass = 'bg-rose-500/15 border-rose-500/60 text-rose-300';
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setMobilePaletteOpen(false);
                        }}
                        className={`h-9 rounded-lg border text-xs font-semibold cursor-pointer ${btnClass} ${
                          isCurrent ? 'ring-2 ring-amber-400' : ''
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Confirm Exit Modal */}
        {confirmExitOpen && (
          <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div
              className={`max-w-md w-full rounded-md border p-6 shadow-2xl ${
                darkMode
                  ? 'bg-[#131824] border-[#263044] text-slate-100'
                  : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-md bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  <LogOut className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Exit CBT Exam?</h3>
                  <p className="text-xs text-slate-400">
                    Your current progress ({answeredCount}/{activeQuestions.length} answered) will not be submitted.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmExitOpen(false)}
                  className={`px-4 py-2 rounded-md border text-sm font-medium cursor-pointer ${
                    darkMode
                      ? 'border-[#283349] text-slate-300 hover:bg-white/5'
                      : 'border-[#d9d0be] text-slate-700 hover:bg-[#efe9dc]'
                  }`}
                >
                  Continue Exam
                </button>
                <button
                  type="button"
                  onClick={handleBackToSetup}
                  className="px-4 py-2 rounded-md bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm cursor-pointer"
                >
                  Exit Exam
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Confirm Submit Modal */}
        {confirmSubmitOpen && (
          <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div
              className={`max-w-md w-full rounded-md border p-6 shadow-2xl ${
                darkMode
                  ? 'bg-[#131824] border-[#263044] text-slate-100'
                  : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-md bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Submit CBT Exam?</h3>
                  <p className="text-xs text-slate-400">
                    Time remaining: {formatTime(secondsLeft)}
                  </p>
                </div>
              </div>

              <div
                className={`grid grid-cols-3 gap-2.5 p-3.5 rounded-md border text-center mb-5 ${
                  darkMode ? 'bg-[#0d121c] border-[#232d40]' : 'bg-[#f7f3eb] border-[#e6dfd1]'
                }`}
              >
                <div>
                  <div className="text-lg font-bold text-emerald-400">{answeredCount}</div>
                  <div className="text-[11px] text-slate-400">Answered</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-rose-400">
                    {activeQuestions.length - answeredCount}
                  </div>
                  <div className="text-[11px] text-slate-400">Unanswered</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-purple-400">{markedReview.length}</div>
                  <div className="text-[11px] text-slate-400">Marked</div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  className={`px-4 py-2 rounded-md border text-sm font-medium cursor-pointer ${
                    darkMode
                      ? 'border-[#283349] text-slate-300 hover:bg-white/5'
                      : 'border-[#d9d0be] text-slate-700 hover:bg-[#efe9dc]'
                  }`}
                >
                  Resume Exam
                </button>
                <button
                  type="button"
                  onClick={handleFinalizeSubmit}
                  className="px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
                >
                  Yes, Submit Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 3. Post-Submit Scorecard & Solution Review Mode
  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div
        className={`rounded-md border px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
          darkMode
            ? 'bg-[#131824] border-[#1f2937] text-slate-100'
            : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
        }`}
      >
        <div className="text-sm font-semibold">
          {testSource === 'year'
            ? `MPSC Rajyaseva Pre ${selectedYear} — Solution Review`
            : 'Filtered CBT — Solution Review'}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleBackToSetup}
            className={`px-3.5 py-1.5 rounded-md border text-xs font-medium cursor-pointer ${
              darkMode
                ? 'border-[#283349] text-slate-300 hover:bg-white/5'
                : 'border-[#d9d0be] text-slate-700 hover:bg-[#efe9dc]'
            }`}
          >
            All Year Tests
          </button>
          <button
            type="button"
            onClick={handleStartTest}
            className="px-4 py-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake Exam
          </button>
        </div>
      </div>

      {/* Enhanced Scorecard */}
      <div
        className={`rounded-md border p-5 sm:p-6 space-y-5 ${
          darkMode
            ? 'bg-[#131824] border-emerald-500/35 text-slate-100'
            : 'bg-[#fdfbf7] border-emerald-300 text-slate-900 shadow-sm'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">
                {testSource === 'year'
                  ? `Rajyaseva Pre ${selectedYear} — Scorecard`
                  : 'CBT Scorecard'}
              </h3>
              <p className="text-xs text-slate-400">MPSC Prelims Marking (+1 / -0.25)</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span
              className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 ${
                darkMode ? 'bg-[#0e131d] border-[#252f42]' : 'bg-[#f7f3eb] border-[#e6dfd1]'
              }`}
            >
              <Timer className="w-3.5 h-3.5 text-sky-400" />
              Time Used: <strong>{formatTime(scoreSummary.timeUsedSeconds)}</strong>
            </span>
            <span
              className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 ${
                darkMode ? 'bg-[#0e131d] border-[#252f42]' : 'bg-[#f7f3eb] border-[#e6dfd1]'
              }`}
            >
              <Target className="w-3.5 h-3.5 text-emerald-400" />
              Accuracy: <strong>{scoreSummary.accuracy}%</strong>
            </span>
            <span
              className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 ${
                darkMode ? 'bg-[#0e131d] border-[#252f42]' : 'bg-[#f7f3eb] border-[#e6dfd1]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              Score: <strong>{scoreSummary.scorePct}%</strong>
            </span>
          </div>
        </div>

        {/* 5 KPI Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          <div
            className={`p-3.5 rounded-md border ${
              darkMode ? 'bg-[#0d121c] border-amber-500/30' : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="text-2xl font-extrabold text-amber-400">
              {scoreSummary.netScore.toFixed(2)}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Net Score (/{scoreSummary.verifiableTotal})
            </div>
          </div>
          <div
            className={`p-3.5 rounded-md border ${
              darkMode ? 'bg-[#0d121c] border-emerald-500/25' : 'bg-emerald-50 border-emerald-200'
            }`}
          >
            <div className="text-2xl font-extrabold text-emerald-400">{scoreSummary.correct}</div>
            <div className="text-xs text-slate-400 mt-0.5">Correct (+1)</div>
          </div>
          <div
            className={`p-3.5 rounded-md border ${
              darkMode ? 'bg-[#0d121c] border-rose-500/25' : 'bg-rose-50 border-rose-200'
            }`}
          >
            <div className="text-2xl font-extrabold text-rose-400">{scoreSummary.wrong}</div>
            <div className="text-xs text-slate-400 mt-0.5">Wrong (-0.25)</div>
          </div>
          <div
            className={`p-3.5 rounded-md border ${
              darkMode ? 'bg-[#0d121c] border-[#232d40]' : 'bg-[#f7f3eb] border-[#e6dfd1]'
            }`}
          >
            <div className="text-2xl font-extrabold text-slate-300">{scoreSummary.skipped}</div>
            <div className="text-xs text-slate-400 mt-0.5">Skipped</div>
          </div>
          <div
            className={`p-3.5 rounded-md border ${
              darkMode ? 'bg-[#0d121c] border-sky-500/25' : 'bg-sky-50 border-sky-200'
            }`}
          >
            <div className="text-2xl font-extrabold text-sky-400">
              {scoreSummary.unverifiedAttempted}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Key Pending</div>
          </div>
        </div>

        {/* Stacked Breakdown Bar */}
        <div className="h-2.5 rounded-full overflow-hidden flex bg-slate-700/30">
          {scoreSummary.correct > 0 && (
            <div
              className="bg-emerald-500 h-full"
              style={{ width: `${(scoreSummary.correct / activeQuestions.length) * 100}%` }}
            />
          )}
          {scoreSummary.wrong > 0 && (
            <div
              className="bg-rose-500 h-full"
              style={{ width: `${(scoreSummary.wrong / activeQuestions.length) * 100}%` }}
            />
          )}
          {scoreSummary.unverifiedAttempted > 0 && (
            <div
              className="bg-sky-500 h-full"
              style={{
                width: `${(scoreSummary.unverifiedAttempted / activeQuestions.length) * 100}%`,
              }}
            />
          )}
        </div>

        {/* Subject-wise Breakdown Table */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
            Subject-wise Breakdown
          </h4>
          <div
            className={`rounded-md border overflow-x-auto ${
              darkMode ? 'border-[#232d40] bg-[#0d121c]' : 'border-[#e6dfd1] bg-[#f7f3eb]'
            }`}
          >
            <table className="w-full text-xs sm:text-sm text-left">
              <thead>
                <tr
                  className={`border-b text-xs text-slate-400 ${
                    darkMode ? 'border-[#232d40]' : 'border-[#e6dfd1]'
                  }`}
                >
                  <th className="py-2.5 px-3 font-semibold">Subject</th>
                  <th className="py-2.5 px-2 text-center font-semibold">Total</th>
                  <th className="py-2.5 px-2 text-center font-semibold">Attempted</th>
                  <th className="py-2.5 px-2 text-center font-semibold text-emerald-400">✓</th>
                  <th className="py-2.5 px-2 text-center font-semibold text-rose-400">✗</th>
                  <th className="py-2.5 px-2 text-right font-semibold">Net</th>
                  <th className="py-2.5 px-3 text-right font-semibold">Acc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/20">
                {scoreSummary.subjectRows.map((row) => (
                  <tr key={row.subject}>
                    <td className="py-2 px-3 font-medium">{row.subject}</td>
                    <td className="py-2 px-2 text-center text-slate-400">{row.total}</td>
                    <td className="py-2 px-2 text-center">{row.attempted}</td>
                    <td className="py-2 px-2 text-center text-emerald-400 font-medium">
                      {row.correct}
                    </td>
                    <td className="py-2 px-2 text-center text-rose-400 font-medium">
                      {row.wrong}
                    </td>
                    <td className="py-2 px-2 text-right font-semibold text-amber-400">
                      {row.net.toFixed(2)}
                    </td>
                    <td className="py-2 px-3 text-right text-sky-400 font-semibold">
                      {row.accuracy}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Review Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-slate-400 mr-1">Review:</span>
          {(
            [
              { id: 'all', label: `All (${activeQuestions.length})` },
              { id: 'wrong', label: `Wrong (${scoreSummary.wrong})` },
              { id: 'correct', label: `Correct (${scoreSummary.correct})` },
              { id: 'skipped', label: `Skipped (${scoreSummary.skipped})` },
              { id: 'marked', label: `Marked (${markedReview.length})` },
            ] as { id: ReviewFilter; label: string }[]
          ).map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => {
                setReviewFilter(pill.id);
                const firstMatch = activeQuestions.findIndex((q) => {
                  const sel = answers[q.id];
                  if (pill.id === 'all') return true;
                  if (pill.id === 'wrong')
                    return (
                      sel !== undefined &&
                      q.correctOption !== undefined &&
                      sel !== q.correctOption
                    );
                  if (pill.id === 'correct')
                    return (
                      sel !== undefined &&
                      q.correctOption !== undefined &&
                      sel === q.correctOption
                    );
                  if (pill.id === 'skipped') return sel === undefined;
                  return markedReview.includes(q.id);
                });
                if (firstMatch !== -1) setCurrentIndex(firstMatch);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                reviewFilter === pill.id
                  ? 'bg-amber-500 border-amber-500 text-slate-950 font-semibold'
                  : darkMode
                  ? 'bg-[#0d121c] border-[#252f42] text-slate-300 hover:border-slate-500'
                  : 'bg-[#f2ede3] border-[#d9d0be] text-slate-700'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Review Question + Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2 space-y-4">
          <QuestionCard
            question={currentQuestion}
            selectedOption={answers[currentQuestion.id]}
            onSelectOption={handleSelectOption}
            isBookmarked={bookmarks.includes(currentQuestion.id)}
            onToggleBookmark={onToggleBookmark}
            darkMode={darkMode}
            mode="test"
            showAnswerInTest={true}
                  displayNumber={currentIndex + 1}
          />

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className={`px-4 py-2 rounded-md border text-sm font-medium flex items-center gap-1.5 cursor-pointer disabled:opacity-40 ${
                darkMode
                  ? 'bg-[#131824] border-[#263044] text-slate-200'
                  : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-800'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <span className="hidden sm:inline text-xs text-slate-400">Use ← / → keys to navigate</span>

            <button
              type="button"
              onClick={() =>
                setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))
              }
              disabled={currentIndex === activeQuestions.length - 1}
              className={`px-4 py-2 rounded-md border text-sm font-medium flex items-center gap-1.5 cursor-pointer disabled:opacity-40 ${
                darkMode
                  ? 'bg-[#131824] border-[#263044] text-slate-200'
                  : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-800'
              }`}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          className={`rounded-md border p-4 space-y-3 ${
            darkMode
              ? 'bg-[#131824] border-[#1f2937] text-slate-100'
              : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
          }`}
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">Question Palette</h4>
            <span className="text-xs text-slate-400">
              {currentIndex + 1}/{activeQuestions.length}
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-2 max-h-[360px] overflow-y-auto pr-1">
            {activeQuestions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              const isDimmed = !reviewIndices.includes(idx);

              let btnClass = darkMode
                ? 'bg-[#1a2234] border-[#2b364f] text-slate-300'
                : 'bg-[#f2ede3] border-[#d9d0be] text-slate-700';

              if (q.correctOption !== undefined && isAnswered) {
                btnClass =
                  answers[q.id] === q.correctOption
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                    : 'bg-rose-500/20 border-rose-500 text-rose-300';
              } else if (isAnswered) {
                btnClass = 'bg-sky-500/20 border-sky-500 text-sky-300';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-9 rounded-lg border text-xs font-semibold cursor-pointer ${btnClass} ${
                    isCurrent ? 'ring-2 ring-white/80' : ''
                  } ${isDimmed ? 'opacity-30' : ''}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

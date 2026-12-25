import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw, Trash2 } from 'lucide-react';
import type { Question, Subject } from '../types/question';
import { QuestionCard } from './QuestionCard';

interface MistakeBankViewProps {
  questions: Question[];
  mistakeIds: number[];
  attempts: Record<number, number>;
  bookmarks: number[];
  onSelectOption: (qId: number, optIdx: number) => void;
  onClearAttempt: (qId: number) => void;
  onResetAllMistakeAttempts: (ids: number[]) => void;
  onToggleBookmark: (qId: number) => void;
  onClearMistakeBank: () => void;
  onGoToPractice: () => void;
  darkMode: boolean;
}

export const MistakeBankView: React.FC<MistakeBankViewProps> = ({
  questions,
  mistakeIds,
  attempts,
  bookmarks,
  onSelectOption,
  onClearAttempt,
  onResetAllMistakeAttempts,
  onToggleBookmark,
  onClearMistakeBank,
  onGoToPractice,
  darkMode,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<'All' | Subject>('All');

  const mistakeQuestions = useMemo(() => {
    const idSet = new Set(mistakeIds);
    return questions.filter((q) => idSet.has(q.id));
  }, [questions, mistakeIds]);

  const subjectCounts = useMemo(() => {
    const map = new Map<Subject, number>();
    mistakeQuestions.forEach((q) => {
      map.set(q.subject, (map.get(q.subject) || 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [mistakeQuestions]);

  const visibleQuestions = useMemo(() => {
    if (selectedSubject === 'All') return mistakeQuestions;
    return mistakeQuestions.filter((q) => q.subject === selectedSubject);
  }, [mistakeQuestions, selectedSubject]);

  const activeIds = visibleQuestions.map((q) => q.id);

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <div
        className={`rounded-md border p-4 sm:p-5 space-y-3.5 ${
          darkMode
            ? 'bg-[#111622] border-[#232b3d] text-slate-100'
            : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold">
                Mistake Bank ({mistakeQuestions.length})
              </h2>
              <p className="text-xs text-slate-400">
                Retry a question and answer it correctly to auto-remove it from this list.
              </p>
            </div>
          </div>

          {mistakeQuestions.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onResetAllMistakeAttempts(activeIds)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
                  darkMode
                    ? 'border-[#2b364d] text-slate-200 hover:bg-white/5'
                    : 'border-[#d9d0be] text-slate-700 hover:bg-[#efe9dc]'
                }`}
                title="Clear your previous wrong selections so you can re-attempt them fresh"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Retry All</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Clear all questions from the Mistake Bank?')) {
                    onClearMistakeBank();
                  }
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
                  darkMode
                    ? 'border-rose-500/30 text-rose-400 hover:bg-rose-500/10'
                    : 'border-rose-200 text-rose-600 hover:bg-rose-50'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          )}
        </div>

        {/* Subject Filter Pills */}
        {subjectCounts.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => setSelectedSubject('All')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                selectedSubject === 'All'
                  ? 'bg-rose-500 border-rose-500 text-white font-semibold'
                  : darkMode
                  ? 'bg-[#0d121c] border-[#252f42] text-slate-300'
                  : 'bg-[#f7f3eb] border-[#d9d0be] text-slate-700'
              }`}
            >
              All ({mistakeQuestions.length})
            </button>
            {subjectCounts.map(([sub, count]) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                  selectedSubject === sub
                    ? 'bg-rose-500 border-rose-500 text-white font-semibold'
                    : darkMode
                    ? 'bg-[#0d121c] border-[#252f42] text-slate-300'
                    : 'bg-[#f7f3eb] border-[#d9d0be] text-slate-700'
                }`}
              >
                {sub} ({count})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty State or List */}
      {mistakeQuestions.length === 0 ? (
        <div
          className={`rounded-md border p-10 text-center ${
            darkMode
              ? 'bg-[#111622] border-[#232b3d] text-slate-300'
              : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-700'
          }`}
        >
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3 opacity-85" />
          <h3 className="text-base font-semibold mb-1">No mistakes saved</h3>
          <p className="text-sm text-slate-400 mb-4 max-w-md mx-auto">
            Any question you answer incorrectly in Practice or CBT Tests will automatically appear here for focused revision.
          </p>
          <button
            type="button"
            onClick={onGoToPractice}
            className="px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer"
          >
            Start Practicing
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
              onSelectOption={onSelectOption}
              onClearAttempt={onClearAttempt}
              isBookmarked={bookmarks.includes(q.id)}
              onToggleBookmark={onToggleBookmark}
              darkMode={darkMode}
            />
          ))}
        </div>
      )}
    </div>
  );
};

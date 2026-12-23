import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  Info,
  RotateCcw,
} from 'lucide-react';
import type { Question } from '../types/question';

interface QuestionCardProps {
  question: Question;
  selectedOption?: number;
  onSelectOption: (questionId: number, optionIndex: number) => void;
  onClearAttempt?: (questionId: number) => void;
  isBookmarked: boolean;
  onToggleBookmark: (questionId: number) => void;
  darkMode: boolean;
  mode?: 'practice' | 'test';
  showAnswerInTest?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = React.memo(({
  question,
  selectedOption,
  onSelectOption,
  onClearAttempt,
  isBookmarked,
  onToggleBookmark,
  darkMode,
  mode = 'practice',
  showAnswerInTest = false,
}) => {
  const isAnswered = selectedOption !== undefined;
  const revealResult =
    (mode === 'practice' && isAnswered) || (mode === 'test' && showAnswerInTest);
  const hasKnownKey = question.correctOption !== undefined;
  const isLocked = mode === 'practice' && isAnswered;

  return (
    <article
      className={`question-card-perf rounded-2xl border p-5 sm:p-6 ${
        darkMode
          ? 'bg-[#131824] border-[#1f2937] text-slate-100 shadow-lg shadow-black/25'
          : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      }`}
    >
      {/* Top Metadata Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
            {question.subject}
            <span className="mx-1.5 opacity-50">&gt;</span>
            {question.theme}
            <span className="mx-1.5 opacity-50">&gt;</span>
            {question.microtheme}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
              darkMode
                ? 'bg-sky-500/15 text-sky-400 border border-sky-500/25'
                : 'bg-sky-50 text-sky-700 border border-sky-200'
            }`}
          >
            {question.exam} {question.year}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {mode === 'practice' && onClearAttempt && (
            <button
              type="button"
              onClick={() => onClearAttempt(question.id)}
              disabled={!isAnswered}
              className={`px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1 border transition-colors ${
                isAnswered
                  ? darkMode
                    ? 'border-[#2b364d] text-slate-300 hover:text-amber-400 hover:border-amber-500/50 cursor-pointer'
                    : 'border-slate-300 text-slate-700 hover:text-amber-700 hover:border-amber-500 cursor-pointer'
                  : darkMode
                  ? 'border-[#1e2636] text-slate-600 cursor-not-allowed'
                  : 'border-slate-200 text-slate-300 cursor-not-allowed'
              }`}
              title="Reset this question"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleBookmark(question.id)}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              isBookmarked
                ? 'text-amber-400 bg-amber-500/10'
                : darkMode
                ? 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            aria-label="Bookmark question"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Question Prompt */}
      <div className="mb-4 space-y-3">
        <h3 className="text-[15px] sm:text-base font-semibold leading-relaxed">
          <span className="text-amber-500 mr-1.5">Q{question.qNo ?? question.id}.</span>
          {question.question}
        </h3>

        {/* Statements if any */}
        {question.statements && question.statements.length > 0 && (
          <div
            className={`space-y-1.5 text-sm leading-relaxed pl-1 ${
              darkMode ? 'text-slate-200' : 'text-slate-700'
            }`}
          >
            {question.statements.map((stmt, idx) => (
              <p key={idx}>{stmt}</p>
            ))}
          </div>
        )}

        {/* Match Pairs if any */}
        {question.pairs && question.pairs.length > 0 && (
          <div
            className={`rounded-xl border overflow-hidden text-sm ${
              darkMode ? 'border-[#232d42] bg-[#0f1420]' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="divide-y divide-slate-700/30">
              {question.pairs.map((pair, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 px-3.5 py-2"
                >
                  <span className={darkMode ? 'text-slate-200' : 'text-slate-800'}>
                    {pair.left}
                  </span>
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                    {pair.right}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrect = question.correctOption === idx;

          let containerStyle = darkMode
            ? 'bg-[#161c2a] border-[#232b3d] hover:border-[#3b4760] text-slate-200'
            : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800';

          let badgeStyle = darkMode
            ? 'bg-[#1e2638] border-[#2e3a54] text-slate-300'
            : 'bg-white border-slate-300 text-slate-700';

          if (mode === 'test' && !showAnswerInTest) {
            if (isSelected) {
              containerStyle = darkMode
                ? 'bg-amber-500/10 border-amber-500/70 text-amber-200'
                : 'bg-amber-50 border-amber-500 text-amber-900';
              badgeStyle = 'bg-amber-500 border-amber-500 text-white';
            }
          } else if (revealResult) {
            if (hasKnownKey) {
              if (isCorrect) {
                containerStyle = darkMode
                  ? 'bg-emerald-500/10 border-emerald-500/70 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-500 text-emerald-900';
                badgeStyle = 'bg-emerald-500 border-emerald-500 text-white';
              } else if (isSelected && !isCorrect) {
                containerStyle = darkMode
                  ? 'bg-rose-500/10 border-rose-500/70 text-rose-200'
                  : 'bg-rose-50 border-rose-500 text-rose-900';
                badgeStyle = 'bg-rose-500 border-rose-500 text-white';
              }
            } else if (isSelected) {
              containerStyle = darkMode
                ? 'bg-sky-500/10 border-sky-500/70 text-sky-200'
                : 'bg-sky-50 border-sky-500 text-sky-900';
              badgeStyle = 'bg-sky-500 border-sky-500 text-white';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isLocked}
              onClick={() => {
                if (!isLocked) onSelectOption(question.id, idx);
              }}
              className={`w-full text-left px-3.5 py-3 rounded-xl border flex items-center justify-between gap-3 ${
                isLocked ? 'cursor-default' : 'cursor-pointer'
              } ${containerStyle}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-7 h-7 rounded-md border text-xs font-bold flex items-center justify-center shrink-0 ${badgeStyle}`}
                >
                  {idx + 1}
                </span>
                <span className="text-sm leading-snug">{opt}</span>
              </div>

              {revealResult && hasKnownKey && isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              )}
              {revealResult && hasKnownKey && isSelected && !isCorrect && (
                <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation / Key Status */}
      {revealResult && (
        <div
          className={`mt-4 p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
            hasKnownKey
              ? darkMode
                ? 'bg-[#0e141f] border-[#222d42] text-slate-300'
                : 'bg-slate-50 border-slate-200 text-slate-700'
              : darkMode
              ? 'bg-amber-500/5 border-amber-500/25 text-amber-200/90'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {hasKnownKey ? (
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-sky-400 mr-1.5">
                  Reference Answer ({question.correctOption! + 1}):
                </span>
                <span>{question.explanation}</span>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Official MPSC answer key for this 2026 item is not yet verified in the local dataset. Your selection has been recorded.
              </span>
            </div>
          )}
        </div>
      )}
    </article>
  );
});

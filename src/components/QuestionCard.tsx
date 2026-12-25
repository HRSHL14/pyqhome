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
  searchQuery?: string;
  /** Override displayed question number (e.g., 1..N sequentially inside CBT tests) */
  displayNumber?: number;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(
  text: string,
  query: string | undefined,
  darkMode: boolean
): React.ReactNode {
  const trimmed = query?.trim();
  if (!trimmed) return text;
  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
  const parts = text.split(regex);
  if (parts.length === 1) return text;

  const markClass = darkMode
    ? 'bg-amber-400/30 text-amber-100 rounded-[2px] px-0.5'
    : 'bg-amber-200/90 text-slate-950 rounded-[2px] px-0.5';

  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className={markClass}>
        {part}
      </mark>
    ) : (
      part
    )
  );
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
  searchQuery,
  displayNumber,
}) => {
  const isAnswered = selectedOption !== undefined;
  const revealResult =
    (mode === 'practice' && isAnswered) || (mode === 'test' && showAnswerInTest);
  const hasKnownKey = question.correctOption !== undefined;
  const isLocked = mode === 'practice' && isAnswered;

  return (
    <article
      className={`question-card-perf rounded-md border p-4 sm:p-6 ${
        darkMode
          ? 'bg-[#131824] border-[#1f2937] text-slate-100'
          : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
      }`}
    >
      {/* Top Metadata Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
            {highlightText(question.subject, searchQuery, darkMode)}
            <span className="mx-1.5 opacity-50">&gt;</span>
            {highlightText(question.theme, searchQuery, darkMode)}
            <span className="mx-1.5 opacity-50">&gt;</span>
            {highlightText(question.microtheme, searchQuery, darkMode)}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
              question.isDescriptive
                ? darkMode
                  ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
                : darkMode
                ? 'bg-sky-500/15 text-sky-400 border border-sky-500/25'
                : 'bg-sky-50 text-sky-700 border border-sky-200'
            }`}
          >
            {question.exam} {question.year}
          </span>
          {question.isDescriptive && (
            <span
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                question.paper === 'Essay'
                  ? darkMode
                    ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                    : 'bg-purple-50 text-purple-800 border border-purple-200'
                  : darkMode
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              }`}
            >
              {question.paper}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {!question.isDescriptive && mode === 'practice' && onClearAttempt && (
            <button
              type="button"
              onClick={() => onClearAttempt(question.id)}
              disabled={!isAnswered}
              className={`px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1 border ${
                isAnswered
                  ? darkMode
                    ? 'border-[#2b364d] text-slate-300 hover:text-amber-400 hover:border-amber-500/50 cursor-pointer'
                    : 'border-[#d9d0be] text-slate-700 hover:text-amber-700 hover:border-amber-500 cursor-pointer'
                  : darkMode
                  ? 'border-[#1e2636] text-slate-600 cursor-not-allowed'
                  : 'border-[#e6dfd1] text-[#c7beae] cursor-not-allowed'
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
            className={`p-1.5 rounded-lg cursor-pointer ${
              isBookmarked
                ? 'text-amber-400 bg-amber-500/10'
                : darkMode
                ? 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                : 'text-slate-500 hover:text-slate-800 hover:bg-[#efe9dc]'
            }`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            aria-label="Bookmark question"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Question Prompt */}
      <div className="mb-4 space-y-3 allow-select">
        <h3 className="text-[15px] sm:text-base font-semibold leading-relaxed">
          <span className="text-amber-500 mr-1.5">Q{displayNumber ?? question.qNo ?? question.id}.</span>
          {highlightText(question.question, searchQuery, darkMode)}
        </h3>

        {/* Statements if any */}
        {question.statements && question.statements.length > 0 && (
          <div
            className={`space-y-1.5 text-sm leading-relaxed pl-1 ${
              darkMode ? 'text-slate-200' : 'text-slate-700'
            }`}
          >
            {question.statements.map((stmt, idx) => (
              <p key={idx}>{highlightText(stmt, searchQuery, darkMode)}</p>
            ))}
          </div>
        )}

        {/* Match Pairs if any */}
        {question.pairs && question.pairs.length > 0 && (
          <div
            className={`rounded-md border overflow-hidden text-sm ${
              darkMode ? 'border-[#232d42] bg-[#0f1420]' : 'border-[#e6dfd1] bg-[#f7f3eb]'
            }`}
          >
            <div className="divide-y divide-slate-700/30">
              {question.pairs.map((pair, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 px-3.5 py-2"
                >
                  <span className={darkMode ? 'text-slate-200' : 'text-slate-800'}>
                    {highlightText(pair.left, searchQuery, darkMode)}
                  </span>
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                    {highlightText(pair.right, searchQuery, darkMode)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Options (or Google Search action for descriptive Mains questions) */}
      {question.isDescriptive ? (
        <div
          className={`pt-3 mt-1 border-t flex items-center justify-end gap-2 ${
            darkMode ? 'border-[#1f2937]' : 'border-[#e6dfd1]'
          }`}
        >
          <a
            href={`https://www.google.com/search?q=${encodeURIComponent(
              `MPSC Mains ${question.paper} ${question.question} ${(question.statements || []).join(' ')}`.trim()
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full sm:w-auto text-center px-3 py-2 sm:py-1.5 rounded-md text-xs font-medium border ${
              darkMode
                ? 'bg-[#161c2a] border-[#263147] text-slate-200 hover:border-amber-500/50'
                : 'bg-[#f7f3eb] border-[#d9d0be] text-slate-800 hover:border-amber-500'
            }`}
          >
            Google search
          </a>
        </div>
      ) : (
      <div className="space-y-2.5">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrect = question.correctOption === idx;

          let containerStyle = darkMode
            ? 'bg-[#161c2a] border-[#232b3d] hover:border-[#3b4760] text-slate-200'
            : 'bg-[#f7f3eb] border-[#e6dfd1] hover:border-[#d9d0be] text-slate-800';

          let badgeStyle = darkMode
            ? 'bg-[#1e2638] border-[#2e3a54] text-slate-300'
            : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-700';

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
              className={`w-full text-left px-3.5 py-3 rounded-md border flex items-center justify-between gap-3 ${
                isLocked ? 'cursor-default' : 'cursor-pointer'
              } ${containerStyle}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-7 h-7 rounded-md border text-xs font-bold flex items-center justify-center shrink-0 ${badgeStyle}`}
                >
                  {idx + 1}
                </span>
                <span className="text-sm leading-snug allow-select">
                  {highlightText(opt, searchQuery, darkMode)}
                </span>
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
      )}

      {/* Explanation / Key Status */}
      {!question.isDescriptive && revealResult && (
        <div
          className={`mt-4 p-3.5 sm:p-4 rounded-md border text-xs sm:text-sm leading-relaxed space-y-3 ${
            hasKnownKey
              ? darkMode
                ? 'bg-[#0e141f] border-[#222d42] text-slate-300'
                : 'bg-[#f7f3eb] border-[#e6dfd1] text-slate-700'
              : darkMode
              ? 'bg-amber-500/5 border-amber-500/25 text-amber-200/90'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {hasKnownKey ? (
            <div className="space-y-1.5 allow-select">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                {selectedOption !== undefined &&
                  (selectedOption === question.correctOption ? (
                    <span className="font-bold text-emerald-500 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Correct
                    </span>
                  ) : (
                    <span className="font-bold text-rose-500 flex items-center gap-1">
                      <XCircle className="w-4 h-4" />
                      Incorrect
                    </span>
                  ))}
                <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
                  Reference answer key:{' '}
                  <strong className={darkMode ? 'text-slate-100' : 'text-slate-900'}>
                    {question.correctOption! + 1}
                  </strong>
                </span>
              </div>
              {question.explanation && (
                <p>{highlightText(question.explanation, searchQuery, darkMode)}</p>
              )}
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Official MPSC answer key for this {question.year} item is not yet verified in the local dataset. Your selection has been recorded.
              </span>
            </div>
          )}

          {/* Action Buttons: Try again & Google search */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {mode === 'practice' && onClearAttempt && (
              <button
                type="button"
                onClick={() => onClearAttempt(question.id)}
                className="w-full py-2.5 px-4 rounded-md bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try again</span>
              </button>
            )}

            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(
                `${question.question} ${question.statements ? question.statements.join(' ') : ''} MPSC`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-2.5 px-4 rounded-md border font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer ${
                mode === 'practice' && onClearAttempt ? '' : 'sm:col-span-2'
              } ${
                darkMode
                  ? 'bg-[#131824] border-[#2b364d] text-slate-100 hover:bg-[#1a2234]'
                  : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-800 hover:bg-[#efe9dc]'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Google search</span>
            </a>
          </div>
        </div>
      )}
    </article>
  );
});

import React from 'react';
import { BookMarked, StickyNote } from 'lucide-react';
import type { Question } from '../types/question';
import { QuestionCard } from './QuestionCard';

interface NotebookViewProps {
  questions: Question[];
  bookmarks: number[];
  notes: Record<number, string>;
  attempts: Record<number, number>;
  onSelectOption: (qId: number, optIdx: number) => void;
  onClearAttempt: (qId: number) => void;
  onToggleBookmark: (qId: number) => void;
  darkMode: boolean;
  onGoToPractice: () => void;
}

export const NotebookView: React.FC<NotebookViewProps> = ({
  questions,
  bookmarks,
  notes,
  attempts,
  onSelectOption,
  onClearAttempt,
  onToggleBookmark,
  darkMode,
  onGoToPractice,
}) => {
  const savedQuestions = questions.filter(
    (q) => bookmarks.includes(q.id) || (notes[q.id] && notes[q.id].trim().length > 0)
  );

  return (
    <div className="space-y-5">
      <div
        className={`rounded-md border p-5 flex flex-wrap items-center justify-between gap-3 ${
          darkMode
            ? 'bg-[#131824] border-[#1f2937] text-slate-100'
            : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <BookMarked className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Revision Notebook</h2>
            <p className="text-xs text-slate-400">
              {bookmarks.length} bookmarked • {Object.values(notes).filter(Boolean).length} with notes
            </p>
          </div>
        </div>
      </div>

      {savedQuestions.length === 0 ? (
        <div
          className={`rounded-md border p-10 text-center ${
            darkMode
              ? 'bg-[#131824] border-[#1f2937] text-slate-300'
              : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-700'
          }`}
        >
          <StickyNote className="w-10 h-10 text-amber-400 mx-auto mb-3 opacity-80" />
          <h3 className="text-base font-semibold mb-1">Your Notebook is empty</h3>
          <p className="text-sm text-slate-400 mb-4">
            Bookmark tricky questions or add revision notes in Practice mode to review them here.
          </p>
          <button
            onClick={onGoToPractice}
            className="px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer"
          >
            Browse Questions
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {savedQuestions.map((q, idx) => (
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

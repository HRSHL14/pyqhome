import React from 'react';
import { BarChart3, CheckCircle2, XCircle, Target } from 'lucide-react';
import type { Question, Subject } from '../types/question';

interface AnalyticsViewProps {
  questions: Question[];
  attempts: Record<number, number>;
  darkMode: boolean;
  onPracticeSubject: (subject: Subject) => void;
}

const SUBJECTS: Subject[] = [
  'History',
  'Geography',
  'Environment',
  'Economy',
  'Science & Tech',
  'Polity',
  'Current Affairs',
];

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  questions,
  attempts,
  darkMode,
  onPracticeSubject,
}) => {
  let totalAttempted = 0;
  let totalCorrect = 0;
  let totalWrong = 0;

  const subjectStats = SUBJECTS.map((sub) => {
    const subQs = questions.filter((q) => q.subject === sub);
    let attempted = 0;
    let correct = 0;
    let wrong = 0;

    subQs.forEach((q) => {
      const sel = attempts[q.id];
      if (sel !== undefined) {
        attempted++;
        if (q.correctOption !== undefined) {
          if (sel === q.correctOption) correct++;
          else wrong++;
        }
      }
    });

    totalAttempted += attempted;
    totalCorrect += correct;
    totalWrong += wrong;

    const checked = correct + wrong;
    const accuracy = checked > 0 ? Math.round((correct / checked) * 100) : 0;

    return {
      subject: sub,
      total: subQs.length,
      attempted,
      correct,
      wrong,
      accuracy,
    };
  });

  const overallChecked = totalCorrect + totalWrong;
  const overallAccuracy =
    overallChecked > 0 ? Math.round((totalCorrect / overallChecked) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
        {[
          {
            label: 'Attempted',
            value: `${totalAttempted} / ${questions.length}`,
            icon: <Target className="w-5 h-5 text-amber-400" />,
          },
          {
            label: 'Correct',
            value: String(totalCorrect),
            icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
          },
          {
            label: 'Incorrect',
            value: String(totalWrong),
            icon: <XCircle className="w-5 h-5 text-rose-400" />,
          },
          {
            label: 'Accuracy',
            value: `${overallAccuracy}%`,
            icon: <BarChart3 className="w-5 h-5 text-sky-400" />,
          },
        ].map((card) => (
          <div
            key={card.label}
            className={`rounded-2xl border p-4 flex items-center justify-between ${
              darkMode
                ? 'bg-[#131824] border-[#1f2937] text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div>
              <div className="text-xs text-slate-400 mb-1">{card.label}</div>
              <div className="text-2xl font-bold">{card.value}</div>
            </div>
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                darkMode ? 'bg-white/5' : 'bg-slate-100'
              }`}
            >
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Subject Breakdown */}
      <div
        className={`rounded-2xl border p-5 ${
          darkMode
            ? 'bg-[#131824] border-[#1f2937] text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <h3 className="text-base font-bold mb-4">Subject-wise Performance</h3>
        <div className="space-y-4">
          {subjectStats.map((st) => {
            const pct = st.total > 0 ? Math.round((st.attempted / st.total) * 100) : 0;
            return (
              <div key={st.subject} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{st.subject}</span>
                    <span className="text-xs text-slate-400">
                      ({st.attempted}/{st.total} attempted)
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-emerald-400 font-medium">✓ {st.correct}</span>
                    <span className="text-rose-400 font-medium">✗ {st.wrong}</span>
                    <span className="text-sky-400 font-semibold">{st.accuracy}% acc</span>
                    <button
                      onClick={() => onPracticeSubject(st.subject)}
                      className="text-amber-400 hover:text-amber-300 underline underline-offset-2 cursor-pointer"
                    >
                      Practice
                    </button>
                  </div>
                </div>
                <div
                  className={`h-2 rounded-full overflow-hidden ${
                    darkMode ? 'bg-[#1e2638]' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

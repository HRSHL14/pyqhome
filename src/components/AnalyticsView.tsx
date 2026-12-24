import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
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
  const stats = useMemo(() => {
    let totalAttempted = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalKeyPending = 0;

    const bySubject = new Map<
      Subject,
      { total: number; attempted: number; correct: number; wrong: number }
    >();
    const byYear = new Map<
      number,
      { total: number; attempted: number; correct: number; wrong: number }
    >();
    const byTheme = new Map<
      string,
      { subject: Subject; theme: string; attempted: number; correct: number; wrong: number }
    >();

    SUBJECTS.forEach((s) =>
      bySubject.set(s, { total: 0, attempted: 0, correct: 0, wrong: 0 })
    );

    questions.forEach((q) => {
      const sub = bySubject.get(q.subject);
      if (sub) sub.total++;

      if (!byYear.has(q.year)) {
        byYear.set(q.year, { total: 0, attempted: 0, correct: 0, wrong: 0 });
      }
      const yr = byYear.get(q.year)!;
      yr.total++;

      const sel = attempts[q.id];
      if (sel === undefined) return;

      totalAttempted++;
      if (sub) sub.attempted++;
      yr.attempted++;

      const themeKey = `${q.subject}::${q.theme}`;
      if (!byTheme.has(themeKey)) {
        byTheme.set(themeKey, {
          subject: q.subject,
          theme: q.theme,
          attempted: 0,
          correct: 0,
          wrong: 0,
        });
      }
      const th = byTheme.get(themeKey)!;
      th.attempted++;

      if (q.correctOption === undefined) {
        totalKeyPending++;
      } else if (sel === q.correctOption) {
        totalCorrect++;
        if (sub) sub.correct++;
        yr.correct++;
        th.correct++;
      } else {
        totalWrong++;
        if (sub) sub.wrong++;
        yr.wrong++;
        th.wrong++;
      }
    });

    const netScore = totalCorrect - totalWrong * 0.25;
    const checked = totalCorrect + totalWrong;
    const accuracy = checked > 0 ? Math.round((totalCorrect / checked) * 100) : 0;
    const coveragePct =
      questions.length > 0 ? Math.round((totalAttempted / questions.length) * 100) : 0;

    const subjectRows = SUBJECTS.map((subject) => {
      const s = bySubject.get(subject)!;
      const sChecked = s.correct + s.wrong;
      const sAcc = sChecked > 0 ? Math.round((s.correct / sChecked) * 100) : null;
      const sNet = s.correct - s.wrong * 0.25;
      const sCov = s.total > 0 ? Math.round((s.attempted / s.total) * 100) : 0;
      return { subject, ...s, accuracy: sAcc, net: sNet, coveragePct: sCov };
    });

    const yearRows = Array.from(byYear.entries())
      .sort((a, b) => b[0] - a[0])
      .map(([year, y]) => {
        const yChecked = y.correct + y.wrong;
        const yAcc = yChecked > 0 ? Math.round((y.correct / yChecked) * 100) : null;
        const yNet = y.correct - y.wrong * 0.25;
        return { year, ...y, accuracy: yAcc, net: yNet };
      });

    const weakThemes = Array.from(byTheme.values())
      .filter((t) => t.wrong > 0)
      .sort((a, b) => {
        const accA = a.correct / (a.correct + a.wrong);
        const accB = b.correct / (b.correct + b.wrong);
        if (accA !== accB) return accA - accB;
        return b.wrong - a.wrong;
      })
      .slice(0, 5)
      .map((t) => ({
        ...t,
        accuracy: Math.round((t.correct / (t.correct + t.wrong)) * 100),
      }));

    const attemptedSubjects = subjectRows.filter((r) => r.accuracy !== null);
    const weakestSubject =
      attemptedSubjects.length > 0
        ? [...attemptedSubjects].sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))[0]
        : null;
    const strongestSubject =
      attemptedSubjects.length > 0
        ? [...attemptedSubjects].sort((a, b) => (b.accuracy ?? 0) - (a.accuracy ?? 0))[0]
        : null;

    return {
      totalAttempted,
      totalCorrect,
      totalWrong,
      totalKeyPending,
      netScore,
      accuracy,
      coveragePct,
      subjectRows,
      yearRows,
      weakThemes,
      weakestSubject,
      strongestSubject,
    };
  }, [questions, attempts]);

  const cardClass = darkMode
    ? 'bg-[#111622] border-[#232b3d] text-slate-100'
    : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900';

  const subtleBoxClass = darkMode
    ? 'bg-[#0d121c] border-[#1f2937]'
    : 'bg-[#f7f3eb] border-[#e6dfd1]';

  const borderMuted = darkMode ? 'border-[#1e2636]' : 'border-[#e6dfd1]';

  return (
    <div className="space-y-4">
      {/* Compact Overview Strip */}
      <div className={`rounded-md border overflow-hidden ${cardClass}`}>
        <div
          className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-2 ${borderMuted}`}
        >
          <div>
            <h2 className="text-base font-bold">Performance Analytics</h2>
            <p className="text-xs text-slate-400">
              Based on {stats.totalAttempted} attempted PYQs (+1 / −0.25 marking)
            </p>
          </div>
          {stats.weakestSubject && (
            <button
              type="button"
              onClick={() => onPracticeSubject(stats.weakestSubject!.subject)}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span>Revise {stats.weakestSubject.subject}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-700/20">
          <div className="p-4">
            <div className="text-xs text-slate-400">Coverage</div>
            <div className="text-2xl font-bold mt-0.5 tabular-nums">
              {stats.totalAttempted}
              <span className="text-sm font-normal text-slate-400"> / {questions.length}</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">{stats.coveragePct}% of bank</div>
          </div>

          <div className="p-4">
            <div className="text-xs text-slate-400">Net Score</div>
            <div className="text-2xl font-bold mt-0.5 tabular-nums text-amber-400">
              {stats.netScore.toFixed(2)}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              {stats.totalCorrect} right • {stats.totalWrong} wrong
            </div>
          </div>

          <div className="p-4">
            <div className="text-xs text-slate-400">Accuracy</div>
            <div className="text-2xl font-bold mt-0.5 tabular-nums">
              {stats.totalCorrect + stats.totalWrong > 0 ? `${stats.accuracy}%` : '—'}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              {stats.totalKeyPending > 0
                ? `${stats.totalKeyPending} key pending`
                : 'Verified answers'}
            </div>
          </div>

          <div className="p-4">
            <div className="text-xs text-slate-400">Strongest</div>
            <div className="text-base font-bold mt-1 truncate">
              {stats.strongestSubject ? stats.strongestSubject.subject : '—'}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              {stats.strongestSubject
                ? `${stats.strongestSubject.accuracy}% accuracy`
                : 'Attempt questions to track'}
            </div>
          </div>
        </div>
      </div>

      {/* Subject-wise Performance Table */}
      <div className={`rounded-md border overflow-hidden ${cardClass}`}>
        <div className={`px-5 py-3 border-b ${borderMuted}`}>
          <h3 className="text-sm font-bold">Subject-wise Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead>
              <tr
                className={`border-b text-[11px] uppercase tracking-wider text-slate-400 ${borderMuted}`}
              >
                <th className="py-2.5 px-5 font-semibold">Subject</th>
                <th className="py-2.5 px-3 font-semibold w-40 hidden md:table-cell">Coverage</th>
                <th className="py-2.5 px-2 text-center font-semibold">Attempted</th>
                <th className="py-2.5 px-2 text-center font-semibold">✓</th>
                <th className="py-2.5 px-2 text-center font-semibold">✗</th>
                <th className="py-2.5 px-2 text-right font-semibold">Net</th>
                <th className="py-2.5 px-3 text-right font-semibold">Acc</th>
                <th className="py-2.5 px-4 text-right font-semibold" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/15">
              {stats.subjectRows.map((row) => (
                <tr
                  key={row.subject}
                  className={darkMode ? 'hover:bg-white/[0.02]' : 'hover:bg-[#f7f3eb]'}
                >
                  <td className="py-2.5 px-5 font-medium">{row.subject}</td>
                  <td className="py-2.5 px-3 hidden md:table-cell">
                    <div
                      className={`h-1.5 rounded-full overflow-hidden ${
                        darkMode ? 'bg-[#1d2536]' : 'bg-[#e8e1d3]'
                      }`}
                    >
                      <div
                        className="h-full bg-amber-500"
                        style={{ width: `${row.coveragePct}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-2.5 px-2 text-center tabular-nums text-slate-400">
                    {row.attempted}/{row.total}
                  </td>
                  <td className="py-2.5 px-2 text-center tabular-nums text-emerald-500 font-medium">
                    {row.correct}
                  </td>
                  <td className="py-2.5 px-2 text-center tabular-nums text-rose-500 font-medium">
                    {row.wrong}
                  </td>
                  <td className="py-2.5 px-2 text-right tabular-nums font-medium">
                    {row.attempted > 0 ? row.net.toFixed(2) : '—'}
                  </td>
                  <td className="py-2.5 px-3 text-right tabular-nums font-semibold">
                    {row.accuracy !== null ? `${row.accuracy}%` : '—'}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onPracticeSubject(row.subject)}
                      className="text-xs font-medium text-amber-500 hover:text-amber-400 cursor-pointer"
                    >
                      Practice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Year-wise & Weak Topics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Year-wise */}
        <div className={`rounded-md border overflow-hidden ${cardClass}`}>
          <div className={`px-5 py-3 border-b ${borderMuted}`}>
            <h3 className="text-sm font-bold">Year-wise Performance</h3>
          </div>
          <div className="divide-y divide-slate-700/15">
            {stats.yearRows.map((yr) => (
              <div
                key={yr.year}
                className="px-5 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
              >
                <div>
                  <span className="font-semibold tabular-nums">{yr.year}</span>
                  <span className="text-slate-400 text-xs ml-2">
                    {yr.attempted}/{yr.total} attempted
                  </span>
                </div>
                <div className="flex items-center gap-3 tabular-nums text-xs">
                  <span className="text-emerald-500">✓ {yr.correct}</span>
                  <span className="text-rose-500">✗ {yr.wrong}</span>
                  <span className="font-semibold w-14 text-right">
                    {yr.attempted > 0 ? `${yr.net.toFixed(1)} net` : '—'}
                  </span>
                  <span className="text-slate-400 w-9 text-right">
                    {yr.accuracy !== null ? `${yr.accuracy}%` : '—'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weak Themes to Revise */}
        <div className={`rounded-md border overflow-hidden ${cardClass}`}>
          <div className={`px-5 py-3 border-b ${borderMuted}`}>
            <h3 className="text-sm font-bold">Weakest Themes to Revise</h3>
          </div>
          <div className="p-4">
            {stats.weakThemes.length === 0 ? (
              <div
                className={`rounded-md border p-6 text-center text-xs text-slate-400 ${subtleBoxClass}`}
              >
                Incorrectly answered themes will appear here to guide your revision.
              </div>
            ) : (
              <div className="space-y-2">
                {stats.weakThemes.map((wt) => (
                  <div
                    key={`${wt.subject}-${wt.theme}`}
                    className={`rounded-md border px-3.5 py-2.5 flex items-center justify-between gap-3 ${subtleBoxClass}`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{wt.theme}</div>
                      <div className="text-[11px] text-slate-400">
                        {wt.subject} • {wt.correct} right, {wt.wrong} wrong
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-semibold tabular-nums text-rose-500">
                        {wt.accuracy}%
                      </span>
                      <button
                        type="button"
                        onClick={() => onPracticeSubject(wt.subject)}
                        className="text-xs text-amber-500 hover:text-amber-400 font-medium cursor-pointer"
                      >
                        Practice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

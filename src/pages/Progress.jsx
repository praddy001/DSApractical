import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, CheckCircle2, Circle, RotateCcw, ArrowRight } from 'lucide-react';
import { assignments } from '../data/assignments';
import { useToast } from '../context/ToastContext';

export default function Progress({
  completedIds,
  onToggleCompleted,
  onResetProgress,
}) {
  const { showToast } = useToast();

  const cppTotal = assignments.filter((a) => a.language === 'C++');
  const cppDone = cppTotal.filter((a) => completedIds.includes(a.id));
  const pyTotal = assignments.filter((a) => a.language === 'Python');
  const pyDone = pyTotal.filter((a) => completedIds.includes(a.id));
  const overallPercent = Math.round((completedIds.length / assignments.length) * 100);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b101d] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Lab Progress Tracker
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Track your completion across C++ and Python practical assignments.
            </p>
          </div>
        </div>

        {completedIds.length > 0 && (
          <button
            type="button"
            onClick={() => {
              onResetProgress();
              showToast('Progress reset', 'info');
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-5">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium text-slate-600 dark:text-slate-400">Overall</span>
            <span className="font-mono font-bold text-emerald-500">
              {completedIds.length}/10 ({overallPercent}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-emerald-500 transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-5">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium text-slate-600 dark:text-slate-400">C++ Practicals</span>
            <span className="font-mono font-bold text-blue-500">
              {cppDone.length}/{cppTotal.length}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${(cppDone.length / cppTotal.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-5">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium text-slate-600 dark:text-slate-400">Python Practicals</span>
            <span className="font-mono font-bold text-violet-500">
              {pyDone.length}/{pyTotal.length}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-violet-500 transition-all duration-300"
              style={{ width: `${(pyDone.length / pyTotal.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden">
        {assignments.map((item) => {
          const done = completedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
            >
              <button
                type="button"
                onClick={() => onToggleCompleted(item.id)}
                className="flex items-center gap-3.5 text-left min-w-0 flex-1"
              >
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400 shrink-0" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400">
                      #{item.number}
                    </span>
                    <span
                      className={`text-sm font-semibold truncate ${
                        done
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.language} • {item.category} • {item.difficulty}
                  </p>
                </div>
              </button>

              <Link
                to={`/assignment/${item.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline shrink-0"
              >
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

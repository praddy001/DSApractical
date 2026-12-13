import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

const difficultyStyles = {
  Easy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
  Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
  Hard: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25',
};

export default function AssignmentCard({
  assignment,
  isCompleted,
  isBookmarked,
  onToggleBookmark,
  onToggleCompleted,
}) {
  const isCpp = assignment.language === 'C++';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0f1626]/90 p-5 shadow-sm hover:shadow-xl hover:border-violet-500/40 dark:hover:border-violet-500/40 transition-all duration-200"
    >
      <div>
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              #{assignment.number}
            </span>
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                isCpp
                  ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25'
                  : 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25'
              }`}
            >
              {assignment.language}
            </span>
            <span
              className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                difficultyStyles[assignment.difficulty]
              }`}
            >
              {assignment.difficulty}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onToggleCompleted(assignment.id)}
              title={isCompleted ? 'Completed' : 'Mark as completed'}
              className={`p-1.5 rounded-lg transition-colors ${
                isCompleted
                  ? 'text-emerald-500 bg-emerald-500/10'
                  : 'text-slate-400 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Toggle completed"
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(assignment.id)}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark assignment'}
              className={`p-1.5 rounded-lg transition-colors ${
                isBookmarked
                  ? 'text-amber-500 bg-amber-500/10'
                  : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Toggle bookmark"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & Category */}
        <p className="text-[11px] uppercase tracking-wider font-semibold text-violet-600 dark:text-violet-400 mb-1">
          {assignment.category}
        </p>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors line-clamp-2">
          {assignment.title}
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
          {assignment.shortDescription}
        </p>
      </div>

      {/* Bottom Action */}
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Code2 className="w-3.5 h-3.5" />
          {assignment.fileExt}
        </span>

        <Link
          to={`/assignment/${assignment.id}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 shadow-sm shadow-violet-500/20 transition-all active:scale-95"
        >
          <span>View Code</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}

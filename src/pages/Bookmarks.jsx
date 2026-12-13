import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight } from 'lucide-react';
import { assignments } from '../data/assignments';
import AssignmentCard from '../components/AssignmentCard';

export default function Bookmarks({
  bookmarkedIds,
  completedIds,
  onToggleBookmark,
  onToggleCompleted,
}) {
  const bookmarkedAssignments = assignments.filter((a) =>
    bookmarkedIds.includes(a.id)
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b101d] p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
            <Bookmark className="w-5 h-5 fill-current" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Bookmarked Assignments
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Quick access to your saved practicals for revision and viva prep.
            </p>
          </div>
        </div>
      </div>

      {bookmarkedAssignments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center space-y-3">
          <Bookmark className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200">
            No bookmarks yet
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Click the bookmark icon on any assignment card or detail page to save it here.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500"
          >
            <span>Browse Assignments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {bookmarkedAssignments.map((assignment) => (
            <AssignmentCard
              key={assignment.id}
              assignment={assignment}
              isCompleted={completedIds.includes(assignment.id)}
              isBookmarked={true}
              onToggleCompleted={onToggleCompleted}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  );
}

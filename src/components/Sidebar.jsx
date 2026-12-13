import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  TerminalSquare,
  LayoutDashboard,
  Bookmark,
  BarChart3,
  CheckCircle2,
  X,
  FileCode2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { assignments } from '../data/assignments';

function SidebarContent({ completedIds, bookmarkedIds, onNavigate }) {
  const cppList = assignments.filter((a) => a.language === 'C++');
  const pythonList = assignments.filter((a) => a.language === 'Python');

  const navLinkClass = ({ isActive }) =>
    `flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? 'bg-gradient-to-r from-violet-600/15 to-blue-600/15 text-violet-600 dark:text-violet-300 border border-violet-500/30'
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
    }`;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0b101d] border-r border-slate-200 dark:border-slate-800/90">
      {/* Brand Header */}
      <div className="px-4 py-4 border-b border-slate-200 dark:border-slate-800/90">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/25">
            <TerminalSquare className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-violet-500 transition-colors">
              DSA Practical Lab
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Learn. Understand. Implement.
            </p>
          </div>
        </Link>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Main Views */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            Workspace
          </p>
          <NavLink to="/" end className={navLinkClass} onClick={onNavigate}>
            <span className="flex items-center gap-2.5">
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </span>
          </NavLink>
          <NavLink to="/bookmarks" className={navLinkClass} onClick={onNavigate}>
            <span className="flex items-center gap-2.5">
              <Bookmark className="w-4 h-4" />
              Bookmarks
            </span>
            {bookmarkedIds.length > 0 && (
              <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
                {bookmarkedIds.length}
              </span>
            )}
          </NavLink>
          <NavLink to="/progress" className={navLinkClass} onClick={onNavigate}>
            <span className="flex items-center gap-2.5">
              <BarChart3 className="w-4 h-4" />
              Progress
            </span>
            <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              {completedIds.length}/10
            </span>
          </NavLink>
        </div>

        {/* C++ Assignments */}
        <div className="space-y-1">
          <div className="px-3 flex items-center justify-between mb-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              C++ Practicals
            </p>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400">
              3
            </span>
          </div>
          {cppList.map((item) => {
            const done = completedIds.includes(item.id);
            return (
              <NavLink
                key={item.id}
                to={`/assignment/${item.id}`}
                className={navLinkClass}
                onClick={onNavigate}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="text-xs font-mono text-slate-400 shrink-0">
                    {item.number}
                  </span>
                  <span className="truncate">{item.shortTitle}</span>
                </span>
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <FileCode2 className="w-3.5 h-3.5 opacity-40 shrink-0" />
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Python Assignments */}
        <div className="space-y-1">
          <div className="px-3 flex items-center justify-between mb-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              Python Practicals
            </p>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-600 dark:text-violet-400">
              7
            </span>
          </div>
          {pythonList.map((item) => {
            const done = completedIds.includes(item.id);
            return (
              <NavLink
                key={item.id}
                to={`/assignment/${item.id}`}
                className={navLinkClass}
                onClick={onNavigate}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="text-xs font-mono text-slate-400 shrink-0">
                    {item.number}
                  </span>
                  <span className="truncate">{item.shortTitle}</span>
                </span>
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <FileCode2 className="w-3.5 h-3.5 opacity-40 shrink-0" />
                )}
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Footer Progress Mini-Bar */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#090d16]">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-medium text-slate-600 dark:text-slate-400">
            Lab Completion
          </span>
          <span className="font-mono font-semibold text-violet-600 dark:text-violet-400">
            {Math.round((completedIds.length / 10) * 100)}%
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500 transition-all duration-300"
            style={{ width: `${(completedIds.length / 10) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({
  mobileOpen,
  onCloseMobile,
  completedIds,
  bookmarkedIds,
}) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 z-30">
        <SidebarContent
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
        />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={onCloseMobile}
                className="absolute top-3.5 right-3 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 z-20"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
              <SidebarContent
                completedIds={completedIds}
                bookmarkedIds={bookmarkedIds}
                onNavigate={onCloseMobile}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

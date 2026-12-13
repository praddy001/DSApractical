import React, { useState, useMemo } from 'react';
import {
  TerminalSquare,
  Code2,
  Cpu,
  CheckCircle2,
  Layers,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { assignments } from '../data/assignments';
import AssignmentCard from '../components/AssignmentCard';
import SearchBar from '../components/SearchBar';

const CATEGORIES = [
  'All',
  'Searching & Sorting',
  'Linear Data Structures',
  'Trees & Hierarchical Data',
  'Graphs & Networks',
  'Sorting Algorithms',
  'Divide & Conquer',
  'Greedy Algorithms',
  'String Algorithms',
  'AI & Pathfinding',
];

export default function Home({
  completedIds,
  bookmarkedIds,
  onToggleCompleted,
  onToggleBookmark,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredAssignments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return assignments.filter((a) => {
      const matchesLang =
        languageFilter === 'All' || a.language === languageFilter;
      const matchesCat =
        categoryFilter === 'All' || a.category === categoryFilter;
      const matchesQuery =
        !q ||
        a.number.includes(q) ||
        String(a.id) === q ||
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.language.toLowerCase().includes(q) ||
        a.shortDescription.toLowerCase().includes(q);
      return matchesLang && matchesCat && matchesQuery;
    });
  }, [searchQuery, languageFilter, categoryFilter]);

  const progressPercent = Math.round((completedIds.length / assignments.length) * 100);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0b101d] p-6 sm:p-8 shadow-xl"
      >
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-600 dark:text-violet-300 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Complete 10-Assignment Lab Library</span>
            </div>

            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/25">
                <TerminalSquare className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  DSA Practical Lab
                </h1>
                <p className="text-sm font-medium bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
                  Learn. Understand. Implement.
                </p>
              </div>
            </div>

            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Master all 10 Data Structures and Algorithms practicals with complete C++ and Python source code, step-by-step explanations, sample outputs, complexity analysis, and viva preparation.
            </p>
          </div>

          {/* Progress Ring / Card */}
          <div className="shrink-0 w-full lg:w-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0f1626]/90 p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Your Progress
              </span>
              <span className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {completedIds.length} / {assignments.length}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-3">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {completedIds.length === 10
                ? 'All 10 practicals completed! Ready for viva.'
                : `${10 - completedIds.length} assignments remaining (${progressPercent}% complete).`}
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="rounded-xl bg-slate-50 dark:bg-[#0f1626] border border-slate-200/70 dark:border-slate-800 p-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <Layers className="w-3.5 h-3.5 text-violet-500" />
              <span>Total Assignments</span>
            </div>
            <p className="text-xl font-bold font-mono text-slate-900 dark:text-white">
              10
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-[#0f1626] border border-slate-200/70 dark:border-slate-800 p-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <Cpu className="w-3.5 h-3.5 text-blue-500" />
              <span>C++ Assignments</span>
            </div>
            <p className="text-xl font-bold font-mono text-blue-600 dark:text-blue-400">
              3
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-[#0f1626] border border-slate-200/70 dark:border-slate-800 p-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <Code2 className="w-3.5 h-3.5 text-violet-500" />
              <span>Python Assignments</span>
            </div>
            <p className="text-xl font-bold font-mono text-violet-600 dark:text-violet-400">
              7
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-[#0f1626] border border-slate-200/70 dark:border-slate-800 p-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Completed</span>
            </div>
            <p className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {completedIds.length}
            </p>
          </div>
        </div>
      </motion.section>

      {/* Search & Filters */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            className="w-full md:max-w-md"
            placeholder="Search assignments by #, topic, algorithm, or language..."
          />

          {/* Language Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {['All', 'C++', 'Python'].map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguageFilter(lang)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  languageFilter === lang
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent shadow-md shadow-violet-500/20'
                    : 'bg-white dark:bg-[#0f1626] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-violet-500/40'
                }`}
              >
                {lang === 'All'
                  ? 'All (10)'
                  : lang === 'C++'
                  ? 'C++ (3)'
                  : 'Python (7)'}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
                categoryFilter === cat
                  ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30'
                  : 'bg-white dark:bg-[#0f1626] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Assignment Grid */}
      <section>
        {filteredAssignments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
            <p className="text-base font-semibold text-slate-700 dark:text-slate-300">
              No assignments match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setLanguageFilter('All');
                setCategoryFilter('All');
              }}
              className="mt-3 px-4 py-2 rounded-xl text-sm font-medium bg-violet-600 text-white hover:bg-violet-500 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredAssignments.map((assignment) => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                isCompleted={completedIds.includes(assignment.id)}
                isBookmarked={bookmarkedIds.includes(assignment.id)}
                onToggleCompleted={onToggleCompleted}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

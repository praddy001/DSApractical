import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  BookOpen,
  ListOrdered,
  Code2,
  Terminal,
  Gauge,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getAssignmentById, assignments } from '../data/assignments';
import CodeViewer from '../components/CodeViewer';
import CopyButton from '../components/CopyButton';
import VivaAccordion from '../components/VivaAccordion';
import { useToast } from '../context/ToastContext';

const TABS = [
  { id: 'overview', label: 'Overview', icon: BookOpen },
  { id: 'algorithm', label: 'Algorithm', icon: ListOrdered },
  { id: 'code', label: 'Source Code', icon: Code2 },
  { id: 'output', label: 'Output', icon: Terminal },
  { id: 'complexity', label: 'Complexity', icon: Gauge },
  { id: 'viva', label: 'Viva Questions', icon: HelpCircle },
];

export default function AssignmentDetails({
  isCompleted,
  isBookmarked,
  onToggleCompleted,
  onToggleBookmark,
  isDark,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');

  const assignment = getAssignmentById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!assignment) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-10 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Assignment Not Found
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          The requested practical assignment (#{id}) does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-medium hover:bg-violet-500"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const completed = isCompleted(assignment.id);
  const bookmarked = isBookmarked(assignment.id);
  const prevAssignment = assignment.id > 1 ? getAssignmentById(assignment.id - 1) : null;
  const nextAssignment =
    assignment.id < assignments.length ? getAssignmentById(assignment.id + 1) : null;

  const isCpp = assignment.language === 'C++';

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Assignments</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onToggleBookmark(assignment.id);
              showToast(
                bookmarked ? 'Removed from bookmarks' : 'Added to bookmarks!',
                bookmarked ? 'info' : 'success'
              );
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
              bookmarked
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30'
                : 'bg-white dark:bg-[#0f1626] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
            <span>{bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onToggleCompleted(assignment.id);
              showToast(
                completed ? 'Marked as incomplete' : 'Assignment marked as completed!',
                completed ? 'info' : 'success'
              );
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
              completed
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                : 'bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent hover:from-violet-500 hover:to-blue-500 shadow-sm shadow-violet-500/20'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completed ? 'Completed' : 'Mark Completed'}</span>
          </button>
        </div>
      </div>

      {/* Assignment Header Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0b101d] p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            Assignment {assignment.number}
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
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300">
            {assignment.category}
          </span>
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-violet-500/10 text-violet-600 dark:text-violet-400">
            {assignment.difficulty}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {assignment.title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          {assignment.shortDescription}
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'text-violet-600 dark:text-violet-400 bg-white dark:bg-[#0f1626] border border-b-0 border-slate-200 dark:border-slate-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-slate-800/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Content + Right Quick Nav */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="xl:col-span-9 space-y-6"
        >
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  Aim
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {assignment.aim}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  Problem Statement
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {assignment.problemStatement}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Step-by-Step Explanation
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {assignment.stepByStepExplanation.map((step, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0b101d] p-4"
                    >
                      <h3 className="text-sm font-semibold text-violet-600 dark:text-violet-400 mb-1">
                        {i + 1}. {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ALGORITHM TAB */}
          {activeTab === 'algorithm' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                  Algorithm Steps
                </h2>
                <ol className="space-y-3">
                  {assignment.algorithm.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Code Block Explanation
                  </h2>
                </div>
                <div className="space-y-3">
                  {assignment.codeBlocksExplanation.map((block, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0b101d] p-4"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-mono font-semibold text-blue-600 dark:text-blue-400">
                          {block.section}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          Lines {block.lines}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {block.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SOURCE CODE TAB */}
          {activeTab === 'code' && (
            <div className="space-y-5">
              <CodeViewer
                code={assignment.code}
                language={assignment.language}
                prismLang={assignment.prismLang}
                fileName={assignment.fileName}
                isDark={isDark}
              />

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Key Code Sections Explained
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {assignment.codeBlocksExplanation.map((block, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0b101d] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-mono font-semibold text-violet-600 dark:text-violet-400">
                          {block.section}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          L{block.lines}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {block.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* OUTPUT TAB */}
          {activeTab === 'output' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b101d]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Sample Input
                  </span>
                  <CopyButton
                    text={assignment.sampleInput}
                    label="Copy Input"
                    toastMessage="Sample input copied!"
                    size="sm"
                  />
                </div>
                <pre className="p-4 text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200 overflow-x-auto leading-relaxed">
                  {assignment.sampleInput}
                </pre>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b101d]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Sample Output
                  </span>
                  <CopyButton
                    text={assignment.sampleOutput}
                    label="Copy Output"
                    toastMessage="Sample output copied!"
                    size="sm"
                  />
                </div>
                <pre className="p-4 text-xs sm:text-sm font-mono text-emerald-700 dark:text-emerald-300 bg-slate-950/[0.02] dark:bg-[#090d16] overflow-x-auto leading-relaxed">
                  {assignment.sampleOutput}
                </pre>
              </div>
            </div>
          )}

          {/* COMPLEXITY TAB */}
          {activeTab === 'complexity' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-violet-500" />
                  Time Complexity
                </h2>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">Best Case</span>
                    <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 text-right">
                      {assignment.complexity.time.best}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">Average Case</span>
                    <span className="font-mono font-semibold text-blue-600 dark:text-blue-400 text-right">
                      {assignment.complexity.time.average}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">Worst Case</span>
                    <span className="font-mono font-semibold text-rose-600 dark:text-rose-400 text-right">
                      {assignment.complexity.time.worst}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {assignment.complexity.time.notes}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-blue-500" />
                  Space Complexity
                </h2>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">Auxiliary Space</span>
                    <span className="font-mono font-semibold text-violet-600 dark:text-violet-400 text-right">
                      {assignment.complexity.space.auxiliary}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">Total Space</span>
                    <span className="font-mono font-semibold text-blue-600 dark:text-blue-400 text-right">
                      {assignment.complexity.space.total}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {assignment.complexity.space.notes}
                </p>
              </div>
            </div>
          )}

          {/* VIVA QUESTIONS TAB */}
          {activeTab === 'viva' && (
            <VivaAccordion questions={assignment.vivaQuestions} />
          )}
        </motion.div>

        {/* Right-Side Quick Navigation */}
        <aside className="xl:col-span-3 space-y-4 xl:sticky xl:top-24">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Quick Jump
            </h3>
            <div className="space-y-1.5">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prev / Next Assignment Navigation */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] p-4 space-y-2.5">
            {prevAssignment && (
              <button
                type="button"
                onClick={() => navigate(`/assignment/${prevAssignment.id}`)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-violet-500/40 text-left transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-[10px] uppercase text-slate-400 block">
                    Previous
                  </span>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate block">
                    #{prevAssignment.number} {prevAssignment.shortTitle}
                  </span>
                </div>
                <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            )}
            {nextAssignment && (
              <button
                type="button"
                onClick={() => navigate(`/assignment/${nextAssignment.id}`)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-violet-500/40 text-left transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-[10px] uppercase text-slate-400 block">
                    Next
                  </span>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate block">
                    #{nextAssignment.number} {nextAssignment.shortTitle}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

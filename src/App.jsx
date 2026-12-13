import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './pages/Home';
import AssignmentDetails from './pages/AssignmentDetails';
import Bookmarks from './pages/Bookmarks';
import Progress from './pages/Progress';
import { useProgress } from './hooks/useProgress';
import { useBookmarks } from './hooks/useBookmarks';
import { useTheme } from './hooks/useTheme';
import { ToastProvider } from './context/ToastContext';

function AppShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { completedIds, toggleCompleted, isCompleted, resetProgress } = useProgress();
  const { bookmarkedIds, toggleBookmark, isBookmarked } = useBookmarks();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070a12] text-slate-900 dark:text-slate-100 transition-colors">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        completedIds={completedIds}
        bookmarkedIds={bookmarkedIds}
      />

      <div className="lg:pl-72 flex flex-col min-h-screen">
        <Header
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          completedCount={completedIds.length}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  completedIds={completedIds}
                  bookmarkedIds={bookmarkedIds}
                  onToggleCompleted={toggleCompleted}
                  onToggleBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/assignment/:id"
              element={
                <AssignmentDetails
                  isCompleted={isCompleted}
                  isBookmarked={isBookmarked}
                  onToggleCompleted={toggleCompleted}
                  onToggleBookmark={toggleBookmark}
                  isDark={isDark}
                />
              }
            />
            <Route
              path="/bookmarks"
              element={
                <Bookmarks
                  bookmarkedIds={bookmarkedIds}
                  completedIds={completedIds}
                  onToggleBookmark={toggleBookmark}
                  onToggleCompleted={toggleCompleted}
                />
              }
            />
            <Route
              path="/progress"
              element={
                <Progress
                  completedIds={completedIds}
                  onToggleCompleted={toggleCompleted}
                  onResetProgress={resetProgress}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AppShell />
      </ToastProvider>
    </BrowserRouter>
  );
}

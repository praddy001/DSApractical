import React, { useState, useRef, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { assignments } from '../data/assignments';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search by #, title, algorithm, or language...',
  showDropdown = false,
  className = '',
}) {
  const [internalQuery, setInternalQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const query = value !== undefined ? value : internalQuery;
  const setQuery = onChange || setInternalQuery;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? assignments.filter(
        (a) =>
          a.number.includes(trimmed) ||
          String(a.id) === trimmed ||
          a.title.toLowerCase().includes(trimmed) ||
          a.category.toLowerCase().includes(trimmed) ||
          a.language.toLowerCase().includes(trimmed) ||
          a.shortDescription.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          value={query}
          onFocus={() => showDropdown && setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (showDropdown) setOpen(true);
          }}
          placeholder={placeholder}
          className="w-full pl-10 pr-9 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-2.5 p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {showDropdown && open && trimmed.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1626] shadow-2xl overflow-hidden z-50 max-h-80 overflow-y-auto">
          {matches.length === 0 ? (
            <div className="p-4 text-sm text-slate-500 dark:text-slate-400 text-center">
              No assignments found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="py-1.5">
              {matches.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigate(`/assignment/${item.id}`);
                    setOpen(false);
                    setQuery('');
                  }}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-violet-600 dark:text-violet-400">
                        #{item.number}
                      </span>
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {item.language} • {item.category}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-python';
import { Download, Terminal, Copy, Check, Scissors, WrapText } from 'lucide-react';
import CopyButton, { copyToClipboard } from './CopyButton';
import { useToast } from '../context/ToastContext';

export default function CodeViewer({
  code,
  language,
  prismLang,
  fileName,
  isDark = true,
}) {
  const { showToast } = useToast();
  const [wordWrap, setWordWrap] = useState(false);
  const [showSectionCopy, setShowSectionCopy] = useState(false);

  const lines = useMemo(() => code.split('\n'), [code]);
  const totalLines = lines.length;

  const [startLine, setStartLine] = useState(1);
  const [endLine, setEndLine] = useState(Math.min(20, totalLines));
  const [sectionCopied, setSectionCopied] = useState(false);

  const highlightedHtml = useMemo(() => {
    const grammar = Prism.languages[prismLang] || Prism.languages.clike;
    return Prism.highlight(code, grammar, prismLang);
  }, [code, prismLang]);

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${fileName}`, 'success');
  };

  const handleCopySection = async () => {
    const selectedText = window.getSelection()?.toString()?.trim();
    if (selectedText) {
      await copyToClipboard(selectedText);
      setSectionCopied(true);
      showToast('Selected code copied to clipboard!', 'success');
      setTimeout(() => setSectionCopied(false), 2000);
      return;
    }

    const from = Math.max(1, Math.min(Number(startLine) || 1, totalLines));
    const to = Math.max(from, Math.min(Number(endLine) || totalLines, totalLines));
    const slice = lines.slice(from - 1, to).join('\n');
    await copyToClipboard(slice);
    setSectionCopied(true);
    showToast(`Copied lines ${from}–${to} to clipboard!`, 'success');
    setTimeout(() => setSectionCopied(false), 2000);
  };

  const isCpp = language === 'C++';

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b101d] shadow-xl overflow-hidden">
      {/* Top Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#0f1626]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="w-4 h-4 text-violet-500 shrink-0" />
            <span className="text-xs sm:text-sm font-mono font-medium text-slate-700 dark:text-slate-200 truncate">
              {fileName}
            </span>
          </div>
          <span
            className={`px-2 py-0.5 text-[11px] font-semibold rounded-md border shrink-0 ${
              isCpp
                ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25'
                : 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25'
            }`}
          >
            {language}
          </span>
          <span className="hidden md:inline text-xs text-slate-400 font-mono">
            {totalLines} lines
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setWordWrap((w) => !w)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
              wordWrap
                ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
            title="Toggle line wrap"
          >
            <WrapText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Wrap</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSectionCopy((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
              showSectionCopy
                ? 'bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/30'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
            title="Select & copy specific line range"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Copy Section</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>

          <CopyButton
            text={code}
            label="Copy Code"
            toastMessage={`Copied ${fileName} to clipboard!`}
            size="sm"
            className="sm:px-3 sm:py-1.5 sm:text-sm"
          />
        </div>
      </div>

      {/* Optional Section Copy Bar */}
      {showSectionCopy && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-blue-50/60 dark:bg-blue-950/20 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-700 dark:text-slate-300">
            <span className="font-medium">Copy lines:</span>
            <input
              type="number"
              min={1}
              max={totalLines}
              value={startLine}
              onChange={(e) => setStartLine(e.target.value)}
              className="w-16 px-2 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-mono"
              aria-label="Start line"
            />
            <span>to</span>
            <input
              type="number"
              min={1}
              max={totalLines}
              value={endLine}
              onChange={(e) => setEndLine(e.target.value)}
              className="w-16 px-2 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-mono"
              aria-label="End line"
            />
            <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">
              (or highlight text directly in the editor and click Copy Section)
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopySection}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors"
          >
            {sectionCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{sectionCopied ? 'Copied!' : 'Copy Section'}</span>
          </button>
        </div>
      )}

      {/* Code Area with Line Numbers */}
      <div
        className={`relative flex overflow-x-auto text-[13px] sm:text-sm font-mono leading-6 ${
          isDark ? 'code-theme-dark bg-[#090d16]' : 'code-theme-light bg-[#fafbfc]'
        }`}
      >
        {/* Non-selectable line number gutter */}
        <div
          aria-hidden="true"
          className="select-none py-4 px-3 text-right text-slate-400 dark:text-slate-600 border-r border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-[#0b101d] shrink-0 sticky left-0 z-10"
        >
          {lines.map((_, idx) => {
            const lineNum = idx + 1;
            const inRange =
              showSectionCopy &&
              lineNum >= Number(startLine) &&
              lineNum <= Number(endLine);
            return (
              <div
                key={lineNum}
                className={`px-1 rounded ${
                  inRange ? 'text-blue-500 dark:text-blue-400 font-semibold' : ''
                }`}
              >
                {lineNum}
              </div>
            );
          })}
        </div>

        {/* Selectable highlighted code */}
        <pre
          className={`py-4 px-4 m-0 flex-1 ${
            wordWrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
          }`}
        >
          <code
            className={`language-${prismLang}`}
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          />
        </pre>
      </div>
    </div>
  );
}

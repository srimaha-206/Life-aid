import React from 'react';
import { Eye, Type } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext.jsx';

export function AccessibilityControls() {
  const { fontScale, cycleFontScale, highContrast, toggleHighContrast } = useAccessibility();

  return (
    <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
      {/* Font Size Toggle */}
      <button
        onClick={cycleFontScale}
        className="flex items-center space-x-1 px-2 py-1 rounded text-xs font-semibold hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition"
        title={`Current Text Size: ${fontScale.toUpperCase()}. Click to toggle.`}
        aria-label="Cycle Font Size"
      >
        <Type className="w-3.5 h-3.5" />
        <span>
          {fontScale === 'normal' && 'Text: A'}
          {fontScale === 'large' && 'Text: A+'}
          {fontScale === 'xlarge' && 'Text: A++'}
        </span>
      </button>

      {/* High Contrast Toggle */}
      <button
        onClick={toggleHighContrast}
        className={`flex items-center space-x-1 px-2 py-1 rounded text-xs font-semibold transition ${
          highContrast
            ? 'bg-yellow-400 text-black shadow-sm font-bold'
            : 'hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
        }`}
        title="Toggle High Contrast Mode"
        aria-label="Toggle High Contrast"
      >
        <Eye className="w-3.5 h-3.5" />
        <span>{highContrast ? 'Contrast ON' : 'Contrast'}</span>
      </button>
    </div>
  );
}

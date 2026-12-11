import React from 'react';

export function ProgressBar({ currentStep, totalSteps, conditionName }) {
  const percent = Math.round(((currentStep + 1) / totalSteps) * 100);

  return (
    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-xs mb-6">
      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-2">
        <span className="text-slate-600 dark:text-slate-300">
          Assessing: <strong className="text-slate-900 dark:text-white font-bold">{conditionName}</strong>
        </span>
        <span className="text-brand-600 dark:text-brand-400 font-bold">
          Step {currentStep + 1} of {totalSteps} ({percent}%)
        </span>
      </div>

      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
        <div
          className="bg-brand-600 h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

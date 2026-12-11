import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

export function QuestionCard({ question, selectedValue, onSelectOption }) {
  if (!question) return null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
      {/* Question Header */}
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/60 px-3 py-1 rounded-full">
          Assessment Question
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-3 leading-snug">
          {question.text}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Select the option that best matches the patient's current visible situation:
        </p>
      </div>

      {/* Options Stack */}
      <div className="space-y-3" role="radiogroup" aria-label={question.text}>
        {question.options.map((opt) => {
          const isSelected = selectedValue === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectOption(opt.value)}
              className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-start space-x-3.5 ${
                isSelected
                  ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/40 text-slate-900 dark:text-white shadow-md ring-2 ring-brand-500/30'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-200'
              }`}
            >
              <div className="mt-0.5 flex-shrink-0 text-brand-600 dark:text-brand-400">
                {isSelected ? (
                  <CheckCircle2 className="w-5 h-5 fill-brand-600 text-white dark:text-slate-900" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                )}
              </div>
              <div className="flex-1">
                <span className={`text-sm sm:text-base font-semibold leading-snug block ${isSelected ? 'font-bold' : ''}`}>
                  {opt.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

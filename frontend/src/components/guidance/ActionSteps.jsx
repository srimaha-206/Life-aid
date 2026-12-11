import React, { useState } from 'react';
import { CheckCircle2, ListOrdered, Check } from 'lucide-react';

export function ActionSteps({ steps = [] }) {
  const [completedSteps, setCompletedSteps] = useState({});

  const toggleStep = (index) => {
    setCompletedSteps(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 rounded-xl">
            <ListOrdered className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              WHAT TO DO NOW (STEP-BY-STEP)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Follow these sequential first-aid instructions in order. Tap a step to mark as completed.
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-slate-400">
          {Object.values(completedSteps).filter(Boolean).length} of {steps.length} done
        </span>
      </div>

      <div className="space-y-3">
        {steps.map((step, index) => {
          const isDone = !!completedSteps[index];
          return (
            <div
              key={index}
              onClick={() => toggleStep(index)}
              className={`p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-start space-x-4 ${
                isDone
                  ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 text-slate-500 line-through opacity-80'
                  : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80 hover:border-brand-400 text-slate-800 dark:text-slate-100 shadow-2xs'
              }`}
            >
              {/* Step Number or Check */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0 transition ${
                isDone
                  ? 'bg-emerald-600 text-white'
                  : 'bg-brand-600 text-white shadow-xs'
              }`}>
                {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : index + 1}
              </div>

              {/* Text */}
              <div className="flex-1">
                <p className="text-sm sm:text-base font-semibold leading-relaxed">
                  {step}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

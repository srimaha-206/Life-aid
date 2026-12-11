import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export function DosAndDonts({ dos = [], donts = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* DO'S */}
      <div className="bg-safe-50/60 dark:bg-safe-950/20 border-2 border-safe-200 dark:border-safe-900 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center space-x-2.5 text-safe-700 dark:text-safe-400">
          <div className="p-2 bg-safe-100 dark:bg-safe-900/60 rounded-xl">
            <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight">DO'S (RECOMMENDED)</h3>
            <p className="text-xs text-safe-600 dark:text-safe-500">Verified safe best practices</p>
          </div>
        </div>

        <ul className="space-y-3 pt-2">
          {dos.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
              <span className="w-5 h-5 rounded-full bg-safe-600 text-white flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0">
                ✓
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* DON'TS */}
      <div className="bg-emergency-50/60 dark:bg-emergency-950/20 border-2 border-emergency-200 dark:border-emergency-900 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center space-x-2.5 text-emergency-700 dark:text-emergency-400">
          <div className="p-2 bg-emergency-100 dark:bg-emergency-900/60 rounded-xl">
            <XCircle className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight">DON'TS (DANGEROUS)</h3>
            <p className="text-xs text-emergency-600 dark:text-emergency-500">Avoid harmful or outdated remedies</p>
          </div>
        </div>

        <ul className="space-y-3 pt-2">
          {donts.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
              <span className="w-5 h-5 rounded-full bg-emergency-600 text-white flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0">
                ✕
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

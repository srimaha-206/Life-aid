import React from 'react';
import { AlertOctagon, ArrowUpRight } from 'lucide-react';
import { useEmergency } from '../../context/EmergencyContext.jsx';

export function WarningSigns({ warningSigns = [], medicalRecommendation }) {
  const { openEmergencyCallModal, currentNumbers } = useEmergency();

  if (!warningSigns || warningSigns.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-rose-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-rose-700 shadow-xl space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2.5 bg-rose-600/30 text-rose-300 rounded-xl border border-rose-500/40">
          <AlertOctagon className="w-7 h-7 animate-pulse" />
        </div>
        <div>
          <h3 className="text-xl font-black tracking-tight text-white">
            CRITICAL WARNING SIGNS (RED FLAGS)
          </h3>
          <p className="text-xs text-rose-200">
            If any of the following symptoms appear or worsen, seek immediate emergency medical care:
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {warningSigns.map((sign, idx) => (
          <li
            key={idx}
            className="p-3.5 bg-white/5 rounded-2xl border border-white/10 flex items-start space-x-2.5 text-xs sm:text-sm font-semibold text-rose-100"
          >
            <span className="w-2 h-2 rounded-full bg-rose-400 mt-1.5 flex-shrink-0 animate-ping"></span>
            <span className="leading-snug">{sign}</span>
          </li>
        ))}
      </ul>

      {medicalRecommendation && (
        <div className="p-4 rounded-2xl bg-white/10 border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase font-black text-rose-300 tracking-wider">
              Professional Care Recommendation
            </span>
            <p className="text-sm font-bold text-white mt-0.5">
              {medicalRecommendation}
            </p>
          </div>

          <button
            onClick={() => openEmergencyCallModal('Emergency Dispatch', currentNumbers.universal || '112')}
            className="flex-shrink-0 px-4 py-2 bg-emergency-600 hover:bg-emergency-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center space-x-1.5"
          >
            <span>CALL {currentNumbers.universal || '112'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

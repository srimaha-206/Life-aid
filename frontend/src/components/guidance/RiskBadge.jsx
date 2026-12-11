import React from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2 } from 'lucide-react';

export function RiskBadge({ riskLevel, badgeText }) {
  const level = (riskLevel || 'LOW').toUpperCase();

  if (level === 'HIGH') {
    return (
      <div className="bg-emergency-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-emergency-600/25 border-2 border-emergency-500 animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-white text-emergency-600 rounded-2xl shadow-inner flex-shrink-0 animate-pulse-fast">
              <ShieldAlert className="w-8 h-8 stroke-[2.5]" />
            </div>
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-emergency-700 text-white text-xs font-black tracking-widest uppercase mb-1">
                <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                <span>CRITICAL LEVEL: HIGH RISK</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                {badgeText || 'IMMEDIATE EMERGENCY ACTION REQUIRED'}
              </h2>
              <p className="text-sm text-emergency-100 mt-1 font-medium">
                Professional emergency medical attention is strongly recommended. Follow the immediate safety steps below.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (level === 'MEDIUM') {
    return (
      <div className="bg-caution-500 text-slate-900 rounded-3xl p-6 sm:p-8 shadow-lg shadow-caution-500/20 border-2 border-caution-600 animate-fadeIn">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-white text-caution-600 rounded-2xl shadow-inner flex-shrink-0">
            <AlertTriangle className="w-8 h-8 stroke-[2.5]" />
          </div>
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-caution-600 text-white text-xs font-black tracking-widest uppercase mb-1">
              <span>PRIORITY LEVEL: MEDIUM RISK</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              {badgeText || 'PROMPT FIRST AID & CLINICAL ATTENTION NEEDED'}
            </h2>
            <p className="text-sm text-amber-950 mt-1 font-medium">
              Administer first-aid stabilization now. Seek professional medical evaluation at an urgent care clinic.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-safe-600 text-white rounded-3xl p-6 sm:p-8 shadow-lg shadow-safe-600/20 border-2 border-safe-500 animate-fadeIn">
      <div className="flex items-start space-x-4">
        <div className="p-3 bg-white text-safe-600 rounded-2xl shadow-inner flex-shrink-0">
          <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
        </div>
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-safe-700 text-white text-xs font-black tracking-widest uppercase mb-1">
            <span>STABLE LEVEL: LOW RISK</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            {badgeText || 'HOMECARE & ROUTINE FIRST AID APPROPRIATE'}
          </h2>
          <p className="text-sm text-safe-100 mt-1 font-medium">
            Condition is suitable for conservative home first-aid. Monitor for any worsening warning signs.
          </p>
        </div>
      </div>
    </div>
  );
}

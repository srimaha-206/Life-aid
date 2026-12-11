import React, { useState, useEffect } from 'react';
import { X, BookOpen, ShieldAlert, CheckCircle2, AlertTriangle, Printer, RotateCcw } from 'lucide-react';
import { fetchDirectGuidance } from '../../services/api.js';
import { ActionSteps } from '../guidance/ActionSteps.jsx';
import { DosAndDonts } from '../guidance/DosAndDonts.jsx';
import { WarningSigns } from '../guidance/WarningSigns.jsx';
import { FirstAidTimer } from '../guidance/FirstAidTimer.jsx';

export function QuickGuideModal({ conditionId, isOpen, onClose, onStartTriage }) {
  const [selectedRisk, setSelectedRisk] = useState('low');
  const [guidanceData, setGuidanceData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && conditionId) {
      loadTierGuidance(selectedRisk);
    }
  }, [isOpen, conditionId, selectedRisk]);

  const loadTierGuidance = async (risk) => {
    try {
      setLoading(true);
      const res = await fetchDirectGuidance(conditionId, risk);
      setGuidanceData(res);
    } catch (err) {
      console.error('Failed to load direct guidance:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !conditionId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-brand-600 text-white rounded-2xl shadow-xs">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-100 dark:bg-brand-950 px-2 py-0.5 rounded">
                  Direct Reference Protocol
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white capitalize">
                {guidanceData?.condition?.name || conditionId} First-Aid Guide
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Risk Level Switcher Tabs */}
        <div className="px-6 py-3 bg-slate-100 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <div className="flex space-x-2">
            <button
              onClick={() => setSelectedRisk('low')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                selectedRisk === 'low'
                  ? 'bg-safe-600 text-white shadow'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Low Risk (Homecare)</span>
            </button>

            <button
              onClick={() => setSelectedRisk('medium')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                selectedRisk === 'medium'
                  ? 'bg-caution-500 text-slate-950 shadow font-black'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Medium Risk (Clinic)</span>
            </button>

            <button
              onClick={() => setSelectedRisk('high')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                selectedRisk === 'high'
                  ? 'bg-emergency-600 text-white shadow'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>High Risk (Emergency EMS)</span>
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              onStartTriage(conditionId);
            }}
            className="text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 underline"
          >
            Start Interactive Triage Quiz →
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading ? (
            <div className="py-16 text-center text-slate-500 animate-pulse">
              Loading verified clinical protocol...
            </div>
          ) : guidanceData?.guidance ? (
            <div className="space-y-6">
              {/* Summary */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {guidanceData.guidance.summary}
              </div>

              {/* Timer if available */}
              {guidanceData.guidance.timer && (
                <FirstAidTimer timerConfig={guidanceData.guidance.timer} />
              )}

              {/* Action Steps */}
              <ActionSteps steps={guidanceData.guidance.steps} />

              {/* Do's and Don'ts */}
              <DosAndDonts
                dos={guidanceData.guidance.dos}
                donts={guidanceData.guidance.donts}
              />

              {/* Warning Signs */}
              <WarningSigns
                warningSigns={guidanceData.guidance.warningSigns}
                medicalRecommendation={guidanceData.guidance.medicalRecommendation}
              />
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500">
              Guidance details currently unavailable.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Source: WHO & Red Cross First Aid Verified Matrix
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition flex items-center space-x-1"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Guide</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-slate-800 text-white rounded-xl text-xs font-bold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import {
  PhoneCall,
  Hospital,
  Printer,
  RotateCcw,
  Clock,
  Activity,
  CheckCircle,
  Share2,
  FileText
} from 'lucide-react';
import { RiskBadge } from './RiskBadge.jsx';
import { ActionSteps } from './ActionSteps.jsx';
import { FirstAidTimer } from './FirstAidTimer.jsx';
import { DosAndDonts } from './DosAndDonts.jsx';
import { WarningSigns } from './WarningSigns.jsx';
import { AudioNarrator } from './AudioNarrator.jsx';
import { useEmergency } from '../../context/EmergencyContext.jsx';

export function GuidanceResult({ assessment, onRestart, onFindHospitals }) {
  const { openEmergencyCallModal, currentNumbers } = useEmergency();

  if (!assessment || !assessment.guidance) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">No assessment data available.</p>
        <button
          onClick={onRestart}
          className="mt-4 px-4 py-2 bg-brand-600 text-white rounded-xl text-sm"
        >
          Start Assessment
        </button>
      </div>
    );
  }

  const { condition, evaluation, guidance, timestamp, assessmentId } = assessment;
  const isHighRisk = evaluation.riskLevel === 'HIGH';

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      const summaryText = `[LIFE AID TRIAGE SUMMARY]\nCondition: ${condition.name}\nRisk Level: ${evaluation.riskLevel}\nPrimary Action: ${evaluation.primaryAction}\nTime: ${new Date(timestamp).toLocaleString()}`;
      navigator.clipboard.writeText(summaryText);
      alert('Triage summary copied to clipboard! Share with paramedics or emergency contacts.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 sm:py-10 px-4 space-y-8 animate-fadeIn">
      {/* Assessment Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-brand-600" />
          <span className="font-semibold text-slate-900 dark:text-white">
            Assessment ID: <code className="font-mono font-normal">{assessmentId || 'ASSESS-01'}</code>
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-3.5 h-3.5" />
          <span>{new Date(timestamp || Date.now()).toLocaleTimeString()} ({new Date(timestamp || Date.now()).toLocaleDateString()})</span>
        </div>
      </div>

      {/* Prominent Risk Banner */}
      <RiskBadge
        riskLevel={evaluation.riskLevel}
        badgeText={guidance.badgeText}
      />

      {/* Emergency Immediate Action Alert if HIGH RISK */}
      {isHighRisk && (
        <div className="bg-emergency-50 dark:bg-emergency-950/60 border-2 border-emergency-500 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <PhoneCall className="w-7 h-7 text-emergency-600 animate-bounce flex-shrink-0" />
            <div>
              <h4 className="text-base font-black text-emergency-900 dark:text-emergency-200">
                CRITICAL EMERGENCY PROTOCOL ACTIVE
              </h4>
              <p className="text-xs sm:text-sm text-emergency-700 dark:text-emergency-300 font-medium">
                {evaluation.primaryAction}
              </p>
            </div>
          </div>

          <button
            onClick={() => openEmergencyCallModal('Emergency Dispatch', currentNumbers.universal || '112')}
            className="w-full sm:w-auto px-6 py-3.5 bg-emergency-600 hover:bg-emergency-700 text-white font-black rounded-2xl shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2 text-sm flex-shrink-0 active:scale-95"
          >
            <PhoneCall className="w-4 h-4 fill-current" />
            <span>CALL {currentNumbers.universal || '112'} NOW</span>
          </button>
        </div>
      )}

      {/* Audio Hands-free Voice Narrator */}
      <AudioNarrator
        steps={guidance.steps}
        summary={guidance.summary}
      />

      {/* Interactive First-Aid Timer (if configured for this tier) */}
      {guidance.timer && (
        <FirstAidTimer timerConfig={guidance.timer} />
      )}

      {/* Step-by-Step Action Plan */}
      <ActionSteps steps={guidance.steps} />

      {/* Do's & Don'ts Matrix */}
      <DosAndDonts
        dos={guidance.dos}
        donts={guidance.donts}
      />

      {/* Warning Signs & Red Flags */}
      <WarningSigns
        warningSigns={guidance.warningSigns}
        medicalRecommendation={guidance.medicalRecommendation}
      />

      {/* Bottom Action Toolbar */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center space-x-2">
          <button
            onClick={onRestart}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>New Assessment</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <Printer className="w-4 h-4" />
            <span>Print Guidance Sheet</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Summary</span>
          </button>
        </div>

        <button
          onClick={onFindHospitals}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition"
        >
          <Hospital className="w-4 h-4" />
          <span>Find Nearest Emergency Facilities</span>
        </button>
      </div>
    </div>
  );
}

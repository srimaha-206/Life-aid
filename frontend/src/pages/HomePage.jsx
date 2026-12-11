import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Flame,
  Droplet,
  Activity,
  UserX,
  Wind,
  Thermometer,
  MessageSquare,
  CloudSnow,
  Zap,
  Bandage,
  AlertCircle,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  BookOpen,
  Hospital,
  Sparkles,
  ShieldCheck,
  Search
} from 'lucide-react';
import { fetchConditions } from '../services/api.js';
import { useEmergency } from '../context/EmergencyContext.jsx';

// Map icon names to Lucide components
const iconMap = {
  Droplet: Droplet,
  Flame: Flame,
  Activity: Activity,
  UserX: UserX,
  Wind: Wind,
  ShieldAlert: ShieldAlert,
  Thermometer: Thermometer,
  MessageSquare: MessageSquare,
  CloudSnow: CloudSnow,
  Zap: Zap,
  Bandage: Bandage,
  AlertCircle: AlertCircle
};

export function HomePage({ onStartAssessment, onOpenQuickGuide, onNavigate }) {
  const [conditions, setConditions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const { openEmergencyCallModal, currentNumbers } = useEmergency();

  useEffect(() => {
    fetchConditions()
      .then((data) => setConditions(data || []))
      .catch((err) => console.error('Failed to load conditions:', err))
      .finally(() => setLoading(false));
  }, []);

  const emergencyConditions = conditions.filter((c) => c.category === 'Emergency');
  const minorConditions = conditions.filter((c) => c.category === 'Minor Illness');

  const displayedConditions =
    activeTab === 'emergency'
      ? emergencyConditions
      : activeTab === 'minor'
      ? minorConditions
      : conditions;

  return (
    <div className="space-y-16 py-6 sm:py-10 animate-fadeIn">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white p-8 sm:p-14 shadow-2xl border border-slate-800">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emergency-600/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emergency-600/30 border border-emergency-500/40 text-emergency-200 text-xs font-black uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emergency-500 animate-ping"></span>
              <span>Validated Emergency First-Aid Triage</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Quick, Clear First-Aid Guidance <span className="text-transparent bg-clip-text bg-gradient-to-r from-emergency-400 to-amber-300">When You Need It.</span>
            </h1>

            <p className="text-base sm:text-xl text-slate-300 leading-relaxed font-normal">
              Structured, rule-based medical decision support for emergencies and minor illnesses. Instant step-by-step action plans, risk classification, and dispatch coordination in under 30 seconds.
            </p>

            {/* Hero CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onStartAssessment('bleeding')}
                className="px-7 py-4 bg-emergency-600 hover:bg-emergency-700 text-white rounded-2xl font-black text-base sm:text-lg shadow-lg hover:shadow-emergency-600/40 transition flex items-center space-x-2 active:scale-95"
              >
                <span>GET IMMEDIATE GUIDANCE</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigate('directory')}
                className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-2xl font-bold text-sm sm:text-base border border-slate-700 transition flex items-center space-x-2"
              >
                <BookOpen className="w-4 h-4 text-brand-400" />
                <span>First-Aid Protocols</span>
              </button>

              <button
                onClick={() => onNavigate('hospitals')}
                className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-2xl font-bold text-sm sm:text-base border border-slate-700 transition flex items-center space-x-2"
              >
                <Hospital className="w-4 h-4 text-emerald-400" />
                <span>Find 24/7 Hospitals</span>
              </button>
            </div>

            {/* Quick Safety stats */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-800 text-xs text-slate-400 font-medium">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-safe-400 flex-shrink-0" />
                <span>100% Deterministic Rule Engine</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-safe-400 flex-shrink-0" />
                <span>No Hallucinating AI</span>
              </div>
              <div className="flex items-center space-x-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-safe-400 flex-shrink-0" />
                <span>12 Clinical Protocols</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Condition Catalog / Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-brand-600 mb-1">
              <ShieldAlert className="w-4 h-4" />
              <span>Select Condition or Symptoms</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Emergency & Minor Illness Guidance
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Choose an emergency situation to begin structured triage assessment or view direct first-aid guidance.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'all'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              All (12)
            </button>
            <button
              onClick={() => setActiveTab('emergency')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                activeTab === 'emergency'
                  ? 'bg-emergency-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Emergency (5)</span>
            </button>
            <button
              onClick={() => setActiveTab('minor')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                activeTab === 'minor'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Minor Illness (7)</span>
            </button>
          </div>
        </div>

        {/* Conditions Grid */}
        {loading ? (
          <div className="py-20 text-center text-slate-500 animate-pulse font-semibold">
            Loading clinical condition catalog...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedConditions.map((cond) => {
              const IconComp = iconMap[cond.icon] || AlertCircle;
              const isEmergency = cond.category === 'Emergency';

              return (
                <div
                  key={cond.id}
                  className={`bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 transition-all hover:shadow-xl flex flex-col justify-between group ${
                    isEmergency
                      ? 'border-slate-200 dark:border-slate-800 hover:border-emergency-500'
                      : 'border-slate-200 dark:border-slate-800 hover:border-brand-500'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Icon & Category Badge */}
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                        isEmergency
                          ? 'bg-emergency-50 text-emergency-600 dark:bg-emergency-950/60 dark:text-emergency-400'
                          : 'bg-brand-50 text-brand-600 dark:bg-brand-950/60 dark:text-brand-400'
                      }`}>
                        <IconComp className="w-6 h-6 stroke-[2.2]" />
                      </div>

                      <span className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isEmergency
                          ? 'bg-emergency-100 text-emergency-800 dark:bg-emergency-900/60 dark:text-emergency-300'
                          : 'bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-300'
                      }`}>
                        {cond.category}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                        {cond.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                        {cond.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-6 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onOpenQuickGuide(cond.id)}
                      className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center space-x-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Direct Guide</span>
                    </button>

                    <button
                      onClick={() => onStartAssessment(cond.id)}
                      className={`px-5 py-2.5 rounded-xl font-black text-xs text-white shadow-md transition flex items-center space-x-1.5 active:scale-95 ${
                        isEmergency
                          ? 'bg-emergency-600 hover:bg-emergency-700 shadow-emergency-600/30'
                          : 'bg-brand-600 hover:bg-brand-700 shadow-brand-600/30'
                      }`}
                    >
                      <span>START ASSESSMENT</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* How It Works Section */}
      <section className="bg-slate-100 dark:bg-slate-900/60 py-16 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-600 bg-brand-50 dark:bg-brand-950 px-3 py-1 rounded-full">
              System Architecture & Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              How the Rule Engine Operates
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              LIFE AID uses a clinical decision tree to classify severity without artificial hallucination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white font-black flex items-center justify-center text-lg">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Structured Symptom Input</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                User answers targeted, condition-specific questions on visible symptoms, consciousness, and duration.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white font-black flex items-center justify-center text-lg">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Deterministic Rule Engine</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Evaluates responses against verified clinical emergency protocols and red flag criteria.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white font-black flex items-center justify-center text-lg">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Risk Stratification</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Classifies situation into Low (Homecare), Medium (Urgent Clinic), or High (Immediate EMS).
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white font-black flex items-center justify-center text-lg">
                4
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Verified Actionable Steps</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Presents numbered steps, interactive action timers, audio narration, and safety Do's and Don'ts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Assistance Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emergency-700 via-emergency-600 to-emergency-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Need Immediate Professional Assistance?
            </h3>
            <p className="text-sm text-emergency-100 leading-relaxed">
              If someone is unresponsive, choking, having severe chest pain, or bleeding uncontrollably, dispatch emergency services immediately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openEmergencyCallModal('Emergency Services', currentNumbers.universal || '112')}
              className="px-6 py-4 bg-white text-emergency-700 hover:bg-emergency-50 font-black rounded-2xl shadow-lg transition flex items-center space-x-2 text-base active:scale-95"
            >
              <PhoneCall className="w-5 h-5 fill-current" />
              <span>CALL {currentNumbers.universal || '112'} NOW</span>
            </button>

            <button
              onClick={() => onNavigate('hospitals')}
              className="px-6 py-4 bg-emergency-800 hover:bg-emergency-900 text-white font-bold rounded-2xl border border-emergency-500/50 transition flex items-center space-x-2 text-sm"
            >
              <Hospital className="w-4 h-4" />
              <span>Find Nearby Hospital</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

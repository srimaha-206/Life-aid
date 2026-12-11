import React from 'react';
import {
  ShieldCheck,
  Activity,
  Code2,
  Lock,
  HeartHandshake,
  CheckCircle2,
  FileCheck,
  Layers,
  Terminal,
  Volume2
} from 'lucide-react';

export function AboutPage({ onStartBleedingDemo }) {
  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 px-4 sm:px-6 space-y-12 animate-fadeIn">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-brand-600 bg-brand-50 dark:bg-brand-950/60 px-3.5 py-1 rounded-full">
          <ShieldCheck className="w-4 h-4" />
          <span>System Design & Project Overview</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          About LIFE AID System
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Emergency First Response and Homecare Guidance Platform with a 100% Deterministic Rule Engine.
        </p>
      </div>

      {/* Core Principle Callout */}
      <div className="bg-gradient-to-br from-brand-900 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-brand-700 shadow-xl space-y-4">
        <div className="flex items-center space-x-3 text-brand-300">
          <FileCheck className="w-7 h-7" />
          <h2 className="text-xl font-black tracking-tight uppercase">
            Fundamental Architecture Principle
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
          Unlike generic conversational chatbots that generate unverified, hallucinated medical answers, <strong>LIFE AID</strong> operates strictly as a <strong>deterministic, rule-based decision matrix</strong>:
        </p>

        <div className="p-4 rounded-2xl bg-white/10 font-mono text-xs sm:text-sm text-brand-200 border border-white/15 overflow-x-auto">
          User Input → Rule Engine Evaluation → Risk Classification (LOW / MEDIUM / HIGH) → Verified Protocol Delivery → Action Dispatch
        </div>
      </div>

      {/* Evaluator 3-Minute Demo Guide */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emergency-600 text-white rounded-2xl">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Project Evaluator Walkthrough (3-Minute Demonstration)
              </h3>
              <p className="text-xs text-slate-500">
                Step-by-step presentation script to demonstrate real-time triage and rule evaluation.
              </p>
            </div>
          </div>

          <button
            onClick={onStartBleedingDemo}
            className="px-4 py-2 bg-emergency-600 hover:bg-emergency-700 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Launch Demo Scenario
          </button>
        </div>

        <ol className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <li className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-start space-x-3">
            <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">1</span>
            <div>
              <strong className="text-slate-900 dark:text-white">Explain the Community Problem:</strong>
              <p className="text-slate-500 mt-0.5">Panic, lack of immediate first-aid knowledge during emergencies, and risky home remedies lead to avoidable fatalities before ambulances arrive.</p>
            </div>
          </li>

          <li className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-start space-x-3">
            <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">2</span>
            <div>
              <strong className="text-slate-900 dark:text-white">Select Bleeding & Hemorrhage:</strong>
              <p className="text-slate-500 mt-0.5">Demonstrate structured symptom selection (Rapid spurting blood, uncontrolled seeping, dizziness/shock signs).</p>
            </div>
          </li>

          <li className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-start space-x-3">
            <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">3</span>
            <div>
              <strong className="text-slate-900 dark:text-white">Show Deterministic Risk Classification:</strong>
              <p className="text-slate-500 mt-0.5">The system computes <strong>HIGH RISK</strong> instantly with matched rule <code>RULE_BLEED_001_SEVERE_OR_SHOCK</code>.</p>
            </div>
          </li>

          <li className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-start space-x-3">
            <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">4</span>
            <div>
              <strong className="text-slate-900 dark:text-white">Highlight Actionable Tools:</strong>
              <p className="text-slate-500 mt-0.5">Interactive 10-Minute Pressure Hold Timer, Web Speech Voice Narrator for hands-free listening, safety Do's & Don'ts, and 1-click Dispatch call modal.</p>
            </div>
          </li>
        </ol>
      </div>

      {/* Technical Architecture Specs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="p-3 bg-brand-50 dark:bg-brand-950/60 text-brand-600 rounded-2xl w-fit">
            <Layers className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">Full-Stack Modularity</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Clean separation of React frontend, Node/Express REST API, and decoupled JSON data schemas for effortless condition scalability.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 rounded-2xl w-fit">
            <Activity className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">100% Automated Testing</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Unit test suites for all 12 rule sets, integration API tests, and 15 clinical scenario matrices verifying deterministic accuracy.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="p-3 bg-purple-50 dark:bg-purple-950/60 text-purple-600 rounded-2xl w-fit">
            <Volume2 className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">Accessibility & Audio</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            High Contrast modes, multi-level text scaling, keyboard navigation, and native browser Web Speech API voice readout.
          </p>
        </div>
      </div>
    </div>
  );
}

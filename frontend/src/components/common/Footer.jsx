import React from 'react';
import { ShieldCheck, PhoneCall, Heart, ExternalLink, ShieldAlert, Activity } from 'lucide-react';
import { useEmergency } from '../../context/EmergencyContext.jsx';

export function Footer({ setView }) {
  const { currentNumbers, activeCountry } = useEmergency();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-emergency-600 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                LIFE<span className="text-emergency-500">AID</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Deterministic rule-based emergency triage & homecare guidance. Built to deliver rapid, verified life-saving protocols in critical moments.
            </p>
            <div className="inline-flex items-center space-x-1.5 text-xs text-emerald-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Deterministic Rule Engine v1.0</span>
            </div>
          </div>

          {/* Emergency Dispatch */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center space-x-1.5">
              <PhoneCall className="w-4 h-4 text-emergency-500" />
              <span>Emergency Dispatch ({activeCountry})</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Universal Emergency:</span>
                <span className="font-bold text-emergency-400">{currentNumbers.universal || '112'}</span>
              </li>
              <li className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Ambulance / EMS:</span>
                <span className="font-bold text-slate-200">{currentNumbers.ambulance || '112'}</span>
              </li>
              <li className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Police Dispatch:</span>
                <span className="font-bold text-slate-200">{currentNumbers.police || '112'}</span>
              </li>
              <li className="flex justify-between py-1">
                <span className="text-slate-400">Poison Control:</span>
                <span className="font-bold text-amber-400">{currentNumbers.poisonControl || '1-800-222-1222'}</span>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Quick Access</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setView('emergency-guide')} className="hover:text-white transition">
                  Critical Emergency Protocols
                </button>
              </li>
              <li>
                <button onClick={() => setView('minor-illness')} className="hover:text-white transition">
                  Minor Illness & Homecare
                </button>
              </li>
              <li>
                <button onClick={() => setView('hospitals')} className="hover:text-white transition">
                  Find Nearest 24/7 ER Hospitals
                </button>
              </li>
              <li>
                <button onClick={() => setView('directory')} className="hover:text-white transition">
                  First-Aid Encyclopedia
                </button>
              </li>
              <li>
                <button onClick={() => setView('about')} className="hover:text-white transition">
                  About Decision Rules & Architecture
                </button>
              </li>
            </ul>
          </div>

          {/* Medical Principles */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center space-x-1">
              <ShieldAlert className="w-4 h-4 text-brand-400" />
              <span>Safety Principles</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Strict deterministic safety matrix. LIFE AID never generates ungrounded medical diagnosis and complies with WHO, Red Cross, and AHA first-aid standards.
            </p>
            <div className="mt-3 p-2.5 bg-slate-800/60 rounded-lg border border-slate-700/60 text-[11px] text-slate-300">
              ⚡ <strong>100% Rule-Based:</strong> No hallucinating AI models dictate emergency decisions.
            </div>
          </div>
        </div>

        {/* Bottom copyright & disclaimers */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 LIFE AID System. Developed for Social Good & Emergency First Response.</p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <span>Made with</span>
              <Heart className="w-3.5 h-3.5 text-emergency-500 fill-current" />
              <span>for immediate first aid</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

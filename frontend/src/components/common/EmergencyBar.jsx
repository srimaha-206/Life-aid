import React from 'react';
import { PhoneCall, Globe, AlertTriangle } from 'lucide-react';
import { useEmergency } from '../../context/EmergencyContext.jsx';

export function EmergencyBar() {
  const { currentNumbers, activeCountry, selectCountry, countriesList, openEmergencyCallModal } = useEmergency();

  return (
    <div className="emergency-top-bar bg-emergency-600 text-white px-3 py-2 text-xs sm:text-sm font-medium shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span className="font-semibold tracking-wide">
            LIFE-THREATENING EMERGENCY?
          </span>
          <span className="hidden md:inline text-emergency-100">
            Immediate dispatch available:
          </span>
        </div>

        <div className="flex items-center space-x-3">
          {/* Country Selector */}
          <div className="flex items-center space-x-1 bg-emergency-700/80 rounded px-2 py-0.5 text-xs">
            <Globe className="w-3.5 h-3.5 text-emergency-200" />
            <select
              value={activeCountry}
              onChange={(e) => selectCountry(e.target.value)}
              className="bg-transparent text-white border-none focus:ring-0 text-xs cursor-pointer outline-none"
              aria-label="Select Emergency Region"
            >
              {countriesList.length > 0 ? (
                countriesList.map((c) => (
                  <option key={c.code} value={c.code} className="text-slate-900 bg-white">
                    {c.country} ({c.universal})
                  </option>
                ))
              ) : (
                <option value="Universal" className="text-slate-900 bg-white">Universal (112)</option>
              )}
            </select>
          </div>

          {/* Quick Call Button */}
          <button
            onClick={() => openEmergencyCallModal('Emergency Services', currentNumbers.universal || '112')}
            className="flex items-center space-x-1.5 bg-white text-emergency-700 hover:bg-emergency-50 px-2.5 py-1 rounded font-bold shadow transition active:scale-95"
            aria-label={`Call Emergency Services at ${currentNumbers.universal || '112'}`}
          >
            <PhoneCall className="w-3.5 h-3.5 fill-current" />
            <span>DIAL {currentNumbers.universal || '112'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { PhoneCall, X, MapPin, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useEmergency } from '../../context/EmergencyContext.jsx';

export function EmergencyModal() {
  const { isEmergencyModalOpen, closeEmergencyCallModal, modalCallInfo } = useEmergency();
  const [userLocation, setUserLocation] = useState(null);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    if (isEmergencyModalOpen && 'geolocation' in navigator) {
      setLocating(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude.toFixed(4),
            lng: pos.coords.longitude.toFixed(4)
          });
          setLocating(false);
        },
        (err) => {
          console.warn('Geolocation unavailable:', err.message);
          setLocating(false);
        },
        { timeout: 8000 }
      );
    }
  }, [isEmergencyModalOpen]);

  if (!isEmergencyModalOpen || !modalCallInfo) return null;

  const handleCall = () => {
    window.location.href = `tel:${modalCallInfo.number.replace(/[^0-9+]/g, '')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border-2 border-emergency-500 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-emergency-600 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emergency-700 rounded-xl">
              <PhoneCall className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight">CONFIRM EMERGENCY DISPATCH</h3>
              <p className="text-xs text-emergency-100 font-medium">
                {modalCallInfo.serviceName}
              </p>
            </div>
          </div>
          <button
            onClick={closeEmergencyCallModal}
            className="p-1.5 rounded-full hover:bg-emergency-700 transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Big Number Call Banner */}
          <div className="text-center py-4 px-6 bg-emergency-50 dark:bg-emergency-950/40 rounded-2xl border border-emergency-200 dark:border-emergency-900">
            <p className="text-xs uppercase font-bold text-emergency-700 dark:text-emergency-400 tracking-wider">
              Calling Direct Emergency Line
            </p>
            <div className="text-3xl sm:text-4xl font-black text-emergency-600 dark:text-emergency-300 my-1">
              {modalCallInfo.number}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Toll-free 24/7 priority emergency connection
            </p>
          </div>

          {/* Location Handover Assistance */}
          <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-200 font-bold text-xs uppercase tracking-wider mb-1.5">
              <MapPin className="w-4 h-4 text-brand-600" />
              <span>Location to Read to Dispatcher</span>
            </div>
            {locating ? (
              <p className="text-xs text-slate-500 animate-pulse">Acquiring current GPS coordinates...</p>
            ) : userLocation ? (
              <div className="text-xs font-mono bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                Lat: {userLocation.lat}, Lng: {userLocation.lng} (Share landmarks or street name)
              </div>
            ) : (
              <p className="text-xs text-slate-500">State your full address, building name, landmark, and room number.</p>
            )}
          </div>

          {/* Dispatcher Checklist */}
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Dispatcher Handover Checklist:
            </p>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <li className="flex items-start space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-safe-600 mt-0.5 flex-shrink-0" />
                <span>1. State the exact location first (so help can be sent even if disconnected).</span>
              </li>
              <li className="flex items-start space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-safe-600 mt-0.5 flex-shrink-0" />
                <span>2. Describe the victim's age, breathing status, and consciousness.</span>
              </li>
              <li className="flex items-start space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-safe-600 mt-0.5 flex-shrink-0" />
                <span>3. Do NOT hang up until the operator tells you to.</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={closeEmergencyCallModal}
              className="w-full py-3 px-4 rounded-xl border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleCall}
              className="w-full py-3 px-4 rounded-xl bg-emergency-600 hover:bg-emergency-700 text-white font-black shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2 text-base active:scale-95"
            >
              <PhoneCall className="w-5 h-5 fill-current" />
              <span>CALL NOW</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

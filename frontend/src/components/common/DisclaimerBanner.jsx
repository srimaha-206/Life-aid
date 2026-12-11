import React from 'react';
import { Info } from 'lucide-react';

export function DisclaimerBanner() {
  return (
    <div className="bg-amber-50 border-y border-amber-200 text-amber-900 px-4 py-2.5 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto flex items-start sm:items-center space-x-2">
        <Info className="w-4 h-4 text-amber-700 mt-0.5 sm:mt-0 flex-shrink-0" />
        <p className="leading-tight">
          <strong className="font-semibold">Medical Safety Notice:</strong> LIFE AID provides preliminary first-aid and homecare guidance based on standard clinical first-responder protocols. It does not replace professional emergency medical diagnosis or hospital treatment. In critical emergencies, contact emergency services immediately.
        </p>
      </div>
    </div>
  );
}

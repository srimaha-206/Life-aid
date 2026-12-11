import React from 'react';
import { GuidanceResult } from '../components/guidance/GuidanceResult.jsx';

export function ResultPage({ assessment, onRestart, onFindHospitals }) {
  return (
    <GuidanceResult
      assessment={assessment}
      onRestart={onRestart}
      onFindHospitals={onFindHospitals}
    />
  );
}

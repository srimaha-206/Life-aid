/**
 * Cough & Respiratory Irritation Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateCough(answers = {}) {
  const nature = answers.cough_nature;
  const duration = answers.cough_duration;
  const chest = answers.associated_chest_signs;

  // HIGH RISK: Hemoptysis (blood in sputum) OR barking stridor with respiratory distress OR sharp pleuritic chest pain with high fever
  if (
    nature === 'blood_in_phlegm' ||
    nature === 'barking_stridor' ||
    chest === 'sharp_pleuritic_pain'
  ) {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_COUGH_001_HEMOPTYSIS_OR_PLEURISY',
      primaryAction: 'Seek IMMEDIATE emergency care. Keep patient sitting upright. Do not give cough suppressants. Monitor breathing closely.',
      rationale: 'Hemoptysis, acute stridor, or pleuritic pain suggests severe lower respiratory tract pathology or pulmonary vascular compromise.'
    };
  }

  // MEDIUM RISK: Productive colored phlegm OR cough lasting > 3 weeks OR moderate chest soreness
  if (
    nature === 'productive_phlegm' ||
    duration === 'over_three_weeks' ||
    duration === 'one_to_three_weeks' ||
    chest === 'mild_chest_soreness'
  ) {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_COUGH_002_SUBACUTE_PRODUCTIVE',
      primaryAction: 'Stay hydrated, practice deep breathing, avoid suppressing productive cough, and schedule a doctor exam for chest auscultation.',
      rationale: 'Subacute productive cough requiring clinical lung examination and possible chest radiography.'
    };
  }

  // LOW RISK: Dry, tickly cough < 1 week with mild throat scratch
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_COUGH_003_ACUTE_DRY_VIRAL',
    primaryAction: 'Drink warm fluids, take 1-2 tsp honey (if > 1 yr), use steam inhalation or cool-mist humidifier, and elevate head during sleep.',
    rationale: 'Acute self-limiting viral cough responsive to simple demulcent home measures.'
  };
}

/**
 * Bleeding & Hemorrhage Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateBleeding(answers = {}) {
  const rate = answers.bleeding_rate;
  const status = answers.controlled_status;
  const symptoms = answers.associated_symptoms;

  // HIGH RISK: Rapidly spurting/pulsing blood OR uncontrolled heavy bleeding OR signs of shock OR embedded foreign object
  if (
    rate === 'severe_spurting' ||
    (rate === 'moderate' && status === 'uncontrolled') ||
    symptoms === 'shock_signs' ||
    symptoms === 'foreign_object'
  ) {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_BLEED_001_SEVERE_OR_SHOCK',
      primaryAction: 'Call emergency EMS immediately. Apply continuous maximum two-handed direct pressure. Do not remove saturated dressings.',
      rationale: 'Heavy uncontrolled bleeding or signs of hypovolemic shock represents an immediate life-threatening emergency.'
    };
  }

  // MEDIUM RISK: Moderate bleeding controlled by pressure OR deep cut requiring wound closure/stitches
  if (rate === 'moderate' || status === 'uncontrolled' || symptoms === 'mild_pain') {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_BLEED_002_MODERATE_PRESSURE',
      primaryAction: 'Apply firm direct pressure for 10 minutes, elevate limb, and seek medical wound closure/stitches within 6 hours.',
      rationale: 'Deep cut or moderate blood loss requiring clinical closure and infection prophylaxis.'
    };
  }

  // LOW RISK: Minor superficial scrape/cut controlled easily
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_BLEED_003_MINOR_SUPERFICIAL',
    primaryAction: 'Clean with lukewarm running water, apply petroleum jelly or antiseptic ointment, and cover with a sterile bandage.',
    rationale: 'Minor superficial epidermal wound easily controlled with basic first aid.'
  };
}

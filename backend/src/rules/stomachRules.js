/**
 * Stomach Discomfort, GI & Abdominal Pain Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateStomach(answers = {}) {
  const location = answers.pain_character_location;
  const redFlags = answers.gi_red_flags;

  // HIGH RISK: Sharp localized RLQ pain (appendicitis) OR rigid board-like abdomen OR vomiting blood/black stools OR pregnant with severe pain
  if (
    location === 'severe_rlq_localized' ||
    location === 'sudden_severe_rigid' ||
    redFlags === 'bleeding_severe_dehydration' ||
    redFlags === 'pregnant_severe_pain'
  ) {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_STOMACH_001_ACUTE_ABDOMEN_OR_HEMORRHAGE',
      primaryAction: 'EMERGENCY: Call 911 / 112 or proceed immediately to Emergency Room. Keep patient fasting (no food/water). Rest with knees bent.',
      rationale: 'Suspected acute appendicitis, perforated viscus, GI hemorrhage, or ectopic pregnancy requiring urgent surgical consult.'
    };
  }

  // MEDIUM RISK: Moderate persistent cramping/diarrhea 1-2 days OR mild dehydration
  if (
    location === 'moderate_persistent' ||
    redFlags === 'mild_dehydration'
  ) {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_STOMACH_002_GASTROENTERITIS_HYDRATION',
      primaryAction: 'Begin Oral Rehydration Solution (ORS) immediately. Follow BRAT diet. Avoid dairy/greasy food. Visit clinic if unimproved after 48h.',
      rationale: 'Acute gastroenteritis requiring active electrolyte replacement and monitoring.'
    };
  }

  // LOW RISK: Mild generalized cramps, gas, heartburn relieved by belching/passing gas
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_STOMACH_003_MILD_DYSPEPSIA_GAS',
    primaryAction: 'Sit upright, sip warm water or ginger/peppermint tea, avoid heavy/spicy food, and consider an antacid if experiencing heartburn.',
    rationale: 'Uncomplicated functional dyspepsia, acid reflux, or benign intestinal gas.'
  };
}

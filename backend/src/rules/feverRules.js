/**
 * Fever & Temperature Spikes Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateFever(answers = {}) {
  const temp = answers.temperature_range;
  const age = answers.patient_age_group;
  const signs = answers.critical_fever_signs;

  // HIGH RISK: Infant < 3 months with fever OR high fever with stiff neck/rash/photophobia OR convulsions/delirium
  if (
    age === 'infant_under_3m' ||
    signs === 'stiff_neck_rash' ||
    signs === 'convulsion_delirium' ||
    temp === 'high_fever'
  ) {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_FEVER_001_MENINGITIS_SEIZURE_OR_NEONATE',
      primaryAction: 'Seek IMMEDIATE emergency hospital medical care. If seizing, turn on side and clear area. Do not give oral meds if delirious.',
      rationale: 'Fever in early infancy or with meningeal/neurological red flags requires urgent lumbar puncture/sepsis workup.'
    };
  }

  // MEDIUM RISK: Moderate fever (38.4 - 39.4°C) OR child 3m-5y OR persistent fever with body aches
  if (
    temp === 'moderate_fever' ||
    age === 'child_3m_to_5y' ||
    signs === 'mild_fatigue'
  ) {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_FEVER_002_MODERATE_PEDIATRIC_OR_PROLONGED',
      primaryAction: 'Hydrate with ORS, give age-appropriate paracetamol/ibuprofen, sponge with lukewarm water, and schedule a doctor visit for diagnostic tests.',
      rationale: 'Moderate febrile illness requiring close monitoring and clinical evaluation.'
    };
  }

  // LOW RISK: Mild fever in older child/adult with good oral intake and alert state
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_FEVER_003_MILD_VIRAL',
    primaryAction: 'Encourage fluid hydration (ORS/water), wear lightweight clothes, rest in cool room, and take paracetamol if uncomfortable.',
    rationale: 'Mild self-limiting viral fever manageable with conservative home care.'
  };
}

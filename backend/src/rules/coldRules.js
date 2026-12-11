/**
 * Cold, Flu & Congestion Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateCold(answers = {}) {
  const symptoms = answers.cold_symptoms;
  const progression = answers.duration_progression;

  // HIGH RISK: Inability to swallow saliva (drooling), muffled voice, high fever with severe throat swelling
  if (symptoms === 'severe_sinus_throat' && progression === 'worsening_after_recovery') {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_COLD_001_PERITONSILLAR_OR_EPIGLOTTIS',
      primaryAction: 'Seek EMERGENCY medical care immediately. Sit upright, do not force food/liquids, and protect airway.',
      rationale: 'Severe upper airway obstruction, peritonsillar abscess, or severe bacterial superinfection.'
    };
  }

  // MEDIUM RISK: Severe sinus pain OR lasting > 10-14 days OR 'double sickening' rebound
  if (
    symptoms === 'severe_sinus_throat' ||
    progression === 'prolonged_unimproving' ||
    progression === 'worsening_after_recovery' ||
    symptoms === 'moderate_flu_like'
  ) {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_COLD_002_PROTRACTED_OR_SINUSITIS',
      primaryAction: 'Use warm facial compresses, sterile saline nasal irrigation, rest, and schedule a clinic visit for sinus/bacterial evaluation.',
      rationale: 'Protracted viral illness or secondary bacterial rhinosinusitis requiring clinical assessment.'
    };
  }

  // LOW RISK: Mild upper airway cold, runny nose, early stage
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_COLD_003_SIMPLE_CORYZA',
    primaryAction: 'Rest, hydrate with warm liquids, use saline nasal spray, and gargle with warm salt water 3-4 times daily.',
    rationale: 'Uncomplicated common viral cold manageable with supportive home measures.'
  };
}

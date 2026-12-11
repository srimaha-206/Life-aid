/**
 * Breathing Difficulty Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateBreathing(answers = {}) {
  const speech = answers.speech_ability;
  const signs = answers.breathing_sounds_signs;
  const allergy = answers.allergic_symptoms;

  // HIGH RISK: Cannot speak words OR cyanosis (blue lips) OR stridor/gasping/choking OR severe anaphylaxis
  if (
    speech === 'cannot_speak' ||
    signs === 'cyanosis_blue' ||
    signs === 'stridor_gasping' ||
    signs === 'choking_silent' ||
    allergy === 'severe_anaphylaxis'
  ) {
    let specificAction = 'Call emergency EMS immediately. Keep sitting upright. If anaphylaxis, use EpiPen in outer thigh immediately.';
    if (signs === 'choking_silent') {
      specificAction = 'CHOKING EMERGENCY: Deliver 5 sharp back blows followed by 5 abdominal thrusts (Heimlich). Call 911 / 112.';
    }

    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_BREATHE_001_SEVERE_AIRWAY_COMPROMISE',
      primaryAction: specificAction,
      rationale: 'Severe acute airway obstruction, respiratory exhaustion, hypoxia, or anaphylaxis represents an immediate threat to life.'
    };
  }

  // MEDIUM RISK: Short phrases only OR moderate wheeze OR mild hives with respiratory tightness
  if (speech === 'short_phrases' || signs === 'mild_wheeze' || allergy === 'mild_hives') {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_BREATHE_002_MODERATE_WHEEZE_SHORT_PHRASES',
      primaryAction: 'Sit upright, administer prescribed rescue inhaler (4 puffs with spacer, wait 4 mins), and seek immediate clinical care if unimproved.',
      rationale: 'Moderate bronchospasm or allergic wheezing requiring active pharmacologic bronchodilation.'
    };
  }

  // LOW RISK: Full sentences, mild breathlessness after exertion/anxiety
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_BREATHE_003_MILD_EXERTIONAL',
    primaryAction: 'Sit upright in tripod position, loosen collar, practice slow pursed-lip breathing, and rest in cool circulating air.',
    rationale: 'Mild transient exertional shortness of breath with preserved ventilation.'
  };
}

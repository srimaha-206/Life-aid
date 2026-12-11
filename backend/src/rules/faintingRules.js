/**
 * Fainting & Unconsciousness Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateFainting(answers = {}) {
  const consciousness = answers.consciousness_status;
  const preceding = answers.preceding_event;

  // HIGH RISK: Patient remains unconscious (breathing or not breathing) OR preceding chest pain/cardiac signs OR seizure/head trauma
  if (
    consciousness === 'unconscious_not_breathing' ||
    consciousness === 'unconscious_breathing' ||
    preceding === 'chest_pain_palpitations' ||
    preceding === 'seizure_jerking' ||
    preceding === 'head_injury_fall'
  ) {
    if (consciousness === 'unconscious_not_breathing') {
      return {
        riskLevel: 'HIGH',
        matchedRule: 'RULE_FAINT_001A_CARDIAC_ARREST_CPR',
        primaryAction: 'CALL 911 / 112 IMMEDIATELY. START CPR IMMEDIATELY (100-120 compressions/min). Send for an AED.',
        rationale: 'Unresponsive patient with absent or abnormal breathing indicates cardiac arrest.'
      };
    }

    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_FAINT_001B_UNCONSCIOUS_OR_CARDIAC_SEIZURE',
      primaryAction: 'Call emergency EMS immediately. Place in recovery position if breathing. Monitor airway and pulse continuously.',
      rationale: 'Prolonged unresponsiveness, potential cardiac etiology, seizure, or acute head trauma requires emergency hospital intervention.'
    };
  }

  // MEDIUM RISK: Awake but dizzy/confused OR prolonged disorientation
  if (consciousness === 'awake_confused') {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_FAINT_002_AWAKE_CONFUSED',
      primaryAction: 'Keep lying down, check for secondary fall injury, monitor orientation, and seek prompt urgent medical evaluation.',
      rationale: 'Post-syncopal confusion or sustained dizziness requires clinical assessment.'
    };
  }

  // LOW RISK: Brief simple vasovagal faint (< 30 sec), fully alert, stood up quickly or heat
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_FAINT_003_SIMPLE_VASOVAGAL',
    primaryAction: 'Keep lying flat with legs elevated 12 inches for 10-15 minutes. Loosen tight clothes, give fresh air, and sip water when fully alert.',
    rationale: 'Benign vasovagal syncope with rapid spontaneous full recovery.'
  };
}

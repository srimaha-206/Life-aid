/**
 * Headache & Migraine Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateHeadache(answers = {}) {
  const onset = answers.headache_onset_intensity;
  const redFlags = answers.neurological_red_flags;

  // HIGH RISK: Sudden explosive 'thunderclap' onset OR stroke signs (facial droop, slurred speech, weakness) OR head trauma with fever/stiff neck
  if (
    onset === 'sudden_thunderclap' ||
    redFlags === 'stroke_signs' ||
    redFlags === 'head_trauma_fever'
  ) {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_HEADACHE_001_THUNDERCLAP_OR_STROKE',
      primaryAction: 'CALL 911 / 112 IMMEDIATELY. Note exact onset time. Do NOT give aspirin. Keep head slightly elevated, monitor breathing.',
      rationale: 'Thunderclap headache or focal neurological deficits indicate possible intracranial hemorrhage, stroke, or meningitis.'
    };
  }

  // MEDIUM RISK: Throbbing unilateral migraine with visual aura OR severe migraine attack
  if (onset === 'throbbing_migraine' || redFlags === 'migraine_aura') {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_HEADACHE_002_MIGRAINE_ATTACK',
      primaryAction: 'Lie down in a pitch-dark, quiet room. Take prescribed migraine abortive medication early. Place ice pack on head.',
      rationale: 'Acute migraine attack requiring targeted abortive medication and trigger avoidance.'
    };
  }

  // LOW RISK: Gradual onset tension headache or mild screen fatigue
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_HEADACHE_003_TENSION_HEADACHE',
    primaryAction: 'Rest in a quiet dimly lit room, hydrate with 1-2 glasses of water, apply cold/warm washcloth to temples/neck, take paracetamol if needed.',
    rationale: 'Benign episodic tension-type headache or eyestrain responsive to hydration, rest, and simple analgesia.'
  };
}

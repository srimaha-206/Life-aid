/**
 * Snake & Venomous Bites Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateSnakeBite(answers = {}) {
  const bite = answers.bite_appearance;
  const neuro = answers.systemic_neuro_signs;

  // HIGH RISK: Rapid swelling OR severe neuro signs (ptosis, slurred speech, respiratory paralysis, spontaneous bleeding)
  if (
    bite === 'rapid_swelling' ||
    neuro === 'severe_neuro_bleeding'
  ) {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_SNAKE_001_SEVERE_ENVENOMATION',
      primaryAction: 'EMERGENCY: Call 911 / 112 or transport immediately to ICU hospital. Immobilize limb, keep patient flat and calm, prepare for ASV infusion.',
      rationale: 'Severe systemic envenomation with progressive neurotoxicity or hemotoxicity.'
    };
  }

  // MEDIUM RISK: Distinct fangs with localized swelling or early systemic symptoms (sweating, nausea, tingling)
  if (
    bite === 'distinct_fangs' ||
    neuro === 'early_systemic'
  ) {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_SNAKE_002_LOCAL_ENVENOMATION',
      primaryAction: 'Immobilize limb with splint and broad bandage at heart level. Mark swelling boundary with pen. Transport immediately to anti-venom center.',
      rationale: 'Confirmed fang puncture with progressive local tissue damage; requires clinical anti-venom monitoring.'
    };
  }

  // LOW RISK (Note: All snake bites still require clinical observation, but minimal signs)
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_SNAKE_003_SUSPECTED_DRY_BITE',
    primaryAction: 'Clean gently with soap and water. Remove all rings/jewelry. Keep limb immobilized and visit hospital emergency room for observation.',
    rationale: 'Suspected non-venomous or dry bite, but requires hospital observation for delayed venom onset.'
  };
}

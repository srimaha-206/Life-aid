/**
 * Burns & Scalds Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateBurns(answers = {}) {
  const depth = answers.burn_type_depth;
  const locationSize = answers.burn_location_size;
  const cause = answers.burn_cause;

  // HIGH RISK: Full thickness (3rd degree) OR large surface area (>10%) OR critical location (face/groin/joints) OR chemical/electrical/smoke inhalation
  if (
    depth === 'full_thickness' ||
    locationSize === 'large_surface' ||
    locationSize === 'critical_location' ||
    cause === 'chemical' ||
    cause === 'electrical' ||
    cause === 'inhalation_smoke'
  ) {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_BURN_001_CRITICAL_DEPTH_LOCATION_OR_CAUSE',
      primaryAction: 'Call emergency EMS immediately. Remove from danger source, cover loosely with clean sheet/cling film, and treat for shock.',
      rationale: 'Critical burn involving full-thickness damage, high-risk anatomical areas, extensive area, or chemical/electrical/inhalation trauma.'
    };
  }

  // MEDIUM RISK: Partial thickness (2nd degree with blisters) OR moderate area
  if (depth === 'partial_thickness' || locationSize === 'moderate_area') {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_BURN_002_PARTIAL_THICKNESS_BLISTER',
      primaryAction: 'Cool under running tap water for 20 minutes. Cover loosely with non-stick sterile gauze. Do NOT pop blisters. Seek medical care.',
      rationale: 'Second-degree blistering burn requiring sterile dressing and clinical infection monitoring.'
    };
  }

  // LOW RISK: Superficial first degree (sunburn/redness) on small area
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_BURN_003_SUPERFICIAL_SMALL',
    primaryAction: 'Cool with running tap water for 10-15 minutes, apply pure aloe vera or moisturizer, and protect from friction.',
    rationale: 'Superficial epidermal thermal injury with intact skin integrity.'
  };
}

/**
 * Minor Injuries, Cuts, Scrapes & Abrasions Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateMinorInjuries(answers = {}) {
  const clean = answers.wound_cleanliness;
  const infection = answers.infection_tetanus_status;

  // HIGH RISK: Active spreading infection (red streaks, throbbing heat, foul pus, fever)
  if (infection === 'active_infection') {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_INJURY_001_SPREADING_CELLULITIS',
      primaryAction: 'Seek URGENT medical care immediately. Mark redness edge with a pen. Keep limb elevated. Do NOT squeeze or pop pus pockets.',
      rationale: 'Spreading wound cellulitis or lymphangitis with high risk of systemic bacteremia/sepsis.'
    };
  }

  // MEDIUM RISK: Animal/human bite OR dirty grit/puncture OR tetanus booster > 5-10 yrs ago
  if (
    clean === 'animal_human_bite' ||
    clean === 'dirty_grit' ||
    infection === 'tetanus_unknown'
  ) {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_INJURY_002_DIRTY_BITE_OR_TETANUS',
      primaryAction: 'Wash wound with soap and running water for 5 minutes. Apply sterile dressing. Visit clinic within 24 hours for tetanus booster and antibiotic check.',
      rationale: 'Contaminated wound or mammalian bite with elevated risk of anaerobic infection (tetanus/Pasteurella).'
    };
  }

  // LOW RISK: Clean superficial scrape or small cut with up-to-date tetanus
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_INJURY_003_CLEAN_ABRASION',
    primaryAction: 'Wash hands, rinse scrape under running tap water for 2-3 mins, apply thin layer of petroleum jelly, and apply clean bandage.',
    rationale: 'Clean superficial epidermal abrasion with low infection risk.'
  };
}

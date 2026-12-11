/**
 * Fractures & Musculoskeletal Trauma Triage Rules
 * Deterministic medical evaluation matrix
 */
export function evaluateFractures(answers = {}) {
  const protrusion = answers.bone_protrusion;
  const deformity = answers.deformity_mobility;
  const neuro = answers.neurovascular_signs;

  // HIGH RISK: Bone piercing skin (Open/compound fracture) OR severe deformity/dislocation OR neurovascular compromise (cold/blue/numb)
  if (
    protrusion === 'bone_pierced' ||
    deformity === 'severe_deformity' ||
    neuro === 'impaired_circulation'
  ) {
    return {
      riskLevel: 'HIGH',
      matchedRule: 'RULE_FRACTURE_001_OPEN_OR_VASCULAR_COMPROMISE',
      primaryAction: 'Call emergency EMS immediately. Cover open bone with sterile moist dressing. Immobilize without realigning.',
      rationale: 'Open compound fracture or vascular compromise threatens limb viability and carries extreme infection/shock risk.'
    };
  }

  // MEDIUM RISK: Moderate swelling, complete inability to bear weight, suspected closed fracture
  if (deformity === 'moderate_inability') {
    return {
      riskLevel: 'MEDIUM',
      matchedRule: 'RULE_FRACTURE_002_CLOSED_SUSPECTED_FRACTURE',
      primaryAction: 'Splint and immobilize limb in position found. Apply ice pack wrapped in towel. Transport to urgent orthopedic care for X-ray.',
      rationale: 'Probable closed bone fracture or severe ligament rupture requiring clinical radiologic imaging.'
    };
  }

  // LOW RISK: Minor sprain or strain, joint can bear weight with mild discomfort
  return {
    riskLevel: 'LOW',
    matchedRule: 'RULE_FRACTURE_003_MILD_SPRAIN',
    primaryAction: 'Follow R.I.C.E. protocol (Rest, Ice for 15-20 mins, Compression wrap, Elevation above heart).',
    rationale: 'Low-grade ligamentous sprain or muscle strain suitable for conservative home management.'
  };
}

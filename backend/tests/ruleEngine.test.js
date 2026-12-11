import test from 'node:test';
import assert from 'node:assert/strict';

import {
  evaluateBleeding,
  evaluateBurns,
  evaluateFractures,
  evaluateFainting,
  evaluateBreathing,
  evaluateSnakeBite,
  evaluateFever,
  evaluateCough,
  evaluateCold,
  evaluateHeadache,
  evaluateMinorInjuries,
  evaluateStomach,
  evaluateConditionRules
} from '../src/rules/index.js';

test('Rule Engine - Bleeding Matrix', () => {
  // Low Risk
  const low = evaluateBleeding({
    bleeding_rate: 'minor',
    controlled_status: 'controlled',
    associated_symptoms: 'none'
  });
  assert.equal(low.riskLevel, 'LOW');

  // Medium Risk
  const med = evaluateBleeding({
    bleeding_rate: 'moderate',
    controlled_status: 'controlled',
    associated_symptoms: 'mild_pain'
  });
  assert.equal(med.riskLevel, 'MEDIUM');

  // High Risk - Severe Spurting
  const high1 = evaluateBleeding({
    bleeding_rate: 'severe_spurting',
    controlled_status: 'uncontrolled',
    associated_symptoms: 'none'
  });
  assert.equal(high1.riskLevel, 'HIGH');

  // High Risk - Shock signs
  const high2 = evaluateBleeding({
    bleeding_rate: 'minor',
    controlled_status: 'controlled',
    associated_symptoms: 'shock_signs'
  });
  assert.equal(high2.riskLevel, 'HIGH');
});

test('Rule Engine - Burns Matrix', () => {
  // Low Risk
  const low = evaluateBurns({
    burn_type_depth: 'superficial',
    burn_location_size: 'small_area',
    burn_cause: 'hot_surface_liquid'
  });
  assert.equal(low.riskLevel, 'LOW');

  // Medium Risk - Blistering
  const med = evaluateBurns({
    burn_type_depth: 'partial_thickness',
    burn_location_size: 'moderate_area',
    burn_cause: 'hot_surface_liquid'
  });
  assert.equal(med.riskLevel, 'MEDIUM');

  // High Risk - Chemical or Critical Location
  const highChem = evaluateBurns({
    burn_type_depth: 'superficial',
    burn_location_size: 'small_area',
    burn_cause: 'chemical'
  });
  assert.equal(highChem.riskLevel, 'HIGH');

  const high3rd = evaluateBurns({
    burn_type_depth: 'full_thickness',
    burn_location_size: 'small_area',
    burn_cause: 'hot_surface_liquid'
  });
  assert.equal(high3rd.riskLevel, 'HIGH');
});

test('Rule Engine - Fractures Matrix', () => {
  // Low Risk
  const low = evaluateFractures({
    bone_protrusion: 'no_protrusion',
    deformity_mobility: 'mild_sprain',
    neurovascular_signs: 'normal_circulation'
  });
  assert.equal(low.riskLevel, 'LOW');

  // Medium Risk
  const med = evaluateFractures({
    bone_protrusion: 'no_protrusion',
    deformity_mobility: 'moderate_inability',
    neurovascular_signs: 'normal_circulation'
  });
  assert.equal(med.riskLevel, 'MEDIUM');

  // High Risk - Open Compound
  const highOpen = evaluateFractures({
    bone_protrusion: 'bone_pierced',
    deformity_mobility: 'severe_deformity',
    neurovascular_signs: 'normal_circulation'
  });
  assert.equal(highOpen.riskLevel, 'HIGH');

  // High Risk - Impaired Circulation
  const highCirc = evaluateFractures({
    bone_protrusion: 'no_protrusion',
    deformity_mobility: 'mild_sprain',
    neurovascular_signs: 'impaired_circulation'
  });
  assert.equal(highCirc.riskLevel, 'HIGH');
});

test('Rule Engine - Fainting Matrix', () => {
  // Low Risk
  const low = evaluateFainting({
    consciousness_status: 'awake_alert',
    preceding_event: 'prolonged_standing_heat'
  });
  assert.equal(low.riskLevel, 'LOW');

  // Medium Risk
  const med = evaluateFainting({
    consciousness_status: 'awake_confused',
    preceding_event: 'prolonged_standing_heat'
  });
  assert.equal(med.riskLevel, 'MEDIUM');

  // High Risk - Unconscious / Cardiac
  const high = evaluateFainting({
    consciousness_status: 'unconscious_breathing',
    preceding_event: 'chest_pain_palpitations'
  });
  assert.equal(high.riskLevel, 'HIGH');
});

test('Rule Engine - Breathing Difficulty Matrix', () => {
  // Low Risk
  const low = evaluateBreathing({
    speech_ability: 'full_sentences',
    breathing_sounds_signs: 'none_normal',
    allergic_symptoms: 'no_allergy'
  });
  assert.equal(low.riskLevel, 'LOW');

  // Medium Risk
  const med = evaluateBreathing({
    speech_ability: 'short_phrases',
    breathing_sounds_signs: 'mild_wheeze',
    allergic_symptoms: 'no_allergy'
  });
  assert.equal(med.riskLevel, 'MEDIUM');

  // High Risk - Cyanosis / Cannot speak
  const high = evaluateBreathing({
    speech_ability: 'cannot_speak',
    breathing_sounds_signs: 'cyanosis_blue',
    allergic_symptoms: 'severe_anaphylaxis'
  });
  assert.equal(high.riskLevel, 'HIGH');
});

test('Rule Engine - Snake Bite Matrix', () => {
  const low = evaluateSnakeBite({
    bite_appearance: 'scratch_only',
    systemic_neuro_signs: 'none_local_only'
  });
  assert.equal(low.riskLevel, 'LOW');

  const med = evaluateSnakeBite({
    bite_appearance: 'distinct_fangs',
    systemic_neuro_signs: 'early_systemic'
  });
  assert.equal(med.riskLevel, 'MEDIUM');

  const high = evaluateSnakeBite({
    bite_appearance: 'rapid_swelling',
    systemic_neuro_signs: 'severe_neuro_bleeding'
  });
  assert.equal(high.riskLevel, 'HIGH');
});

test('Rule Engine - Fever Matrix', () => {
  const low = evaluateFever({
    temperature_range: 'mild_fever',
    patient_age_group: 'older_child_adult',
    critical_fever_signs: 'none'
  });
  assert.equal(low.riskLevel, 'LOW');

  const med = evaluateFever({
    temperature_range: 'moderate_fever',
    patient_age_group: 'child_3m_to_5y',
    critical_fever_signs: 'mild_fatigue'
  });
  assert.equal(med.riskLevel, 'MEDIUM');

  // High Risk - Infant < 3m
  const highInfant = evaluateFever({
    temperature_range: 'mild_fever',
    patient_age_group: 'infant_under_3m',
    critical_fever_signs: 'none'
  });
  assert.equal(highInfant.riskLevel, 'HIGH');

  // High Risk - Stiff neck / rash
  const highMeningitis = evaluateFever({
    temperature_range: 'moderate_fever',
    patient_age_group: 'older_child_adult',
    critical_fever_signs: 'stiff_neck_rash'
  });
  assert.equal(highMeningitis.riskLevel, 'HIGH');
});

test('Rule Engine - Headache, Cough, Cold, Injuries, Stomach', () => {
  // Headache
  assert.equal(evaluateHeadache({ headache_onset_intensity: 'gradual_mild_moderate', neurological_red_flags: 'none' }).riskLevel, 'LOW');
  assert.equal(evaluateHeadache({ headache_onset_intensity: 'throbbing_migraine', neurological_red_flags: 'none' }).riskLevel, 'MEDIUM');
  assert.equal(evaluateHeadache({ headache_onset_intensity: 'sudden_thunderclap', neurological_red_flags: 'stroke_signs' }).riskLevel, 'HIGH');

  // Cough
  assert.equal(evaluateCough({ cough_nature: 'dry_tickly', cough_duration: 'under_1_week', associated_chest_signs: 'throat_scratch' }).riskLevel, 'LOW');
  assert.equal(evaluateCough({ cough_nature: 'blood_in_phlegm', cough_duration: 'under_1_week', associated_chest_signs: 'sharp_pleuritic_pain' }).riskLevel, 'HIGH');

  // Minor Injuries
  assert.equal(evaluateMinorInjuries({ wound_cleanliness: 'clean_superficial', infection_tetanus_status: 'fresh_no_infection' }).riskLevel, 'LOW');
  assert.equal(evaluateMinorInjuries({ wound_cleanliness: 'animal_human_bite', infection_tetanus_status: 'fresh_no_infection' }).riskLevel, 'MEDIUM');
  assert.equal(evaluateMinorInjuries({ wound_cleanliness: 'clean_superficial', infection_tetanus_status: 'active_infection' }).riskLevel, 'HIGH');

  // Stomach
  assert.equal(evaluateStomach({ pain_character_location: 'mild_generalized_cramps', gi_red_flags: 'none' }).riskLevel, 'LOW');
  assert.equal(evaluateStomach({ pain_character_location: 'severe_rlq_localized', gi_red_flags: 'none' }).riskLevel, 'HIGH');
  assert.equal(evaluateStomach({ pain_character_location: 'mild_generalized_cramps', gi_red_flags: 'bleeding_severe_dehydration' }).riskLevel, 'HIGH');
});

test('Rule Engine - Master Dispatcher', () => {
  const result = evaluateConditionRules('bleeding', {
    bleeding_rate: 'severe_spurting'
  });
  assert.equal(result.riskLevel, 'HIGH');
  assert.ok(result.matchedRule);
  assert.ok(result.primaryAction);

  assert.throws(() => {
    evaluateConditionRules('unknown-illness', {});
  }, /Unrecognized condition identifier/);
});

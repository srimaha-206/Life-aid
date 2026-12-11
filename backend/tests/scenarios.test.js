import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

const testScenarios = [
  {
    id: 'TC01',
    name: 'Minor surface scrape on knee',
    conditionId: 'bleeding',
    inputs: { bleeding_rate: 'minor', controlled_status: 'controlled', associated_symptoms: 'none' },
    expectedRisk: 'LOW',
    expectActionContains: 'Clean with lukewarm running water'
  },
  {
    id: 'TC02',
    name: 'Heavy arterial bleeding from knife cut',
    conditionId: 'bleeding',
    inputs: { bleeding_rate: 'severe_spurting', controlled_status: 'uncontrolled', associated_symptoms: 'shock_signs' },
    expectedRisk: 'HIGH',
    expectActionContains: 'Call emergency EMS immediately'
  },
  {
    id: 'TC03',
    name: 'Superficial kitchen kettle burn on finger',
    conditionId: 'burns',
    inputs: { burn_type_depth: 'superficial', burn_location_size: 'small_area', burn_cause: 'hot_surface_liquid' },
    expectedRisk: 'LOW',
    expectActionContains: 'Cool with running tap water'
  },
  {
    id: 'TC04',
    name: 'Large chemical cleaner burn on chest',
    conditionId: 'burns',
    inputs: { burn_type_depth: 'partial_thickness', burn_location_size: 'moderate_area', burn_cause: 'chemical' },
    expectedRisk: 'HIGH',
    expectActionContains: 'Call emergency EMS immediately'
  },
  {
    id: 'TC05',
    name: 'Closed swollen ankle sprain with mild walking ability',
    conditionId: 'fractures',
    inputs: { bone_protrusion: 'no_protrusion', deformity_mobility: 'mild_sprain', neurovascular_signs: 'normal_circulation' },
    expectedRisk: 'LOW',
    expectActionContains: 'R.I.C.E.'
  },
  {
    id: 'TC06',
    name: 'Open compound fracture with bone sticking through skin',
    conditionId: 'fractures',
    inputs: { bone_protrusion: 'bone_pierced', deformity_mobility: 'severe_deformity', neurovascular_signs: 'impaired_circulation' },
    expectedRisk: 'HIGH',
    expectActionContains: 'Call emergency EMS immediately'
  },
  {
    id: 'TC07',
    name: 'Person passed out in heat, now awake and alert',
    conditionId: 'fainting',
    inputs: { consciousness_status: 'awake_alert', preceding_event: 'prolonged_standing_heat' },
    expectedRisk: 'LOW',
    expectActionContains: 'legs elevated'
  },
  {
    id: 'TC08',
    name: 'Person collapsed, unresponsive and not breathing',
    conditionId: 'fainting',
    inputs: { consciousness_status: 'unconscious_not_breathing', preceding_event: 'chest_pain_palpitations' },
    expectedRisk: 'HIGH',
    expectActionContains: 'START CPR IMMEDIATELY'
  },
  {
    id: 'TC09',
    name: 'Severe choking emergency (silent, clutching throat)',
    conditionId: 'breathing',
    inputs: { speech_ability: 'cannot_speak', breathing_sounds_signs: 'choking_silent', allergic_symptoms: 'no_allergy' },
    expectedRisk: 'HIGH',
    expectActionContains: 'Heimlich'
  },
  {
    id: 'TC10',
    name: 'Mild viral fever in 25yo adult drinking water normally',
    conditionId: 'fever',
    inputs: { temperature_range: 'mild_fever', patient_age_group: 'older_child_adult', critical_fever_signs: 'none' },
    expectedRisk: 'LOW',
    expectActionContains: 'fluid hydration'
  },
  {
    id: 'TC11',
    name: 'Fever in 2-month-old infant',
    conditionId: 'fever',
    inputs: { temperature_range: 'mild_fever', patient_age_group: 'infant_under_3m', critical_fever_signs: 'none' },
    expectedRisk: 'HIGH',
    expectActionContains: 'Seek IMMEDIATE emergency hospital'
  },
  {
    id: 'TC12',
    name: 'Sudden explosive thunderclap headache with slurred speech',
    conditionId: 'headache',
    inputs: { headache_onset_intensity: 'sudden_thunderclap', neurological_red_flags: 'stroke_signs' },
    expectedRisk: 'HIGH',
    expectActionContains: 'CALL 911 / 112 IMMEDIATELY'
  },
  {
    id: 'TC13',
    name: 'Snake bite with rapid swelling and double vision',
    conditionId: 'snake-bite',
    inputs: { bite_appearance: 'rapid_swelling', systemic_neuro_signs: 'severe_neuro_bleeding' },
    expectedRisk: 'HIGH',
    expectActionContains: 'EMERGENCY'
  },
  {
    id: 'TC14',
    name: 'Sharp rigid right-lower-quadrant abdominal pain',
    conditionId: 'stomach',
    inputs: { pain_character_location: 'severe_rlq_localized', gi_red_flags: 'none' },
    expectedRisk: 'HIGH',
    expectActionContains: 'fasting'
  },
  {
    id: 'TC15',
    name: 'Dog bite puncture on hand',
    conditionId: 'minor-injuries',
    inputs: { wound_cleanliness: 'animal_human_bite', infection_tetanus_status: 'fresh_no_infection' },
    expectedRisk: 'MEDIUM',
    expectActionContains: 'Wash wound with soap'
  }
];

test('Scenario Test Matrix - All 15 Clinical Scenarios via API', async () => {
  for (const tc of testScenarios) {
    const res = await request(app).post('/api/assess').send({
      conditionId: tc.conditionId,
      answers: tc.inputs
    });

    assert.equal(
      res.status,
      200,
      `Scenario ${tc.id} (${tc.name}) HTTP status should be 200`
    );

    assert.equal(
      res.body.evaluation.riskLevel,
      tc.expectedRisk,
      `Scenario ${tc.id} (${tc.name}) Expected risk ${tc.expectedRisk}, got ${res.body.evaluation.riskLevel}`
    );

    assert.ok(
      res.body.evaluation.primaryAction.includes(tc.expectActionContains) ||
      res.body.guidance.steps.some(s => s.toLowerCase().includes(tc.expectActionContains.toLowerCase())),
      `Scenario ${tc.id} (${tc.name}) Expected action matching '${tc.expectActionContains}'`
    );
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

test('API Integration - GET /api/health', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'healthy');
  assert.ok(res.body.system);
});

test('API Integration - GET /api/conditions catalog', async () => {
  const res = await request(app).get('/api/conditions');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(res.body.data.length >= 12);

  // Check Bleeding condition schema
  const bleeding = res.body.data.find(c => c.id === 'bleeding');
  assert.ok(bleeding);
  assert.equal(bleeding.category, 'Emergency');
  assert.ok(bleeding.questions.length >= 3);
});

test('API Integration - GET /api/conditions/:id with valid & invalid ID', async () => {
  const validRes = await request(app).get('/api/conditions/burns');
  assert.equal(validRes.status, 200);
  assert.equal(validRes.body.data.name, 'Burns & Scalds');

  const invalidRes = await request(app).get('/api/conditions/invalid-xyz');
  assert.equal(invalidRes.status, 404);
  assert.equal(invalidRes.body.success, false);
});

test('API Integration - POST /api/assess validation & evaluation', async () => {
  // Missing body
  const emptyRes = await request(app).post('/api/assess').send({});
  assert.equal(emptyRes.status, 400);

  // Valid assessment for bleeding - High Risk
  const highRes = await request(app).post('/api/assess').send({
    conditionId: 'bleeding',
    answers: {
      bleeding_rate: 'severe_spurting',
      controlled_status: 'uncontrolled',
      associated_symptoms: 'shock_signs'
    }
  });
  assert.equal(highRes.status, 200);
  assert.equal(highRes.body.evaluation.riskLevel, 'HIGH');
  assert.ok(highRes.body.guidance.steps.length > 0);
  assert.ok(highRes.body.guidance.dos.length > 0);
  assert.ok(highRes.body.guidance.donts.length > 0);
  assert.ok(highRes.body.guidance.warningSigns.length > 0);

  // Valid assessment for fever - Low Risk
  const lowRes = await request(app).post('/api/assess').send({
    conditionId: 'fever',
    answers: {
      temperature_range: 'mild_fever',
      patient_age_group: 'older_child_adult',
      critical_fever_signs: 'none'
    }
  });
  assert.equal(lowRes.status, 200);
  assert.equal(lowRes.body.evaluation.riskLevel, 'LOW');
});

test('API Integration - GET /api/emergency-contacts', async () => {
  const res = await request(app).get('/api/emergency-contacts');
  assert.equal(res.status, 200);
  assert.ok(res.body.countries.length > 0);

  const indiaRes = await request(app).get('/api/emergency-contacts?country=IN');
  assert.equal(indiaRes.status, 200);
  assert.equal(indiaRes.body.data.universal, '112');
});

test('API Integration - GET /api/hospitals with filtering', async () => {
  const res = await request(app).get('/api/hospitals');
  assert.equal(res.status, 200);
  assert.ok(res.body.data.length >= 5);

  const emergencyOnlyRes = await request(app).get('/api/hospitals?emergencyOnly=true');
  assert.equal(emergencyOnlyRes.status, 200);
  assert.ok(emergencyOnlyRes.body.data.every(h => h.emergencyOpen24x7 === true));
});

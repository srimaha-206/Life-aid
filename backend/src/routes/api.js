import express from 'express';
import {
  getAllConditions,
  getConditionById
} from '../controllers/conditionController.js';
import {
  processAssessment,
  getDirectGuidance
} from '../controllers/assessmentController.js';
import { getEmergencyContacts } from '../controllers/emergencyController.js';
import {
  getHospitals,
  getHospitalById
} from '../controllers/hospitalController.js';

const router = express.Router();

// Health Check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    system: 'LIFE AID Decision Engine API',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Condition routes
router.get('/conditions', getAllConditions);
router.get('/conditions/:id', getConditionById);

// Assessment & Rule Engine routes
router.post('/assess', processAssessment);
router.get('/guidance/:conditionId/:riskLevel', getDirectGuidance);

// Emergency Contacts
router.get('/emergency-contacts', getEmergencyContacts);

// Hospitals & Healthcare Facilities
router.get('/hospitals', getHospitals);
router.get('/hospitals/:id', getHospitalById);

export default router;

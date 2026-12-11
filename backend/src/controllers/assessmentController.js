import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { evaluateConditionRules } from '../rules/index.js';
import { validateAssessmentInput } from '../utils/validator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const conditionsPath = path.resolve(__dirname, '../data/conditions.json');
const conditionsData = JSON.parse(fs.readFileSync(conditionsPath, 'utf-8'));

const guidancePath = path.resolve(__dirname, '../data/guidance.json');
const guidanceData = JSON.parse(fs.readFileSync(guidancePath, 'utf-8'));

export function processAssessment(req, res) {
  try {
    const { isValid, errors, sanitized } = validateAssessmentInput(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Invalid assessment request.',
        errors
      });
    }

    const { conditionId, answers } = sanitized;

    // Check if condition exists
    const condition = conditionsData.find((c) => c.id === conditionId);
    if (!condition) {
      return res.status(404).json({
        success: false,
        message: `Condition '${conditionId}' is not supported.`
      });
    }

    // Run deterministic rule engine
    const evaluation = evaluateConditionRules(conditionId, answers);
    const riskLevelKey = evaluation.riskLevel.toLowerCase();

    // Fetch corresponding verified medical guidance
    const conditionGuidance = guidanceData[conditionId];
    const guidance = conditionGuidance ? conditionGuidance[riskLevelKey] : null;

    if (!guidance) {
      return res.status(500).json({
        success: false,
        message: `Guidance content not found for condition '${conditionId}' and risk '${riskLevelKey}'.`
      });
    }

    const responsePayload = {
      success: true,
      assessmentId: `ASSESS-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      condition: {
        id: condition.id,
        name: condition.name,
        category: condition.category,
        severity: condition.severity,
        icon: condition.icon
      },
      evaluation: {
        riskLevel: evaluation.riskLevel,
        matchedRule: evaluation.matchedRule,
        primaryAction: evaluation.primaryAction,
        rationale: evaluation.rationale
      },
      guidance: {
        badgeText: guidance.badgeText,
        summary: guidance.summary,
        steps: guidance.steps,
        precautions: guidance.precautions,
        dos: guidance.dos,
        donts: guidance.donts,
        warningSigns: guidance.warningSigns,
        medicalRecommendation: guidance.medicalRecommendation,
        timer: guidance.timer || null
      },
      userAnswers: answers,
      disclaimer: "LIFE AID provides preliminary first-aid and homecare guidance. It does not replace professional emergency medical diagnosis or hospital treatment."
    };

    res.status(200).json(responsePayload);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to process triage assessment.',
      error: error.message
    });
  }
}

export function getDirectGuidance(req, res) {
  try {
    const { conditionId, riskLevel } = req.params;
    const cleanId = String(conditionId).toLowerCase().trim();
    const cleanRisk = String(riskLevel).toLowerCase().trim();

    const conditionGuidance = guidanceData[cleanId];
    if (!conditionGuidance) {
      return res.status(404).json({
        success: false,
        message: `No guidance available for condition '${cleanId}'.`
      });
    }

    const tierGuidance = conditionGuidance[cleanRisk];
    if (!tierGuidance) {
      return res.status(404).json({
        success: false,
        message: `No guidance tier '${cleanRisk}' found for condition '${cleanId}'.`
      });
    }

    const condition = conditionsData.find((c) => c.id === cleanId);

    res.status(200).json({
      success: true,
      condition: condition || { id: cleanId, name: cleanId },
      riskLevel: cleanRisk.toUpperCase(),
      guidance: tierGuidance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch direct guidance.',
      error: error.message
    });
  }
}

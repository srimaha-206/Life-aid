import { evaluateBleeding } from './bleedingRules.js';
import { evaluateBurns } from './burnsRules.js';
import { evaluateFractures } from './fractureRules.js';
import { evaluateFainting } from './faintingRules.js';
import { evaluateBreathing } from './breathingRules.js';
import { evaluateSnakeBite } from './snakeBiteRules.js';
import { evaluateFever } from './feverRules.js';
import { evaluateCough } from './coughRules.js';
import { evaluateCold } from './coldRules.js';
import { evaluateHeadache } from './headacheRules.js';
import { evaluateMinorInjuries } from './minorInjuriesRules.js';
import { evaluateStomach } from './stomachRules.js';

const ruleEngineRegistry = {
  'bleeding': evaluateBleeding,
  'burns': evaluateBurns,
  'fractures': evaluateFractures,
  'fainting': evaluateFainting,
  'breathing': evaluateBreathing,
  'snake-bite': evaluateSnakeBite,
  'fever': evaluateFever,
  'cough': evaluateCough,
  'cold': evaluateCold,
  'headache': evaluateHeadache,
  'minor-injuries': evaluateMinorInjuries,
  'stomach': evaluateStomach
};

/**
 * Execute rule engine evaluation for a condition
 * @param {string} conditionId 
 * @param {object} answers 
 * @returns {object} { riskLevel: 'LOW'|'MEDIUM'|'HIGH', matchedRule, primaryAction, rationale }
 */
export function evaluateConditionRules(conditionId, answers = {}) {
  const evaluator = ruleEngineRegistry[conditionId];
  if (!evaluator) {
    throw new Error(`Unrecognized condition identifier: '${conditionId}'. No rule engine evaluator registered.`);
  }
  return evaluator(answers);
}

export {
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
  evaluateStomach
};

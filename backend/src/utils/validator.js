/**
 * Request validation and input sanitation utility
 */
export function validateAssessmentInput(body) {
  const errors = [];

  if (!body) {
    errors.push('Request body is required.');
    return { isValid: false, errors };
  }

  const { conditionId, answers } = body;

  if (!conditionId || typeof conditionId !== 'string' || conditionId.trim() === '') {
    errors.push('A valid string conditionId is required.');
  }

  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) {
    errors.push('An answers object with key-value response pairs is required.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitized: {
      conditionId: conditionId ? String(conditionId).trim().toLowerCase() : '',
      answers: answers && typeof answers === 'object' ? answers : {}
    }
  };
}

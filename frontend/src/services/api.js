const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * Fetch list of all conditions
 */
export async function fetchConditions(category = '', search = '') {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);

  const response = await fetch(`${API_BASE_URL}/conditions?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Failed to load conditions: ${response.statusText}`);
  }
  const result = await response.json();
  return result.data;
}

/**
 * Fetch a single condition by ID
 */
export async function fetchConditionById(id) {
  const response = await fetch(`${API_BASE_URL}/conditions/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to load condition '${id}': ${response.statusText}`);
  }
  const result = await response.json();
  return result.data;
}

/**
 * Submit symptom answers to rule engine
 */
export async function submitAssessment(conditionId, answers) {
  const response = await fetch(`${API_BASE_URL}/assess`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      conditionId,
      answers
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Assessment failed with status ${response.status}`);
  }

  return await response.json();
}

/**
 * Fetch direct guidance for encyclopedia / quick reference
 */
export async function fetchDirectGuidance(conditionId, riskLevel = 'low') {
  const response = await fetch(`${API_BASE_URL}/guidance/${conditionId}/${riskLevel}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch guidance: ${response.statusText}`);
  }
  return await response.json();
}

/**
 * Fetch configured emergency contacts
 */
export async function fetchEmergencyContacts(country = '') {
  const url = country ? `${API_BASE_URL}/emergency-contacts?country=${country}` : `${API_BASE_URL}/emergency-contacts`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load emergency contacts: ${response.statusText}`);
  }
  return await response.json();
}

/**
 * Fetch nearby hospitals
 */
export async function fetchHospitals(options = {}) {
  const params = new URLSearchParams();
  if (options.emergencyOnly) params.append('emergencyOnly', 'true');
  if (options.search) params.append('search', options.search);
  if (options.maxDistance) params.append('maxDistance', options.maxDistance);

  const response = await fetch(`${API_BASE_URL}/hospitals?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Failed to load hospitals: ${response.statusText}`);
  }
  const result = await response.json();
  return result.data;
}

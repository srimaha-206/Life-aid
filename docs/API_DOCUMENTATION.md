# LIFE AID – REST API Documentation

Base URL: `http://localhost:5000/api`

---

## 1. System Health Check

### `GET /health`
Returns the status and version of the LIFE AID API.

**Response `200 OK`:**
```json
{
  "status": "healthy",
  "system": "LIFE AID Decision Engine API",
  "timestamp": "2026-08-24T18:30:00.000Z",
  "version": "1.0.0"
}
```

---

## 2. Conditions Catalog

### `GET /conditions`
Returns all supported conditions with questions and metadata.

**Query Parameters (Optional):**
- `category`: Filter by `Emergency` or `Minor Illness`.
- `search`: Search query string.

**Response `200 OK`:**
```json
{
  "success": true,
  "count": 12,
  "data": [
    {
      "id": "bleeding",
      "name": "Bleeding & Hemorrhage",
      "category": "Emergency",
      "severity": "High",
      "icon": "Droplet",
      "shortDescription": "Cuts, deep lacerations, puncture wounds...",
      "questions": [ ... ]
    }
  ]
}
```

### `GET /conditions/:id`
Returns a single condition schema by identifier.

**Response `200 OK` / `404 Not Found`**

---

## 3. Triage Assessment & Rule Evaluation

### `POST /assess`
Submits user symptom answers to the deterministic rule engine, calculates the risk level, and returns the full guidance package.

**Request Body:**
```json
{
  "conditionId": "bleeding",
  "answers": {
    "bleeding_rate": "severe_spurting",
    "controlled_status": "uncontrolled",
    "associated_symptoms": "shock_signs"
  }
}
```

**Response `200 OK`:**
```json
{
  "success": true,
  "assessmentId": "ASSESS-1740420000000-123",
  "timestamp": "2026-08-24T18:30:00.000Z",
  "condition": {
    "id": "bleeding",
    "name": "Bleeding & Hemorrhage",
    "category": "Emergency"
  },
  "evaluation": {
    "riskLevel": "HIGH",
    "matchedRule": "RULE_BLEED_001_SEVERE_OR_SHOCK",
    "primaryAction": "Call emergency EMS immediately...",
    "rationale": "Heavy uncontrolled bleeding represents an immediate life-threatening emergency."
  },
  "guidance": {
    "badgeText": "HIGH RISK - SEVERE / LIFE-THREATENING HEMORRHAGE",
    "summary": "Severe arterial or heavy uncontrolled bleeding...",
    "steps": [ ... ],
    "precautions": [ ... ],
    "dos": [ ... ],
    "donts": [ ... ],
    "warningSigns": [ ... ],
    "medicalRecommendation": "EMERGENCY: Call EMS immediately.",
    "timer": {
      "title": "Continuous Pressure Hold & EMS Countdown",
      "durationSeconds": 600
    }
  }
}
```

---

## 4. Emergency Contacts

### `GET /emergency-contacts`
Retrieves emergency telephone configurations and country profiles.

**Query Parameters:**
- `country`: Country code (e.g. `IN`, `US`, `UK`, `AU`, `CA`).

---

## 5. Nearby Hospitals

### `GET /hospitals`
Retrieves emergency healthcare facilities.

**Query Parameters:**
- `emergencyOnly`: `true` or `false`
- `search`: Search name, address, or specialty
- `maxDistance`: Maximum distance in kilometers

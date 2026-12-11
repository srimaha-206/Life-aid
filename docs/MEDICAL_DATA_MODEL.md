# LIFE AID – Medical Guidance & Data Model Reference

## 1. Data Schema Hierarchy

All medical content is decoupled from application code into structured JSON schemas:

```text
conditions.json  ──► [ Condition Schemas & Question Sets ]
guidance.json    ──► [ Verified Protocols, Dos & Don'ts, Red Flags, Timers ]
emergency.json   ──► [ International Emergency Numbers & Help Lines ]
hospitals.json   ──► [ 24/7 Trauma Centers, ERs & Urgent Care Clinics ]
```

---

## 2. Condition Schema

```json
{
  "id": "bleeding",
  "name": "Bleeding & Hemorrhage",
  "category": "Emergency",
  "severity": "High",
  "icon": "Droplet",
  "shortDescription": "Cuts, deep lacerations, puncture wounds...",
  "estimatedTime": "1 min assessment",
  "questions": [
    {
      "id": "bleeding_rate",
      "text": "How severe is the bleeding right now?",
      "options": [
        { "value": "minor", "label": "Minor oozing / small scrape or cut" },
        { "value": "moderate", "label": "Steady bleeding from deep cut" },
        { "value": "severe_spurting", "label": "Rapidly spurting, pulsing flow" }
      ]
    }
  ]
}
```

---

## 3. Guidance Tier Schema

```json
{
  "riskLevel": "HIGH",
  "badgeText": "HIGH RISK - SEVERE / LIFE-THREATENING HEMORRHAGE",
  "summary": "Severe arterial or heavy uncontrolled bleeding with signs of shock.",
  "steps": [
    "CALL EMERGENCY SERVICES (112 / 911) IMMEDIATELY.",
    "Apply MAXIMUM direct pressure immediately with two hands...",
    "Lay patient flat and elevate legs 12 inches...",
    "Cover patient with a blanket to prevent hypothermia."
  ],
  "precautions": [
    "Never release pressure to see if bleeding has stopped.",
    "Never apply a tourniquet directly over a joint."
  ],
  "dos": [
    "Do call emergency services immediately.",
    "Do use body weight for firm direct pressure.",
    "Do keep the patient warm."
  ],
  "donts": [
    "Do NOT remove saturated dressings.",
    "Do NOT give anything to eat or drink.",
    "Do NOT apply a tourniquet around the neck."
  ],
  "warningSigns": [
    "Spurting bright red blood in rhythm with heartbeats.",
    "Loss of consciousness, extreme pallor, rapid shallow breathing."
  ],
  "medicalRecommendation": "EMERGENCY: Call EMS immediately. Life-threatening emergency.",
  "timer": {
    "title": "Continuous Pressure Hold & EMS Countdown",
    "durationSeconds": 600,
    "description": "Maintain maximum direct pressure until paramedics take over."
  }
}
```
